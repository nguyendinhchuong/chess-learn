// Chạy bằng npm run bench:dragon. GAMES=1,3,5 chọn ván; OUT_DIR đổi thư mục kết quả.
// TIME_MS / MAX_PLIES chỉ dành cho smoke test; giá trị thật được ghi trong JSON.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { Position, START_FEN } from '../src/engine/board';
import { Searcher } from '../src/engine/search';
import { BOTS, chooseBotMove, type BotProfile } from '../src/engine/bots';
import { bookMoves } from '../src/engine/book';
import { UciBotEngine } from '../src/engine/uci-bot';
import { STOCKFISH_PATH } from '../src/engine/stockfish';
import { installNodeWorker } from '../tests/node-stockfish';

const openings = [
  { name: 'Open game', moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6'] },
  { name: 'Queens Gambit Declined', moves: ['d2d4', 'd7d5', 'c2c4', 'e7e6'] },
  { name: 'Sicilian Defence', moves: ['e2e4', 'c7c5', 'g1f3', 'd7d6'] },
];
const timeMs = Number(process.env.TIME_MS ?? 4000);
const maxPlies = Number(process.env.MAX_PLIES ?? 400);
const games = (process.env.GAMES ?? '1,2,3,4,5,6').split(',').map(Number);
if (!Number.isInteger(timeMs) || timeMs < 50 || !Number.isInteger(maxPlies) || maxPlies < 4
  || games.some(n => !Number.isInteger(n) || n < 1 || n > 6) || new Set(games).size !== games.length) {
  throw new Error('Invalid TIME_MS, MAX_PLIES or GAMES');
}
const outDir = resolve(process.env.OUT_DIR ?? 'docs/benchmarks/dragon-full-strength-2026-12-09');
mkdirSync(outDir, { recursive: true });
// Freeze the original level-6 search parameters; the current profile supplies presentation fields only.
const oldBot: BotProfile = {
  ...BOTS[5], elo: 2200,
  search: { maxDepth: 64, timeMs, evalMode: 'full', quiescence: true, multiPV: 1 },
  noise: 0, randomChance: 0, bookChance: 1, thinkMinMs: 400,
};
const hash = (file: string) => createHash('sha256').update(readFileSync(file)).digest('hex');
const sourceFiles = ['src/engine/search.ts', 'src/engine/eval.ts', 'src/engine/board.ts', 'src/engine/book.ts',
  'src/engine/bots.ts', 'src/engine/uci-bot.ts', 'src/engine/client.ts', 'scripts/dragon-match.ts',
  'public/stockfish/stockfish-18-lite-single.js', 'public/stockfish/stockfish-18-lite-single.wasm'];
const environment = {
  node: process.version, platform: process.platform, arch: process.arch,
  cpu: cpus()[0]?.model, logicalCpus: cpus().length,
  gitHead: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  sha256: Object.fromEntries(sourceFiles.map(f => [f, hash(f)])),
};
installNodeWorker();

interface Turn {
  ply: number; side: 'white' | 'black'; engine: 'opening' | 'stockfish' | 'old-js';
  uci: string; san: string; fenAfter: string; elapsedMs: number; depth: number; score: number; book: boolean;
}

async function play(id: number) {
  const opening = openings[Math.floor((id - 1) / 2)];
  const newWhite = id % 2 === 1;
  const seed = 20261209 + Math.floor((id - 1) / 2);
  let rng = seed >>> 0;
  const random = () => { rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0; return rng / 4294967296; };
  const pos = new Position();
  const searcher = new Searcher();
  const engine = new UciBotEngine({ name: 'stockfish', path: STOCKFISH_PATH });
  const turns: Turn[] = [];
  const moves: string[] = [];
  const startedAt = new Date().toISOString();
  const state = {
    id, opening, newWhite, seed, startedAt, finishedAt: null as string | null,
    result: '*', reason: 'running', environment,
    settings: { timeMs, maxPlies, newEngine: 'Stockfish 18 lite single WASM', threads: 1, hashMB: 32,
      limitStrength: false, skillLevel: 20, multiPV: 1, oldBot, evaluationAdjudication: false },
    turns,
  };
  function save() {
    const dest = join(outDir, `game-${id}.json`);
    writeFileSync(dest + '.tmp', JSON.stringify(state, null, 2) + '\n');
    renameSync(dest + '.tmp', dest);
    const tags = {
      Event: 'Dragon full strength vs original JS level 6', Site: 'Local Node WASM',
      Date: startedAt.slice(0, 10).replaceAll('-', '.'), Round: String(id),
      White: newWhite ? 'Stockfish 18 lite full' : 'Original JS level 6',
      Black: newWhite ? 'Original JS level 6' : 'Stockfish 18 lite full',
      Result: state.result, Opening: opening.name, SearchTimeMs: String(timeMs),
      Termination: state.reason, BookSeed: String(seed),
    };
    const notation = turns.map((t, i) => `${i % 2 === 0 ? `${i / 2 + 1}. ` : ''}${t.san}`).join(' ');
    writeFileSync(join(outDir, `game-${id}.pgn`), Object.entries(tags).map(([k, v]) => `[${k} "${v}"]`).join('\n')
      + '\n\n' + notation + ' ' + state.result + '\n');
  }
  function apply(uci: string, who: Turn['engine'], elapsedMs = 0, depth = 0, score = 0, book = false) {
    const move = pos.moveFromUci(uci);
    if (!move) throw new Error(`Illegal ${who} move ${uci} at ${pos.fen()}`);
    const san = pos.moveToSan(move);
    const side = pos.side === 0 ? 'white' : 'black';
    pos.make(move);
    moves.push(uci);
    turns.push({ ply: turns.length + 1, side, engine: who, uci, san, fenAfter: pos.fen(), elapsedMs, depth, score, book });
  }
  try {
    for (const uci of opening.moves) apply(uci, 'opening');
    save();
    console.log(`Game ${id} started: ${opening.name}; Stockfish ${newWhite ? 'white' : 'black'}, ${timeMs} ms/move`);
    while (!pos.status().over && turns.length < maxPlies) {
      const isNew = (pos.side === 0) === newWhite;
      const start = performance.now();
      let uci: string, depth = 0, score = 0, book = false;
      if (isNew) {
        const reply = await engine.request(START_FEN, moves, timeMs);
        if (!reply) throw new Error('Stockfish cancelled unexpectedly');
        ({ uci, depth, score } = reply);
      } else {
        const candidates = bookMoves(pos);
        if (candidates.length) {
          let weight = random() * candidates.reduce((sum, m) => sum + m.weight, 0);
          uci = candidates[0].uci;
          for (const candidate of candidates) {
            weight -= candidate.weight;
            if (weight <= 0) { uci = candidate.uci; break; }
          }
          book = true;
        } else {
          const choice = chooseBotMove(searcher, pos, oldBot);
          uci = pos.moveToUci(choice.move);
          ({ depth, score } = choice);
        }
      }
      apply(uci, isNew ? 'stockfish' : 'old-js', Math.round(performance.now() - start), depth, score, book);
      save();
      if (turns.length % 10 === 0) console.log(`Game ${id}: ply ${turns.length}, ${turns.at(-1)!.san}, ${isNew ? 'SF' : 'JS'} depth ${depth}`);
    }
    const status = pos.status();
    state.result = status.result ?? '*';
    state.reason = status.over ? status.reason! : 'unfinished-ply-limit';
    state.finishedAt = new Date().toISOString();
    save();
    console.log(`Game ${id} FINISHED: ${state.result} (${state.reason}), ${turns.length} plies; Stockfish ${newWhite ? 'white' : 'black'}`);
  } catch (error) {
    state.reason = `error: ${String(error)}`;
    state.finishedAt = new Date().toISOString();
    save();
    throw error;
  } finally { engine.cancelAll(); }
}

for (const id of games) await play(id);
