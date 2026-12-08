export interface DragPoint { x: number; y: number; time: number }
export interface DragWobble {
  move: (point: DragPoint) => void;
  stop: () => void;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const NATURAL_FREQUENCY = 14;
const DECAY = NATURAL_FREQUENCY * .26;
const DAMPED_FREQUENCY = Math.sqrt(NATURAL_FREQUENCY ** 2 - DECAY ** 2);
const INPUT_HOLD_MS = 40;

interface SpringAxis { angle: number; velocity: number; target: number; limit: number }

function integrate(axis: SpringAxis, seconds: number, equilibrium: number) {
  if (seconds <= 0) return;
  const offset = axis.angle - equilibrium;
  const decay = Math.exp(-DECAY * seconds);
  const cosine = Math.cos(DAMPED_FREQUENCY * seconds), sine = Math.sin(DAMPED_FREQUENCY * seconds);
  // Exact underdamped solution for a constant torque: no frame-rate-dependent Euler step.
  axis.angle = equilibrium + decay * (offset * cosine + (axis.velocity + DECAY * offset) / DAMPED_FREQUENCY * sine);
  axis.velocity = decay * (axis.velocity * cosine - (DECAY * axis.velocity + NATURAL_FREQUENCY ** 2 * offset) / DAMPED_FREQUENCY * sine);
  if (Math.abs(axis.angle) > axis.limit) {
    axis.angle = clamp(axis.angle, axis.limit);
    if (axis.angle * axis.velocity > 0) axis.velocity = 0; // Dissipative stop for extreme repeated flicks.
  }
}

/** A driven torsional spring: Iθ'' + cθ' + kθ = hand torque. Not a free pendulum. */
export function startDragWobble(face: HTMLElement, origin: DragPoint, squareSize: number): DragWobble {
  const originalTransform = face.style.transform;
  let previous = origin, lastInput = origin.time, lastFrame = origin.time;
  let frame = 0, stopped = false;
  const roll: SpringAxis = { angle: 0, velocity: 0, target: 0, limit: 18 };
  const pitch: SpringAxis = { angle: 0, velocity: 0, target: 0, limit: 22 };
  const axes = [roll, pitch];
  // Match the approved preview's perspective relative to the piece, including small screens.
  const perspective = (Math.max(1, squareSize) * 2).toFixed(2);
  face.classList.add('drag-wobble');

  const restore = () => {
    if (originalTransform) face.style.transform = originalTransform;
    else face.style.removeProperty('transform');
  };
  const advanceTo = (now: number) => {
    if (now <= lastFrame) return;
    const drivenUntil = Math.max(lastFrame, Math.min(now, lastInput + INPUT_HOLD_MS));
    for (const axis of axes) {
      integrate(axis, (drivenUntil - lastFrame) / 1000, axis.target);
      integrate(axis, (now - drivenUntil) / 1000, 0);
    }
    lastFrame = now;
  };
  const tick = (now: number) => {
    frame = 0;
    if (stopped) return;
    advanceTo(now);
    // Preserve angular momentum on release; the spring crosses equilibrium 1–2 visible times.
    if (now - lastInput >= INPUT_HOLD_MS && axes.every(axis => Math.abs(axis.angle) < .03 && Math.abs(axis.velocity) < .3)) {
      for (const axis of axes) axis.angle = axis.velocity = axis.target = 0;
      restore();
      return;
    }
    face.style.transform = `perspective(${perspective}px) rotateX(${pitch.angle.toFixed(3)}deg) rotateZ(${roll.angle.toFixed(3)}deg)`;
    frame = requestAnimationFrame(tick);
  };

  return {
    move(point) {
      if (stopped) return;
      advanceTo(point.time);
      const elapsed = Math.max(4, Math.min(80, point.time - previous.time));
      const unit = 1000 / (elapsed * Math.max(1, squareSize));
      // A continuous response leaves headroom for fast flicks instead of saturating early.
      roll.target = 14 * Math.tanh((point.x - previous.x) * unit / 14);
      // Screen-up has negative y: positive X rotation sends the top away from the player.
      pitch.target = -20 * Math.tanh((point.y - previous.y) * unit / 8);
      previous = point;
      lastInput = point.time;
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    },
    stop() {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(frame);
      restore();
      face.classList.remove('drag-wobble');
    },
  };
}
