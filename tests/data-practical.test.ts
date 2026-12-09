import { describe, expect, it } from 'vitest';
import { validateDecisionExercise } from '../src/data/validateDecisionExercise';
import type { DecisionExercise } from '../src/data/decisionTypes';
import { DECISION_EXERCISES } from '../src/data/decisionExercises';
import { GAMES } from '../src/data/games';
import { PUZZLES } from '../src/data/puzzles';
import { playLine } from '../src/engine/board';
import { ADVANCED_LESSONS } from '../src/data/lessons/advanced';
import { ALL_LESSONS } from '../src/data/lessons';
import { validateLesson } from '../src/data/validate';
import tablebaseFixture from './fixtures/advanced-tablebase.json';

type TablebasePosition = { category: string; moves: { uci: string; san: string; category: string }[] };
const exactPositions: Record<string, TablebasePosition> = tablebaseFixture.positions;

const sample: DecisionExercise = {
  id: 'sample', lessonId: 'sample-lesson', title: 'Tìm nước giữ hòa',
  fen: 'R7/6k1/P4r2/8/3K4/8/8/8 b - - 0 1', goal: 'draw',
  prompt: 'Chọn nước giữ hòa.', context: 'Thế lý thuyết.', takeaway: 'Giữ áp lực ngang.',
  source: { label: 'Lichess tablebase', url: 'https://tablebase.lichess.ovh/' },
  verification: { method: 'tablebase', description: 'Tra cứu chính xác 5 quân.', checkedAt: '2026-12-08' },
  choices: [
    { id: 'a', move: 'Rg6', label: 'Giữ áp lực ngang', accepted: true, feedback: 'Giữ hòa.', line: 'Rg6 a7 Ra6', notes: ['Ép tốt.', 'Đẩy tốt.', 'Đánh từ sau.'] },
    { id: 'b', move: 'Rf4+', label: 'Chiếu ngay', accepted: false, feedback: 'Mất thế hòa.', line: 'Rf4+ Ke5', notes: ['Mất hàng 6.', 'Tiến Vua.'] },
  ],
};

describe('decision exercise validation', () => {
  it('accepts a legal annotated position', () => expect(validateDecisionExercise(sample)).toEqual([]));
  it('rejects illegal continuations', () => {
    const bad = structuredClone(sample); bad.choices[0].line = 'Rg6 a8=Q';
    expect(validateDecisionExercise(bad).join(' ')).toMatch(/line/i);
  });
  it('rejects duplicate choice IDs and absent accepted answers', () => {
    const bad = structuredClone(sample); bad.choices[1].id = 'a'; bad.choices[0].accepted = false;
    expect(validateDecisionExercise(bad).join(' ')).toMatch(/duplicate/i);
    expect(validateDecisionExercise(bad).join(' ')).toMatch(/accepted/i);
  });
  it('rejects a first move inconsistent with the selected choice', () => {
    const bad = structuredClone(sample); bad.choices[0].move = 'Rh6';
    expect(validateDecisionExercise(bad).join(' ')).toMatch(/first move/i);
  });
  it('requires an explanation for every played move', () => {
    const bad = structuredClone(sample); bad.choices[0].notes = [''];
    expect(validateDecisionExercise(bad).join(' ')).toMatch(/notes/i);
  });
});

it('has twelve legal, nonduplicated exercises with traceable game positions', () => {
  expect(DECISION_EXERCISES).toHaveLength(12);
  expect(new Set(DECISION_EXERCISES.map(e => e.id)).size).toBe(12);
  const positionKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ');
  const existing = new Set(PUZZLES.map(p => positionKey(p.fen)));
  const seen = new Set<string>();
  for (const exercise of DECISION_EXERCISES) {
    expect(validateDecisionExercise(exercise), exercise.id).toEqual([]);
    const key = positionKey(exercise.fen);
    expect(existing.has(key), exercise.id + ' duplicates an existing puzzle').toBe(false);
    expect(seen.has(key), exercise.id + ' duplicates another decision position').toBe(false);
    seen.add(key);
    if (exercise.source.gameId) {
      const game = GAMES.find(g => g.id === exercise.source.gameId)!;
      expect(playLine(game.moves).fens[exercise.source.ply!]).toBe(exercise.fen);
    }
  }
});

it('connects four advanced lessons to exercises, sources and existing prerequisites', () => {
  expect(ADVANCED_LESSONS).toHaveLength(4);
  expect(new Set(ALL_LESSONS.map(l => l.id)).size).toBe(ALL_LESSONS.length);
  for (const lesson of ADVANCED_LESSONS) {
    expect(validateLesson(lesson)).toEqual([]);
    expect(lesson.exerciseIds).toHaveLength(3);
    expect(lesson.sources!.length).toBeGreaterThan(0);
    expect(lesson.prerequisites!.every(id => ALL_LESSONS.some(l => l.id === id))).toBe(true);
    for (const id of lesson.exerciseIds!) expect(DECISION_EXERCISES.find(e => e.id === id)?.lessonId).toBe(lesson.id);
  }
  for (const exercise of DECISION_EXERCISES) expect(ALL_LESSONS.find(l => l.id === exercise.lessonId)?.exerciseIds).toContain(exercise.id);
});

it('matches exact tablebase outcomes throughout every endgame continuation', () => {
  for (const exercise of DECISION_EXERCISES.filter(e => e.verification.method === 'tablebase')) {
    expect(exactPositions[exercise.fen]?.category, exercise.id).toBe('draw');
    for (const choice of exercise.choices) {
      const line = playLine(choice.line, exercise.fen);
      expect(exactPositions[exercise.fen].moves.find(m => m.uci === line.ucis[0])?.category).toBe(choice.accepted ? 'draw' : 'win');
      for (const fen of line.fens.slice(1)) {
        // All these defensive positions start with Black to move. On a rejected
        // branch White wins; API categories always refer to the CURRENT side.
        const expected = choice.accepted ? 'draw' : fen.split(' ')[1] === 'w' ? 'win' : 'loss';
        expect(exactPositions[fen]?.category, `${exercise.id}/${choice.id}: ${fen}`).toBe(expected);
      }
    }
  }
  const distance = DECISION_EXERCISES.find(e => e.id === 'nc-rook-distance')!;
  expect(exactPositions[distance.fen].moves.filter(m => m.category === 'draw').map(m => m.san)).toEqual(['Ra8+']);
});
