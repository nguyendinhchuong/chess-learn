import { describe, expect, it } from 'vitest';
import { Position, START_FEN } from '../src/engine/board';
import { describeChessTransition } from '../src/components/chessMotion';

function after(fen: string, uci: string) {
  const pos = new Position(fen);
  const move = pos.moveFromUci(uci);
  if (!move || !pos.make(move)) throw new Error(`Invalid test move ${uci}`);
  return pos.fen();
}

describe('chess animation transitions', () => {
  it('recognizes a single forward move without inventing captures', () => {
    expect(describeChessTransition(START_FEN, after(START_FEN, 'e2e4'), 'e2e4')).toEqual({
      moves: [{ from: 'e2', to: 'e4', code: 'wp', arrivedCode: 'wp' }], capture: null,
    });
  });
  it('keeps the captured piece and its original square for the exit animation', () => {
    const fen = '4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1';
    expect(describeChessTransition(fen, after(fen, 'e4d5'), 'e4d5')?.capture).toEqual({ sq: 'd5', code: 'bp' });
  });
  it('identifies a knight so it can use a higher arc', () => {
    expect(describeChessTransition(START_FEN, after(START_FEN, 'g1f3'), 'g1f3')?.moves[0].code).toBe('wn');
  });
  it.each([
    ['w', 'e1g1', 'h1', 'f1', 'wr'], ['w', 'e1c1', 'a1', 'd1', 'wr'],
    ['b', 'e8g8', 'h8', 'f8', 'br'], ['b', 'e8c8', 'a8', 'd8', 'br'],
  ])('moves the rook with castling %s %s', (side, uci, from, to, code) => {
    const fen = `r3k2r/8/8/8/8/8/8/R3K2R ${side} KQkq - 0 1`;
    expect(describeChessTransition(fen, after(fen, uci), uci)?.moves[1]).toEqual({ from, to, code, arrivedCode: code });
  });
  it('removes the en-passant pawn on its actual square, not the destination', () => {
    const fen = '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2';
    expect(describeChessTransition(fen, after(fen, 'e5d6'), 'e5d6')?.capture).toEqual({ sq: 'd5', code: 'bp' });
  });
  it('preserves the arrival piece when a pawn captures and underpromotes', () => {
    const fen = '1r2k3/P7/8/8/8/8/8/4K3 w - - 0 1';
    expect(describeChessTransition(fen, after(fen, 'a7b8n'), 'a7b8n')).toEqual({
      moves: [{ from: 'a7', to: 'b8', code: 'wp', arrivedCode: 'wn' }], capture: { sq: 'b8', code: 'br' },
    });
  });
  it('does not replay forward motion on undo, unrelated navigation or a stale last move', () => {
    const e4 = after(START_FEN, 'e2e4');
    expect(describeChessTransition(e4, START_FEN, 'e2e4')).toBeNull();
    expect(describeChessTransition(START_FEN, after(e4, 'e7e5'), 'e7e5')).toBeNull();
    expect(describeChessTransition(START_FEN, e4, 'd2d4')).toBeNull();
    expect(describeChessTransition(e4, e4, 'e2e4')).toBeNull();
  });
  it('ignores absent, malformed and illegal move hints', () => {
    for (const move of [null, '', 'z2z4', 'e2e9', 'e2e4garbage', 'e2e5']) {
      expect(describeChessTransition(START_FEN, after(START_FEN, 'e2e4'), move)).toBeNull();
    }
  });
});
