import type { DecisionExercise } from './decisionTypes';
import { checkFen } from './validate';
import { playLine } from '../engine/board';

export function validateDecisionExercise(exercise: DecisionExercise): string[] {
  const fenError = checkFen(exercise.fen);
  const errors: string[] = fenError ? [`${exercise.id}: ${fenError}`] : [];
  if (exercise.choices.length < 2) errors.push(`${exercise.id}: needs two choices`);
  if (!exercise.choices.some(c => c.accepted)) errors.push(`${exercise.id}: no accepted answer`);
  const ids = new Set<string>();
  for (const choice of exercise.choices) {
    const where = `${exercise.id}/${choice.id}`;
    if (ids.has(choice.id)) errors.push(`${where}: duplicate choice id`);
    ids.add(choice.id);
    try {
      const line = playLine(choice.line, exercise.fen);
      const move = playLine(choice.move, exercise.fen);
      if (move.ucis.length !== 1 || line.ucis[0] !== move.ucis[0]) errors.push(`${where}: first move mismatch`);
      if (choice.notes.length !== line.sans.length || choice.notes.some(n => !n.trim())) errors.push(`${where}: notes missing`);
    } catch (e) { errors.push(`${where}: invalid line: ${String(e)}`); }
  }
  return errors;
}
