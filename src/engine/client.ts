// Phía giao diện: gửi yêu cầu tới Web Worker và nhận kết quả dưới dạng Promise.
import EngineWorker from './worker?worker';
import { StockfishEngine, STOCKFISH_PATH, type AnalyzeRequest } from './stockfish';
import { UciBotEngine } from './uci-bot';
import { rebuild } from './analyze';
import { BOTS } from './bots';
import type { AnalysisResult, BotMoveResult, WorkerRequest, WorkerResponse } from './protocol';

type DistributiveOmit<T, K extends keyof any> = T extends any ? Omit<T, K> : never;
type Req = DistributiveOmit<WorkerRequest, 'id'>;

interface Job {
  req: Req;
  channel?: string;
  resolve: (v: any) => void;
  reject: (e: Error) => void;
}

class EngineHandle {
  private worker: Worker | null = null;
  private nextId = 1;
  private queue: Job[] = [];
  private running: { id: number; job: Job } | null = null;

  private ensure(): Worker {
    if (!this.worker) {
      this.worker = new EngineWorker();
      this.worker.onmessage = (e: MessageEvent<WorkerResponse>) => this.onMessage(e.data);
    }
    return this.worker;
  }

  private onMessage(res: WorkerResponse) {
    const run = this.running;
    if (!run || run.id !== res.id) return;
    this.running = null;
    if (res.ok) run.job.resolve(res.result);
    else run.job.reject(new Error(res.error));
    this.pump();
  }

  private pump() {
    if (this.running || !this.queue.length) return;
    const job = this.queue.shift()!;
    const id = this.nextId++;
    this.running = { id, job };
    this.ensure().postMessage({ ...job.req, id });
  }

  /** Gửi yêu cầu. Nếu có `channel`, yêu cầu cùng kênh đang chờ sẽ bị thay thế (trả về null). `priority`: xếp lên đầu hàng đợi. */
  request<T>(req: Req, channel?: string, priority = false): Promise<T | null> {
    return new Promise((resolve, reject) => {
      if (channel) {
        this.queue = this.queue.filter((q) => {
          if (q.channel === channel) {
            q.resolve(null);
            return false;
          }
          return true;
        });
      }
      const job = { req, channel, resolve, reject };
      if (priority) this.queue.unshift(job);
      else this.queue.push(job);
      this.pump();
    });
  }

  /** Hủy mọi việc đang làm (khởi động lại worker) */
  cancelAll() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.running?.job.resolve(null);
    this.running = null;
    for (const q of this.queue) q.resolve(null);
    this.queue = [];
  }
}

const botEngine = new EngineHandle();
const analysisEngine = new EngineHandle();
// Phân tích và gợi ý dùng Stockfish; bộ máy JavaScript (analysisEngine) là phương án dự phòng
// khi trình duyệt không tải được WebAssembly. Rồng Thần có Worker riêng để không chặn phân tích.
const stockfish = new StockfishEngine();
const dragon = new UciBotEngine({ name: 'stockfish', path: STOCKFISH_PATH });
let botGeneration = 0;

export async function requestBotMove(fen: string, moves: string[], level: number): Promise<BotMoveResult | null> {
  const generation = ++botGeneration;
  const fallback = async () => {
    if (generation !== botGeneration) return null;
    const r = await botEngine.request<BotMoveResult>({ type: 'bot', fen, moves, level }, 'bot');
    return r && generation === botGeneration ? { ...r, engine: 'js' as const, fallback: level === 6 } : null;
  };
  if (level !== 6 || !dragon.usable) return fallback();
  try {
    const pos = rebuild(fen, moves);
    if (pos.status().over) return null;
    const r = await dragon.request(fen, moves, BOTS[5].search.timeMs);
    if (!r || generation !== botGeneration) return null;
    const move = pos.moveFromUci(r.uci);
    if (!move) throw new Error('Stockfish trả về nước không hợp lệ');
    return { ...r, san: pos.moveToSan(move), engine: 'stockfish' };
  } catch { return fallback(); }
}

export function cancelBot() {
  botGeneration++;
  dragon.cancelAll();
  botEngine.cancelAll();
}

export interface AnalysisOptions {
  multiPV?: number;
  timeMs?: number;
  threat?: boolean;
  channel?: string;
  maxDepth?: number;
  /** Chỉ phân tích các nước này (UCI) */
  searchMoves?: string[];
  /** Xếp lên đầu hàng đợi – dùng khi người chơi đang chờ kết quả */
  priority?: boolean;
}

export function requestAnalysis(
  fen: string,
  moves: string[],
  opts: AnalysisOptions = {},
) {
  const req: AnalyzeRequest = {
    type: 'analyze',
    fen,
    moves,
    multiPV: opts.multiPV ?? 3,
    timeMs: opts.timeMs ?? 900,
    threat: opts.threat ?? false,
    maxDepth: opts.maxDepth,
    searchMoves: opts.searchMoves,
  };
  const channel = opts.channel ?? 'analysis';
  const priority = opts.priority ?? false;
  const fallback = () => analysisEngine.request<AnalysisResult>(req, channel, priority);
  return stockfish.usable ? stockfish.request(req, channel, priority).catch(fallback) : fallback();
}

export function cancelAnalysis() {
  stockfish.cancelAll();
  analysisEngine.cancelAll();
}
