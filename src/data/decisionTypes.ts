export interface DecisionChoice {
  id: string;
  move: string;
  label: string;
  /** Meets the stated task; several choices may be acceptable. */
  accepted: boolean;
  feedback: string;
  line: string;
  notes: string[];
}

export interface DecisionExercise {
  id: string;
  lessonId: string;
  title: string;
  fen: string;
  goal: 'calculate' | 'plan' | 'defend' | 'draw';
  prompt: string;
  context: string;
  takeaway: string;
  source: { label: string; url: string; gameId?: string; ply?: number };
  verification: { method: 'stockfish' | 'tablebase'; description: string; checkedAt: string };
  choices: DecisionChoice[];
}
