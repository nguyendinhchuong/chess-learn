import { expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { DECISION_EXERCISES } from '../src/data/decisionExercises';
import { playLine } from '../src/engine/board';
import { parseInfo } from '../src/engine/stockfish';
import { UciProcess } from '../tests/node-stockfish';
import evidence from '../tests/fixtures/advanced-stockfish.json';

it('rechecks every middlegame candidate with the bundled Stockfish', async () => {
  const engine = await new UciProcess().init({ Hash: 32, Threads: 1 });
  try {
    for (const exercise of DECISION_EXERCISES.filter(e => e.verification.method === 'stockfish')) {
      const original = evidence.positions.find(p => p.fen === exercise.fen)!;
      expect(original, exercise.id).toBeDefined();
      for (const choice of exercise.choices) {
        const uci = playLine(choice.move, exercise.fen).ucis[0];
        engine.send('ucinewgame');
        const output = await engine.until([`position fen ${exercise.fen}`, `go depth 18 searchmoves ${uci}`], line => line.startsWith('bestmove'));
        const info = output.map(parseInfo).filter(i => i !== null).at(-1)!;
        const archived = original.choices.find(c => c.uci === uci)!;
        expect(info?.depth, `${exercise.id}/${choice.move}`).toBeGreaterThanOrEqual(18);
        expect(archived, `${exercise.id}/${choice.move}`).toBeDefined();
        // Detect large numerical drift. This tolerance is not a proof of an
        // outcome; exact endgame results are checked in data-practical.test.ts.
        expect(Math.abs(info.score - archived.score), `${exercise.id}/${choice.move}`).toBeLessThan(150);
      }
    }
  } finally { engine.quit(); }
}, 120000);

it.skipIf(process.env.REFRESH_TABLEBASE !== '1')('refreshes exact tablebase evidence from Lichess', async () => {
  const fens = new Set<string>();
  for (const e of DECISION_EXERCISES.filter(e => e.verification.method === 'tablebase')) {
    for (const choice of e.choices) for (const fen of playLine(choice.line, e.fen).fens) fens.add(fen);
  }
  const positions: Record<string, unknown> = {};
  for (const fen of fens) {
    const url = `https://tablebase.lichess.ovh/standard?fen=${encodeURIComponent(fen)}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
    if (!response.ok) throw new Error(`Tablebase ${response.status}: ${fen}`);
    const data = await response.json() as { category: string; dtz: number; moves: { uci: string; san: string; category: string; dtz: number }[] };
    positions[fen] = { url, category: data.category, dtz: data.dtz, moves: data.moves.map(({ uci, san, category, dtz }) => ({ uci, san, category, dtz })) };
  }
  writeFileSync(new URL('../tests/fixtures/advanced-tablebase.json', import.meta.url), JSON.stringify({ provider: 'Lichess Syzygy tablebase', checkedAt: new Date().toISOString().slice(0, 10), positions }, null, 2) + '\n');
}, 120000);
