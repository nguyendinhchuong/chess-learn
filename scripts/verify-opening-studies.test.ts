import { readFileSync, writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { OPENING_STUDIES } from '../src/data/openingStudies';
import { Position, playLine } from '../src/engine/board';
import { parseInfo, toAnalysisLine } from '../src/engine/stockfish';
import { UciProcess } from '../tests/node-stockfish';

type EvidenceLine = { depth: number; score: number; scoreWhite: number; pv: string[]; pvSan: string[] };
type EvidencePosition = { id: string; fen: string; best: EvidenceLine; choices: (EvidenceLine & { id: string; move: string; accepted: boolean })[] };
const outputFile = new URL('../tests/fixtures/opening-studies-stockfish.json', import.meta.url);

it('checks each opening exercise candidate with Stockfish and records reproducible evidence', async () => {
  const refresh = process.env.REFRESH_OPENING_EVIDENCE === '1';
  const archived: { positions: EvidencePosition[] } | null = refresh ? null : JSON.parse(readFileSync(outputFile, 'utf8'));
  const engine = await new UciProcess().init({ Hash: 32, Threads: 1 });
  const positions: EvidencePosition[] = [];
  const analyze = async (fen: string, move?: string): Promise<EvidenceLine> => {
    engine.send('ucinewgame');
    const uci = move ? playLine(move, fen).ucis[0] : undefined;
    const out = await engine.until([`position fen ${fen}`, `go depth 18${uci ? ' searchmoves ' + uci : ''}`], line => line.startsWith('bestmove'));
    const info = out.map(parseInfo).filter(i => i !== null).at(-1)!;
    expect(info?.depth).toBeGreaterThanOrEqual(18);
    const line = toAnalysisLine(new Position(fen), info)!;
    return { depth: info.depth, score: info.score, scoreWhite: line.scoreWhite, pv: line.pv, pvSan: line.pvSan };
  };
  try {
    for (const study of OPENING_STUDIES) for (const exercise of study.exercises) {
      const position: EvidencePosition = { id: exercise.id, fen: exercise.fen, best: await analyze(exercise.fen), choices: [] };
      for (const choice of exercise.choices) {
        const evidence = await analyze(exercise.fen, choice.move);
        position.choices.push({ id: choice.id, move: choice.move, accepted: choice.accepted, ...evidence });
        if (archived) {
          const previous = archived.positions.find(p => p.id === exercise.id);
          expect(previous?.fen, exercise.id).toBe(exercise.fen);
          const old = previous?.choices.find(c => c.id === choice.id);
          expect(old?.move, exercise.id + '/' + choice.id).toBe(choice.move);
          expect(Math.abs(evidence.score - old!.score)).toBeLessThan(150);
        }
      }
      positions.push(position);
      console.log(exercise.id, 'best', position.best.score, position.choices.map(c => `${c.move}:${c.score}${c.accepted ? '✓' : ''}`).join(' '));
    }
  } finally { engine.quit(); }
  if (refresh) writeFileSync(outputFile, JSON.stringify({ engine: 'Stockfish 18 lite single', depth: 18, hashMB: 32, threads: 1, checkedAt: '2026-12-08', note: 'Finite-depth estimates; principal variations are illustrative, not forced sequences.', positions }, null, 2) + '\n');
}, 180000);
