// Transport riêng cho bot: luôn dùng bestmove (không dùng PV khi engine giảm sức mạnh).
import { parseInfo, type UciInfo } from './stockfish';

export interface UciBotConfig {
  name: 'stockfish' | 'pikafish';
  path: string;
  elo?: number;
  requiresIsolation?: boolean;
}

export interface UciBotResult { uci: string; score: number; depth: number }

interface Pending {
  onLine(line: string): void;
  resolve(result: UciBotResult | null): void;
  reject(error: Error): void;
}

export class UciBotEngine {
  private worker: Worker | null = null;
  private ready = false;
  private failed = false;
  private pending: Pending | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor(private readonly config: UciBotConfig) {}

  get usable() {
    return !this.failed && typeof Worker !== 'undefined' && typeof WebAssembly === 'object'
      && (!this.config.requiresIsolation || (globalThis.crossOriginIsolated === true && typeof SharedArrayBuffer !== 'undefined'));
  }

  request(fen: string, moves: string[], timeMs: number): Promise<UciBotResult | null> {
    if (!this.usable) return Promise.reject(new Error(`${this.config.name} không khả dụng`));
    if (this.pending) this.cancelAll();
    return new Promise((resolve, reject) => {
      const infos = new Map<string, UciInfo>();
      const options = new Set<string>();
      const budget = Math.max(50, Math.round(timeMs));
      let phase: 'uci' | 'ready' | 'search' = this.ready ? 'search' : 'uci';
      const search = () => {
        phase = 'search';
        this.deadline(budget + 5000);
        this.send(`position fen ${fen}${moves.length ? ' moves ' + moves.join(' ') : ''}`);
        this.send(`go movetime ${budget}`);
      };
      this.pending = {
        resolve, reject,
        onLine: line => {
          if (phase === 'uci') {
            const option = /^option name (.+?) type /.exec(line);
            if (option) options.add(option[1]);
            if (line !== 'uciok') return;
            if (this.config.elo !== undefined && (!options.has('UCI_Elo') || !options.has('UCI_LimitStrength'))) {
              this.fail(new Error('Bộ máy không hỗ trợ giới hạn Elo'));
              return;
            }
            this.send('setoption name Threads value 1');
            this.send('setoption name Hash value 32');
            this.send('setoption name MultiPV value 1');
            if (this.config.elo !== undefined) {
              this.send('setoption name UCI_LimitStrength value true');
              this.send(`setoption name UCI_Elo value ${this.config.elo}`);
            } else {
              if (options.has('UCI_LimitStrength')) this.send('setoption name UCI_LimitStrength value false');
              if (options.has('Skill Level')) this.send('setoption name Skill Level value 20');
            }
            phase = 'ready';
            this.send('isready');
          } else if (phase === 'ready' && line === 'readyok') {
            this.ready = true;
            search();
          } else if (phase === 'search') {
            const info = parseInfo(line);
            if (info) infos.set(info.pv[0], info);
            if (!line.startsWith('bestmove ')) return;
            const uci = line.trim().split(/\s+/)[1];
            const chosen = infos.get(uci);
            clearTimeout(this.timer);
            this.pending = null;
            resolve({ uci, score: chosen?.score ?? 0, depth: chosen?.depth ?? 0 });
          }
        },
      };
      try {
        if (this.ready) search();
        else {
          this.deadline(120_000);
          const url = new URL(import.meta.env.BASE_URL + this.config.path, location.href);
          const worker = new Worker(url);
          this.worker = worker;
          worker.onmessage = event => {
            if (worker !== this.worker || typeof event.data !== 'string') return;
            for (const line of event.data.split('\n')) {
              // The Pikafish adapter reports asynchronous asset/init errors through this prefix.
              if (line.startsWith('engine-error ')) this.fail(new Error(line.slice(13)));
              else this.pending?.onLine(line.trim());
            }
          };
          worker.onerror = event => {
            if (worker !== this.worker) return;
            event.preventDefault();
            this.fail(new Error(event.message || 'Không tải được bộ máy'));
          };
          this.send('uci');
        }
      } catch (error) { this.fail(error instanceof Error ? error : new Error(String(error))); }
    });
  }

  // Termination also stops NNUE downloads/startup. A new request gets a fresh engine.
  cancelAll() {
    const pending = this.pending;
    this.pending = null;
    this.dispose();
    pending?.resolve(null);
  }

  private send(command: string) { this.worker?.postMessage(command); }
  private deadline(ms: number) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.fail(new Error(`${this.config.name} phản hồi quá lâu`)), ms);
  }
  private dispose() {
    clearTimeout(this.timer);
    this.worker?.terminate();
    this.worker = null;
    this.ready = false;
  }
  private fail(error: Error) {
    const pending = this.pending;
    this.pending = null;
    this.failed = true;
    this.dispose();
    pending?.reject(error);
  }
}
