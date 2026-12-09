# Advanced practical chess implementation plan

> **For agentic workers:** Use superpowers:subagent-driven-development. The user approved the four priorities and implementation on 2026-12-08; no additional design approval is needed.

**Goal:** Add four advanced Vietnamese lessons with verified decision exercises, and qualify overgeneralized existing advice without duplicating the foundation curriculum.

**Architecture:** Keep the existing lesson categories and diagram player. Add an optional, separate decision-exercise collection per lesson: a position, an explicit learning objective, candidate choices, feedback, and verified continuations. Decision exercises distinguish a correct plan or holding a draw from forced wins; existing tactical puzzles remain compatible. Add references and prerequisite links to the new lessons. Use existing bundled Stockfish in reproducible verification, with exact tablebase evidence for theoretical draws where available.

**Tech Stack:** TypeScript, React, existing chess rules and Stockfish 18, Vitest, Playwright.

## Accepted content

1. Selective calculation: comparison, elimination, move order, strongest reply, evaluation at the end of a line.
2. Pawn tension and timing: retain/release tension, prepare a break, evaluate the resulting piece activity and irreversible weaknesses.
3. Practical defence: active/passive defence, returning material, simplifying into a known draw, distinguish objective draws from practical chances.
4. Advanced rook endings: checking distance, short/long side, Vančura, choosing a defensive setup and transitions.

Each lesson must add decision-making detail beyond existing lessons, include prerequisites, worked legal diagrams with per-move explanations, and at least three exercises with plausible alternatives. A rejected option may be playable but fail the stated task; feedback must not mislabel every alternative as a losing move.

## Tasks

- [x] Audit and qualify absolute advice in the four existing lesson files; preserve IDs, diagrams and lesson structure. Validate existing lesson data afterwards.
- [x] Select and analyse positions before authoring new claims. Record source, starting FEN, candidate continuations, verification method and evaluation from the solver's perspective. Check theoretical draw examples independently of heuristic evaluation.
- [x] Add `src/data/decisionExercises.ts` types and helpers, optional `Lesson.exerciseIds`, prerequisite and source fields. Write failing validation tests for illegal continuations, duplicate choice IDs, absent correct answers and a mismatched first move before implementing validation.
- [x] Add four lessons under `src/data/lessons/advanced.ts`, the decision-exercise data and index registration. Validate every diagram and annotation; do not repeat foundation definitions.
- [x] Add `src/components/DecisionPractice.tsx`: accessible choices, immediate pedagogical feedback, review a chosen line with existing board controls, retry, progress scoped by exercise ID. Do not reveal the answer before an attempt or explicit reveal. Reset board and choice state when switching exercises or lessons.
- [x] Integrate exercises, prerequisite links and references in `src/pages/LessonPage.tsx`; add discovery from `src/pages/Puzzles.tsx`. Reuse existing typography and responsive layout.
- [x] Add reproducible Stockfish verification in `scripts/verify-practical.test.ts` and exact endgame verification fixtures with provenance; regular tests replay all lines and check data invariants.
- [x] Run content tests, full unit tests, production build and targeted desktop/mobile Playwright checks for correct/wrong/retry/reveal/navigation. Review spec coverage and code quality, resolve findings, update README and this checklist.

## Verification commands

`npx vitest run tests/data-practical.test.ts tests/data-notes-lessons.test.ts tests/data-chienLuoc.test.ts tests/data-chienThuat.test.ts tests/data-nhapMon.test.ts tests/data-tanCuoc.test.ts`

`npx vitest run scripts/verify-practical.test.ts --dir scripts`

`npm test`

`npm run build`

`npx playwright test e2e/practical-lessons.spec.ts`

## Constraints

Use the already isolated worktree. Do not alter Xiangqi curriculum or its puzzle solver. Do not publish, deploy, or merge. Research findings and calculated variations must be distinguished from formal tablebase results. Acceptance is learning to choose and explain a practical decision, not memorising one engine line.

## Verified outcome

- Four advanced lessons, 24 sections, 12 decision exercises, 36 annotated candidate branches. Eight historical game positions replay to the exact source FEN; no starting FEN duplicates existing tactical puzzles.
- Stockfish 18 rechecked all 24 middlegame candidates separately to depth 18. Offline evidence records settings, score perspective and principal variations.
- Lichess Syzygy confirms all 31 distinct endgame positions along the displayed branches, including the unique drawing move in the checking-distance exercise. Full online refresh succeeded.
- Full unit suite: 48 files / 301 tests passed. After final prose edits, all six targeted content suites (13 tests) passed again.
- Production build passed. Four Playwright checks passed across desktop and mobile; screenshots inspected. Follow-up browser review confirmed arrow keys stay inside the exercise and replay labels show the actual side to move.
- Independent content and code reviews: all substantive findings resolved.
- One existing diagram was deliberately corrected beyond the initial prose-only audit: the simplification example now places the black king on e8 and plays Rxd8+ Kxd8, genuinely exchanging rooks. Notes and caption were updated and replay checked.
- No package, lockfile, Xiangqi curriculum or existing tactical puzzle solver changes.
