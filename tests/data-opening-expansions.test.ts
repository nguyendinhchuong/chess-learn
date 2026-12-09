import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { OPENING_EXPANSIONS } from '../src/data/openingExpansions';
import { OPENING_EXPANSION_CATALOG } from '../src/data/openingExpansionCatalog';
import { OPENING_EXPANSION_LOADERS } from '../src/data/openingExpansionLoaders';
import { OPENING_STUDIES } from '../src/data/openingStudies';
import { OPENINGS } from '../src/data/openings';
import { PUZZLES } from '../src/data/puzzles';
import { DECISION_EXERCISES } from '../src/data/decisionExercises';
import { playLine, splitMoves } from '../src/engine/board';
import { validateDecisionExercise } from '../src/data/validateDecisionExercise';
import type { OpeningStudy } from '../src/data/openingStudyTypes';

const key = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

it('adds exactly one approved variation to each original opening through a matching lazy loader', async () => {
  expect(OPENINGS).toHaveLength(19);
  expect(OPENING_EXPANSIONS).toHaveLength(19);
  expect(OPENING_EXPANSION_CATALOG).toHaveLength(19);
  expect(OPENING_EXPANSIONS.map(s => s.id).sort()).toEqual(OPENING_EXPANSION_CATALOG.map(s => s.id).sort());
  expect(OPENING_EXPANSION_CATALOG.map(s => s.parentId).sort()).toEqual(OPENINGS.map(o => o.id).sort());
  expect(Object.keys(OPENING_EXPANSION_LOADERS).sort()).toEqual(OPENING_EXPANSIONS.map(s => s.id).sort());
  for (const meta of OPENING_EXPANSION_CATALOG) {
    expect(meta.relatedOpeningIds).toEqual([meta.parentId]);
    expect(OPENINGS.some(o => o.id === meta.id)).toBe(false);
    expect(OPENING_STUDIES.some(s => s.id === meta.id)).toBe(false);
    expect((await OPENING_EXPANSION_LOADERS[meta.id]()).default.id).toBe(meta.id);
  }
});

it('preserves each researched line and supplies two legal annotated branches with both-side defensive guidance', () => {
  const branches = new Set(OPENINGS.flatMap(o => [o.moves, ...o.variations.map(v => v.moves), ...o.traps.map(t => t.moves)]).concat(OPENING_STUDIES.flatMap(s => s.lines.map(l => l.setup + ' ' + l.moves))).map(moves => playLine(moves).ucis.join(' ')));
  for (const study of OPENING_EXPANSIONS) {
    const meta = OPENING_EXPANSION_CATALOG.find(m => m.id === study.id)!;
    const defining = playLine(meta.definingMoves).ucis;
    expect(study.lines.some(l => {
      const line = playLine(l.setup + ' ' + l.moves).ucis;
      return defining.every((move, i) => line[i] === move);
    }), study.id + ': researched line').toBe(true);
    for (const texts of [study.whitePlan, study.blackPlan, study.keyTakeaways]) {
      expect(texts.length, study.id).toBeGreaterThanOrEqual(3);
      expect(texts.every(text => text.trim().length > 0), study.id).toBe(true);
    }
    expect(study.sources.length, study.id).toBeGreaterThan(0);
    expect(study.lines, study.id).toHaveLength(2);
    expect(new Set(study.lines.map(l => l.kind)), study.id).toEqual(new Set(['accepted', 'defense']));
    expect(new Set(study.lines.map(l => l.id)).size, study.id).toBe(2);
    for (const branch of study.lines) {
      const setup = playLine(branch.setup);
      const line = playLine(branch.moves, setup.fens.at(-1)!);
      expect(setup.sans, study.id).toEqual(splitMoves(branch.setup));
      expect(line.sans, study.id).toEqual(splitMoves(branch.moves));
      expect(line.sans.length, study.id).toBeGreaterThan(0);
      expect(branch.notes, study.id).toHaveLength(line.sans.length);
      expect(branch.notes.every(note => note.trim()), study.id).toBe(true);
      const branchKey = setup.ucis.concat(line.ucis).join(' ');
      expect(branches.has(branchKey), 'Duplicate branch: ' + study.id).toBe(false);
      branches.add(branchKey);
    }
  }
});

it('provides 38 unique decision positions, one for each color per variation, without duplicating existing training', () => {
  const oldExercises = [...DECISION_EXERCISES, ...OPENING_STUDIES.flatMap(s => s.exercises)];
  const positions = new Set([...PUZZLES, ...oldExercises].map(e => key(e.fen)));
  const ids = new Set(oldExercises.map(e => e.id));
  for (const study of OPENING_EXPANSIONS) {
    expect(study.exercises, study.id).toHaveLength(2);
    expect(new Set(study.exercises.map(e => e.fen.split(' ')[1])), study.id).toEqual(new Set(['w', 'b']));
    for (const exercise of study.exercises) {
      expect(validateDecisionExercise(exercise), exercise.id).toEqual([]);
      expect(exercise.lessonId).toBe('opening-' + study.id);
      expect(exercise.choices).toHaveLength(3);
      expect(exercise.choices.some(c => !c.accepted)).toBe(true);
      expect(playLine(exercise.setup).fens.at(-1), exercise.id).toBe(exercise.fen);
      expect(playLine(exercise.setup).sans, exercise.id).toEqual(splitMoves(exercise.setup));
      for (const choice of exercise.choices) expect(playLine(choice.line, exercise.fen).sans, exercise.id + '/' + choice.id).toEqual(splitMoves(choice.line));
      expect(positions.has(key(exercise.fen)), 'Repeated position: ' + exercise.id).toBe(false);
      expect(ids.has(exercise.id), 'Repeated ID: ' + exercise.id).toBe(false);
      positions.add(key(exercise.fen)); ids.add(exercise.id);
    }
  }
});

it('archives depth-18 engine evidence for every current training choice', () => {
  type Evidence = { positions: { id: string; fen: string; best: { depth: number }; choices: { id: string; move: string; accepted: boolean; depth: number; pv: string[]; pvSan: string[] }[] }[] };
  const evidence: Evidence = JSON.parse(readFileSync(new URL('./fixtures/opening-expansions-stockfish.json', import.meta.url), 'utf8'));
  const exercises: OpeningStudy['exercises'] = OPENING_EXPANSIONS.flatMap(s => s.exercises);
  expect(evidence.positions).toHaveLength(exercises.length);
  for (const exercise of exercises) {
    const position = evidence.positions.find(p => p.id === exercise.id)!;
    expect(position?.fen, exercise.id).toBe(exercise.fen);
    expect(position.best.depth).toBeGreaterThanOrEqual(18);
    expect(position.choices).toHaveLength(exercise.choices.length);
    for (const choice of exercise.choices) {
      const recorded = position.choices.find(c => c.id === choice.id)!;
      expect(recorded?.move, exercise.id + '/' + choice.id).toBe(choice.move);
      expect(recorded.accepted).toBe(choice.accepted);
      expect(recorded.depth).toBeGreaterThanOrEqual(18);
      expect(recorded.pv[0]).toBe(playLine(choice.move, exercise.fen).ucis[0]);
      expect(playLine(recorded.pvSan, exercise.fen).ucis).toEqual(recorded.pv);
    }
  }
});
