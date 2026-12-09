import { expect, it } from 'vitest';
import { OPENING_STUDIES } from '../src/data/openingStudies';
import { OPENING_STUDY_CATALOG } from '../src/data/openingStudyCatalog';
import { OPENINGS } from '../src/data/openings';
import { PUZZLES } from '../src/data/puzzles';
import { DECISION_EXERCISES } from '../src/data/decisionExercises';
import { playLine, splitMoves } from '../src/engine/board';
import { validateDecisionExercise } from '../src/data/validateDecisionExercise';
import evidence from './fixtures/opening-studies-stockfish.json';

const positionKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

it('connects eight canonical opening studies without duplicating opening entries', () => {
  expect(OPENING_STUDIES).toHaveLength(8);
  expect(OPENING_STUDY_CATALOG).toHaveLength(8);
  expect(new Set(OPENING_STUDIES.map(s => s.id)).size).toBe(8);
  expect(OPENING_STUDIES.map(s => s.id).sort()).toEqual(OPENING_STUDY_CATALOG.map(s => s.id).sort());
  for (const meta of OPENING_STUDY_CATALOG) {
    expect(OPENINGS.some(o => o.id === meta.id)).toBe(false);
    for (const id of meta.relatedOpeningIds) expect(OPENINGS.some(o => o.id === id), id).toBe(true);
  }
});

it('offers legal annotated branches and plans for both sides in every study', () => {
  const branches = new Set(OPENINGS.flatMap(opening => [opening.moves, ...opening.variations.map(v => v.moves), ...opening.traps.map(t => t.moves)]).map(moves => playLine(moves).ucis.join(' ')));
  for (const study of OPENING_STUDIES) {
    expect(study.whitePlan.length, study.id).toBeGreaterThanOrEqual(3);
    expect(study.blackPlan.length, study.id).toBeGreaterThanOrEqual(3);
    expect(study.keyTakeaways.length, study.id).toBeGreaterThanOrEqual(3);
    expect(study.sources.length, study.id).toBeGreaterThan(0);
    expect(new Set(study.lines.map(line => line.kind))).toEqual(new Set(['accepted', 'defense', 'sideline']));
    expect(new Set(study.lines.map(line => line.id)).size).toBe(study.lines.length);
    for (const branch of study.lines) {
      const setup = playLine(branch.setup);
      const line = playLine(branch.moves, setup.fens.at(-1)!);
      expect(setup.sans, study.id + '/' + branch.id + ' setup SAN').toEqual(splitMoves(branch.setup));
      expect(line.sans, study.id + '/' + branch.id + ' continuation SAN').toEqual(splitMoves(branch.moves));
      expect(line.sans.length, study.id + '/' + branch.id).toBeGreaterThan(0);
      expect(branch.notes.length, study.id + '/' + branch.id).toBe(line.sans.length);
      expect(branch.notes.every(note => note.trim().length > 0)).toBe(true);
      const key = setup.ucis.concat(line.ucis).join(' ');
      expect(branches.has(key), 'Repeated branch: ' + study.id + '/' + branch.id).toBe(false);
      branches.add(key);
    }
  }
});

it('provides twenty-four distinct exercises covering mistakes, defence and alternatives for both colors', () => {
  const positions = new Set([...PUZZLES, ...DECISION_EXERCISES].map(e => positionKey(e.fen)));
  const ids = new Set(DECISION_EXERCISES.map(e => e.id));
  for (const study of OPENING_STUDIES) {
    expect(study.exercises, study.id).toHaveLength(3);
    expect(new Set(study.exercises.map(e => e.scenario))).toEqual(new Set(['punish', 'defend', 'sideline']));
    expect(new Set(study.exercises.map(e => e.fen.split(' ')[1])), study.id).toEqual(new Set(['w', 'b']));
    for (const exercise of study.exercises) {
      expect(validateDecisionExercise(exercise), exercise.id).toEqual([]);
      expect(exercise.lessonId).toBe('opening-' + study.id);
      expect(exercise.choices).toHaveLength(3);
      expect(playLine(exercise.setup).fens.at(-1), exercise.id).toBe(exercise.fen);
      expect(playLine(exercise.setup).sans, exercise.id + ' setup SAN').toEqual(splitMoves(exercise.setup));
      for (const choice of exercise.choices) expect(playLine(choice.line, exercise.fen).sans, exercise.id + '/' + choice.id + ' SAN').toEqual(splitMoves(choice.line));
      expect(positions.has(positionKey(exercise.fen)), 'Repeated exercise position: ' + exercise.id).toBe(false);
      expect(ids.has(exercise.id), 'Repeated exercise ID: ' + exercise.id).toBe(false);
      positions.add(positionKey(exercise.fen)); ids.add(exercise.id);
    }
  }
});

it('keeps engine evidence aligned with all current exercise positions and choices', () => {
  const exercises = OPENING_STUDIES.flatMap(study => study.exercises);
  expect(evidence.positions).toHaveLength(exercises.length);
  for (const exercise of exercises) {
    const position = evidence.positions.find(item => item.id === exercise.id)!;
    expect(position?.fen, exercise.id).toBe(exercise.fen);
    expect(position.best.depth).toBeGreaterThanOrEqual(18);
    expect(position.choices).toHaveLength(exercise.choices.length);
    for (const choice of exercise.choices) {
      const recorded = position.choices.find(item => item.id === choice.id)!;
      expect(recorded?.move, exercise.id + '/' + choice.id).toBe(choice.move);
      expect(recorded.accepted).toBe(choice.accepted);
      expect(recorded.depth).toBeGreaterThanOrEqual(18);
      expect(recorded.pv[0]).toBe(playLine(choice.move, exercise.fen).ucis[0]);
      expect(playLine(recorded.pvSan, exercise.fen).ucis).toEqual(recorded.pv);
    }
  }
});
