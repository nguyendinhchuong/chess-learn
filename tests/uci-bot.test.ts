import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { UciBotEngine } from '../src/engine/uci-bot';

class TestWorker {
  static all: TestWorker[] = [];
  commands: string[] = [];
  terminated = false;
  onmessage: ((e: { data: string }) => void) | null = null;
  onerror: ((e: { message: string; preventDefault(): void }) => void) | null = null;
  constructor(public url: string) { TestWorker.all.push(this); }
  postMessage(command: string) { this.commands.push(command); }
  terminate() { this.terminated = true; }
  line(data: string) { this.onmessage?.({ data }); }
  ready() {
    this.line('option name UCI_LimitStrength type check default false');
    this.line('option name UCI_Elo type spin default 1320 min 1320 max 3190');
    this.line('option name Skill Level type spin default 20 min 0 max 20');
    this.line('uciok');
    this.line('readyok');
  }
}
const config = { name: 'stockfish' as const, path: 'stockfish/stockfish-18-lite-single.js', elo: 2700 };
const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
let engine: UciBotEngine;
beforeEach(() => {
  TestWorker.all = [];
  vi.stubGlobal('Worker', TestWorker);
  vi.stubGlobal('location', { href: 'http://localhost/sub/' });
  engine = new UciBotEngine(config);
});
afterEach(() => { engine.cancelAll(); vi.unstubAllGlobals(); vi.useRealTimers(); });

describe('UCI bot transport', () => {
  it('explicitly disables strength handicaps when no Elo limit is requested', async () => {
    engine = new UciBotEngine({ name: 'stockfish', path: config.path });
    const result = engine.request(fen, [], 4000);
    const worker = TestWorker.all[0];
    worker.ready();
    expect(worker.commands).toContain('setoption name UCI_LimitStrength value false');
    expect(worker.commands).toContain('setoption name Skill Level value 20');
    expect(worker.commands.some(c => c.startsWith('setoption name UCI_Elo'))).toBe(false);
    worker.line('bestmove e2e4');
    expect((await result)?.uci).toBe('e2e4');
  });
  it('configures 2700 strength, forwards full history, and uses bestmove rather than the top PV', async () => {
    const result = engine.request(fen, ['e2e4', 'e7e5'], 4000);
    const worker = TestWorker.all[0];
    expect(worker.commands).toEqual(['uci']);
    worker.ready();
    expect(worker.commands).toContain('setoption name UCI_LimitStrength value true');
    expect(worker.commands).toContain('setoption name UCI_Elo value 2700');
    expect(worker.commands).toContain(`position fen ${fen} moves e2e4 e7e5`);
    expect(worker.commands.at(-1)).toBe('go movetime 4000');
    worker.line('info depth 15 multipv 1 score cp 40 nodes 500 time 4000 pv g1f3 b8c6');
    worker.line('info depth 15 multipv 2 score cp 20 nodes 500 time 4000 pv f1c4 b8c6');
    worker.line('bestmove f1c4 ponder b8c6');
    expect(await result).toMatchObject({ uci: 'f1c4', score: 20, depth: 15 });
  });
  it('accepts a bestmove even when no PV was reported', async () => {
    const result = engine.request(fen, [], 100);
    TestWorker.all[0].ready();
    TestWorker.all[0].line('bestmove e2e4');
    expect(await result).toMatchObject({ uci: 'e2e4', depth: 0 });
  });
  it('reuses a ready worker for the next search', async () => {
    const first = engine.request(fen, [], 100);
    const worker = TestWorker.all[0]; worker.ready(); worker.line('bestmove e2e4');
    await first;
    const second = engine.request(fen, ['e2e4'], 100);
    worker.line('bestmove e7e5');
    expect((await second)?.uci).toBe('e7e5');
    expect(TestWorker.all).toHaveLength(1);
    expect(worker.commands.filter(c => c === 'uci')).toHaveLength(1);
  });
  it.each([false, true])('cancels during initialization/search (ready=%s) and restarts cleanly', async ready => {
    const result = engine.request(fen, [], 4000);
    const old = TestWorker.all[0]; if (ready) old.ready();
    engine.cancelAll();
    expect(await result).toBeNull(); expect(old.terminated).toBe(true);
    const next = engine.request(fen, [], 100);
    old.line('bestmove a2a3');
    TestWorker.all[1].ready(); TestWorker.all[1].line('bestmove d2d4');
    expect((await next)?.uci).toBe('d2d4');
  });
  it('rejects stalled searches and terminates the worker', async () => {
    vi.useFakeTimers();
    const result = engine.request(fen, [], 100);
    const rejected = expect(result).rejects.toThrow(/quá lâu/);
    TestWorker.all[0].ready();
    await vi.advanceTimersByTimeAsync(6000);
    await rejected;
    expect(TestWorker.all[0].terminated).toBe(true);
    expect(engine.usable).toBe(false);
  });
  it('rejects a stalled initialization', async () => {
    vi.useFakeTimers();
    const rejected = expect(engine.request(fen, [], 100)).rejects.toThrow(/quá lâu/);
    await vi.advanceTimersByTimeAsync(120001); await rejected;
  });
  it('rejects failed Workers', async () => {
    const rejected = expect(engine.request(fen, [], 100)).rejects.toThrow('load failed');
    TestWorker.all[0].onerror?.({ message: 'load failed', preventDefault() {} });
    await rejected; expect(engine.usable).toBe(false);
  });
  it('requires cross-origin isolation for Pikafish without constructing a Worker', async () => {
    vi.stubGlobal('crossOriginIsolated', false);
    const xq = new UciBotEngine({ name: 'pikafish', path: 'pikafish/worker.js', requiresIsolation: true });
    expect(xq.usable).toBe(false);
    await expect(xq.request(fen, [], 100)).rejects.toThrow();
    expect(TestWorker.all).toHaveLength(0);
  });
});
