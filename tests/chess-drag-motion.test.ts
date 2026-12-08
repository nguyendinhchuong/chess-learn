import { afterEach, describe, expect, it, vi } from 'vitest';
import { startDragWobble } from '../src/components/chessDragMotion';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

// The controller only writes styles/classes. Real DOM and pointer input are covered by Playwright.
function simulator() {
  let now = 0, nextId = 0, x = 0, y = 0;
  const frames = new Map<number, FrameRequestCallback>();
  const classes = new Set<string>();
  const style = { transform: '', removeProperty() { this.transform = ''; } };
  const face = { style, classList: { add: (name: string) => classes.add(name), remove: (name: string) => classes.delete(name) } } as unknown as HTMLElement;
  vi.spyOn(performance, 'now').mockImplementation(() => now);
  vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => { frames.set(++nextId, fn); return nextId; });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  const motion = startDragWobble(face, { x, y, time: now }, 100);
  const angle = (axis: 'roll' | 'pitch' = 'roll') => Number(style.transform.match(axis === 'pitch' ? /rotateX\(([-\d.]+)deg\)/ : /rotate(?:Z)?\(([-\d.]+)deg\)/)?.[1] ?? 0);
  const advance = (seconds: number, vx = 0, vy = 0, axis: 'roll' | 'pitch' = 'roll') => {
    const samples: number[] = [];
    for (let i = 0; i < Math.round(seconds * 120); i++) {
      now += 1000 / 120;
      if (vx || vy) { x += vx * 100 / 120; y += vy * 100 / 120; motion.move({ x, y, time: now }); }
      const pending = [...frames.values()]; frames.clear();
      pending.forEach(fn => fn(now));
      samples.push(angle(axis));
    }
    return samples;
  };
  return { advance, angle, motion, frames, classes, style };
}

describe('held chess piece physics', () => {
  it('makes a fast drag visibly stronger than a slow drag without excessive rotation', () => {
    const sim = simulator();
    const slow = Math.max(...sim.advance(.4, 3));
    sim.advance(2);
    const fast = Math.max(...sim.advance(.4, 18));
    expect(fast).toBeGreaterThan(8);
    expect(fast).toBeGreaterThan(slow * 2);
    expect(fast).toBeLessThanOrEqual(18);
    sim.motion.stop();
  });

  it('follows left and right symmetrically without jumping on reversal', () => {
    const sim = simulator();
    const right = sim.advance(.4, 12);
    const left = sim.advance(.4, -12);
    expect(Math.max(...right)).toBeGreaterThan(6);
    expect(Math.min(...left)).toBeLessThan(-6);
    expect(Math.abs(left[0] - right.at(-1)!)).toBeLessThan(2);
    sim.motion.stop();
  });

  it('keeps momentum and crosses equilibrium again with a smaller rebound after stopping', () => {
    const sim = simulator();
    sim.advance(.4, 18);
    const release = sim.advance(1.8);
    const firstOpposite = Math.min(...release);
    const returnSamples = release.slice(release.indexOf(firstOpposite));
    const rebound = Math.max(...returnSamples);
    expect(firstOpposite).toBeLessThan(-1);
    expect(rebound).toBeGreaterThan(.3);
    expect(rebound).toBeLessThan(Math.abs(firstOpposite));
    expect(Math.abs(release.at(-1)!)).toBeLessThan(.1);
    sim.advance(1);
    expect(sim.frames.size).toBe(0);
    expect(sim.style.transform).toBe('');
    sim.motion.stop();
  });

  it('does not turn purely vertical movement into sideways rotation', () => {
    const sim = simulator();
    const angles = sim.advance(.4, 0, 12);
    expect(Math.max(...angles.map(Math.abs))).toBeLessThan(.01);
    sim.motion.stop();
  });

  it('pitches away when dragging up and toward the player when dragging down', () => {
    const sim = simulator();
    const up = sim.advance(.4, 0, -10, 'pitch');
    expect(Math.max(...up)).toBeGreaterThan(8);
    expect(Math.max(...up)).toBeLessThanOrEqual(22);
    expect(sim.angle()).toBe(0);
    sim.advance(2);
    const down = sim.advance(.4, 0, 10, 'pitch');
    expect(Math.min(...down)).toBeLessThan(-8);
    expect(Math.min(...down)).toBeGreaterThanOrEqual(-22);
    expect(sim.angle()).toBe(0);
    sim.motion.stop();
  });

  it('combines both axes on a diagonal drag and lets both springs rebound and settle', () => {
    const sim = simulator();
    sim.advance(.4, -12, -12);
    expect(sim.angle('roll')).toBeLessThan(-6);
    expect(sim.angle('pitch')).toBeGreaterThan(8);
    const release = sim.advance(1.8, 0, 0, 'pitch');
    const opposite = Math.min(...release);
    expect(opposite).toBeLessThan(-1);
    const rebound = Math.max(...release.slice(release.indexOf(opposite)));
    expect(rebound).toBeGreaterThan(.3);
    expect(rebound).toBeLessThan(Math.abs(opposite));
    sim.advance(1);
    expect(sim.frames.size).toBe(0);
    expect(sim.style.transform).toBe('');
    sim.motion.stop();
  });

  it('cancels the spring immediately and never restarts a stopped controller', () => {
    const sim = simulator();
    sim.advance(.2, 18, -18);
    sim.motion.stop(); sim.motion.stop();
    sim.advance(.5, 18);
    expect(sim.frames.size).toBe(0);
    expect(sim.classes.size).toBe(0);
    expect(sim.style.transform).toBe('');
  });
});
