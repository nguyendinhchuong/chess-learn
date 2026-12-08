import { F_CASTLE, F_EP, Position, moveFlags, parseSq, sqName } from '../engine/board';

export interface MovingChessPiece {
  from: string;
  to: string;
  code: string;
  arrivedCode: string;
}
export interface ChessTransition {
  moves: MovingChessPiece[];
  capture: { sq: string; code: string } | null;
}

const pieceCode = (piece: number) => (piece & 8 ? 'b' : 'w') + ' pnbrqk'[piece & 7];

/** Animate only an actual legal forward ply, never an undo or a jump between diagrams. */
export function describeChessTransition(previous: string, next: string, uci: string | null): ChessTransition | null {
  if (previous === next || !uci || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)) return null;
  try {
    const pos = new Position(previous);
    const move = pos.moveFromUci(uci);
    if (!move) return null;
    const from = uci.slice(0, 2), to = uci.slice(2, 4);
    const code = pieceCode(pos.board[parseSq(from)]);
    const flags = moveFlags(move);
    const captureSq = flags & F_EP ? to[0] + from[1] : to;
    const captured = pos.board[parseSq(captureSq)];
    if (!pos.make(move) || pos.fen() !== new Position(next).fen()) return null;
    const moves = [{ from, to, code, arrivedCode: pieceCode(pos.board[parseSq(to)]) }];
    if (flags & F_CASTLE) {
      const kingSide = to[0] === 'g', rank = to[1];
      moves.push({ from: (kingSide ? 'h' : 'a') + rank, to: (kingSide ? 'f' : 'd') + rank, code: code[0] + 'r', arrivedCode: code[0] + 'r' });
    }
    return { moves, capture: captured ? { sq: sqName(parseSq(captureSq)), code: pieceCode(captured) } : null };
  } catch {
    return null;
  }
}
interface AnimationOptions {
  coords: (square: string) => [number, number];
  images: Record<string, string>;
  soft: boolean;
  reduced: boolean;
  dropped: boolean;
}

/** DOM-only transient layers: game state and pointer handling never wait for animation. */
export function animateChessTransition(board: HTMLElement, transition: ChessTransition, options: AnimationOptions): () => void {
  const layer = board.querySelector<HTMLElement>('.chess-motion-layer');
  if (!layer || typeof board.animate !== 'function') return () => {};
  const animations: Animation[] = [], temporary: HTMLElement[] = [], restore: (() => void)[] = [];
  const { coords, soft, reduced, dropped, images } = options;
  const main = transition.moves[0];
  const duration = dropped ? 180 : reduced ? 120 : soft ? (transition.capture ? 420 : main.code[1] === 'n' ? 380 : 320) : 200;
  const land = dropped ? 0 : reduced || !soft ? duration : transition.capture ? 255 : main.code[1] === 'n' ? 270 : 230;
  const play = (el: HTMLElement, keyframes: Keyframe[], length = duration, delay = 0) => {
    animations.push(el.animate(keyframes, { duration: length, delay, fill: 'both', easing: 'linear' }));
  };
  const place = (el: HTMLElement, square: string) => {
    const [x, y] = coords(square);
    el.style.left = `${x * 12.5}%`;
    el.style.top = `${y * 12.5}%`;
  };
  for (const [i, move] of transition.moves.entries()) {
    const el = board.querySelector<HTMLElement>(`.pieces > .piece[data-sq="${move.to}"]`);
    const face = el?.querySelector<HTMLElement>('.piece-face');
    if (!el || !face) continue;
    const [fx, fy] = coords(move.from), [tx, ty] = coords(move.to);
    const dx = (fx - tx) * 100, dy = (fy - ty) * 100;
    const oldZ = el.style.zIndex;
    el.style.zIndex = '6';
    restore.push(() => { el.style.zIndex = oldZ; });
    const droppedMover = dropped && i === 0;
    const start = droppedMover ? 'translate(0,0)' : `translate(${dx}%,${dy}%)`;
    if (soft && !dropped) {
      play(el, [
        { transform: start, offset: 0 }, { transform: start, offset: 40 / duration, easing: 'cubic-bezier(.4,0,.2,1)' },
        { transform: 'translate(0,0)', offset: land / duration }, { transform: 'translate(0,0)', offset: 1 },
      ]);
    } else if (!droppedMover) {
      play(el, [{ transform: start, easing: 'cubic-bezier(.2,.7,.3,1)' }, { transform: 'translate(0,0)' }]);
    }
    if (soft && (!dropped || droppedMover)) {
      const lift = move.code[1] === 'n' ? -23 : -7.5;
      const keys: Keyframe[] = droppedMover ? [
        { transform: 'scale(1.055,.935)', offset: 0 }, { transform: 'scale(.988,1.016)', offset: .55 }, { transform: 'none', offset: 1 },
      ] : [
        { transform: 'none', offset: 0 }, { transform: 'scale(1.035,.955)', offset: 25 / duration },
        { transform: `translateY(${lift}%) scale(.982,1.03) rotate(${tx === fx ? -.7 : tx > fx ? 1.6 : -1.6}deg)`, offset: (40 + (land - 40) * .5) / duration },
        { transform: 'none', offset: land / duration },
        { transform: 'scale(1.055,.935)', offset: (land + (duration - land) * .24) / duration },
        { transform: 'scale(.988,1.016)', offset: (land + (duration - land) * .7) / duration },
        { transform: 'none', offset: 1 },
      ];
      play(face, keys);
      const shadow = el.querySelector<HTMLElement>('.piece-shadow');
      if (shadow && !droppedMover) play(shadow, [
        { transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.76)', opacity: .6, offset: .45 }, { transform: 'scale(1)', opacity: 1, offset: land / duration }, { transform: 'scale(1)', opacity: 1 },
      ]);
    }
  }
  if (transition.capture) {
    const ghost = document.createElement('div');
    ghost.className = 'chess-capture-ghost';
    ghost.style.backgroundImage = `url("${images[transition.capture.code]}")`;
    place(ghost, transition.capture.sq);
    layer.appendChild(ghost); temporary.push(ghost);
    if (soft) {
      const begin = dropped ? 0 : Math.max(0, land - 50);
      play(ghost, [
        { transform: 'none', opacity: 1, offset: 0 }, { transform: 'scale(1.08,.88)', opacity: 1, offset: .28 },
        { transform: 'translateY(-9%) scale(.12)', opacity: 0, offset: 1 },
      ], dropped ? 100 : 110, begin);
      const cloud = document.createElement('div');
      cloud.className = 'chess-capture-cloud'; place(cloud, transition.capture.sq);
      layer.appendChild(cloud); temporary.push(cloud);
      for (const [x, y] of [[-150, -50], [150, -80], [25, -180]]) {
        const puff = document.createElement('i'); cloud.appendChild(puff);
        play(puff, [
          { transform: 'translate(0,0) scale(.4)', opacity: 0 }, { opacity: .75, offset: .12 },
          { transform: `translate(${x}%,${y}%) scale(1.2)`, opacity: 0 },
        ], duration - land || 180, land);
      }
    } else {
      play(ghost, [{ opacity: 1 }, { opacity: 0 }], duration);
    }
  }
  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    animations.forEach(animation => animation.cancel());
    temporary.forEach(el => el.remove());
    restore.forEach(reset => reset());
    delete board.dataset.animating;
  };
  if (animations.length) {
    board.dataset.animating = soft ? 'soft' : 'simple';
    void Promise.allSettled(animations.map(animation => animation.finished)).then(cleanup);
  } else cleanup();
  return cleanup;
}
