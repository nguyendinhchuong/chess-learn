import type { DecisionExercise } from './decisionTypes';

export interface OpeningStudyMeta {
  id: string;
  title: string;
  familyLabel: string;
  forSide: 'white' | 'black';
  relatedOpeningIds: string[];
  description: string;
}

export interface OpeningStudyCardMeta extends OpeningStudyMeta {
  /** Small defining sequence for the card; does not load full lesson data. */
  previewMoves: string;
}

export interface OpeningStudyLine {
  id: string;
  title: string;
  kind: 'accepted' | 'defense' | 'sideline';
  /** Legal moves from the starting position, ending at the teaching position. */
  setup: string;
  /** Continuation from the setup; every ply has a teaching note. */
  moves: string;
  notes: string[];
  explanation: string;
}

export interface OpeningStudyExercise extends DecisionExercise {
  setup: string;
  scenario: 'punish' | 'defend' | 'sideline';
}

export interface OpeningStudy {
  id: string;
  intro: string;
  practicalUse: string;
  whitePlan: string[];
  blackPlan: string[];
  keyTakeaways: string[];
  lines: OpeningStudyLine[];
  exercises: OpeningStudyExercise[];
  /** Research metadata is deliberately absent from the learner interface. */
  sources: { label: string; url: string }[];
}
