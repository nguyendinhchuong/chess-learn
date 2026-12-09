import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { START_FEN as CHESS_FEN } from '../src/engine/board';
import { START_FEN as XQ_FEN } from '../src/xiangqi/engine/board';

const mocks = vi.hoisted(() => ({ request: vi.fn(), cancel: vi.fn(), usable: true, fallback: vi.fn(), configs: [] as { name: string; elo?: number }[] }));
vi.mock('../src/engine/uci-bot', () => ({ UciBotEngine: class {
  constructor(config: { name: string; elo?: number }) { mocks.configs.push(config); }
  get usable() { return mocks.usable; }
  request = mocks.request;
  cancelAll = mocks.cancel;
} }));
vi.mock('../src/engine/worker?worker', () => ({ default: class {
  onmessage: ((e: unknown) => void) | null = null;
  postMessage(req: { id: number }) {
    mocks.fallback(req);
    queueMicrotask(() => this.onmessage?.({ data: { id: req.id, ok: true, result: { uci: 'e2e4', san: 'e4', score: 0, depth: 4 } } }));
  }
  terminate() {}
} }));
vi.mock('../src/xiangqi/engine/worker?worker', () => ({ default: class {
  onmessage: ((e: unknown) => void) | null = null;
  postMessage(req: { id: number }) {
    mocks.fallback(req);
    queueMicrotask(() => this.onmessage?.({ data: { id: req.id, ok: true, result: { uci: 'h2e2', san: 'P2-5', score: 0, depth: 4 } } }));
  }
  terminate() {}
} }));
import * as chess from '../src/engine/client';
import * as xiangqi from '../src/xiangqi/engine/client';

beforeEach(() => { vi.clearAllMocks(); mocks.usable = true; });
afterEach(() => { chess.cancelBot(); xiangqi.cancelBot(); });
it('constructs the chess dragon without an Elo handicap', () => {
  expect(mocks.configs.find(c => c.name === 'stockfish')).not.toHaveProperty('elo');
});
for (const [name, client, fen, move, san] of [
  ['stockfish', chess, CHESS_FEN, 'e2e4', 'e4'],
  ['pikafish', xiangqi, XQ_FEN, 'h2e2', 'P2-5'],
] as const) {
  describe(`${name} level-6 routing`, () => {
    it('routes level 6 through the dedicated engine and translates notation', async () => {
      mocks.request.mockResolvedValue({ uci: move, score: 30, depth: 16 });
      expect(await client.requestBotMove(fen, [], 6)).toMatchObject({ uci: move, san, engine: name });
      expect(mocks.request).toHaveBeenCalledWith(fen, [], 4000);
      expect(mocks.fallback).not.toHaveBeenCalled();
    });
    it('keeps level 5 on the existing engine', async () => {
      await client.requestBotMove(fen, [], 5);
      expect(mocks.request).not.toHaveBeenCalled();
      expect(mocks.fallback).toHaveBeenCalled();
    });
    it.each(['unavailable', 'failure', 'illegal'])('returns visibly marked fallback on %s', async reason => {
      mocks.usable = reason !== 'unavailable';
      if (reason === 'failure') mocks.request.mockRejectedValue(new Error('asset missing'));
      else mocks.request.mockResolvedValue({ uci: 'a1a9', score: 0, depth: 1 });
      expect(await client.requestBotMove(fen, [], 6)).toMatchObject({ engine: 'js', fallback: true });
      expect(mocks.fallback).toHaveBeenCalled();
    });
    it('does not start fallback after cancellation, even when engine failure races it', async () => {
      let fail!: (e: Error) => void;
      mocks.request.mockImplementation(() => new Promise((_, reject) => { fail = reject; }));
      const result = client.requestBotMove(fen, [], 6);
      client.cancelBot(); fail(new Error('late failure'));
      expect(await result).toBeNull();
      expect(mocks.fallback).not.toHaveBeenCalled();
    });
    it('does not fall back for a cancelled search result', async () => {
      mocks.request.mockResolvedValue(null);
      expect(await client.requestBotMove(fen, [], 6)).toBeNull();
      expect(mocks.fallback).not.toHaveBeenCalled();
    });
  });
}
