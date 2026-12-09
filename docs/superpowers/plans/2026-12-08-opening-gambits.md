# Opening gambits implementation plan

> Execute in this existing isolated worktree. Use superpowers:subagent-driven-development for content authoring and independent review; integrate and verify in the current session. The user approved the eight topics and requested implementation, so no additional approval gate is needed.

**Goal:** Add Alien, Martian, Halloween, Vienna, Smith–Morra, Portuguese, Nakhmanson and Stafford as practical opening studies, then audit the 19 existing openings and research missing variations.

**Architecture:** A small catalog links canonical studies from the opening index and relevant existing opening pages. Study content and exercises load on demand. Reuse the existing board, line controls and DecisionPractice; keep research sources and engine evidence internal. Keep the 19 original opening entries and existing lessons intact except for evidenced corrections.

**Tech stack:** React, TypeScript, Vite, Vitest, Playwright, bundled Stockfish 18.

- [x] Add a failing browser acceptance test: index discovery, parent links, eight routes, branch playback, exercises, persistence, no source panels, mobile layout.
- [x] Define catalog and content interfaces. Each study has three annotated branches and three distinct exercises; cover both colors and accepted, defensive and alternate responses. Store setup moves for reproducibility.
- [x] Author Vietnamese content with concrete plans, realistic risk descriptions and candidate feedback. Validate all moves and notes, then check exercise candidates with Stockfish. Do not label a move wrong merely because another sound move exists.
- [x] Implement a lazy study page and catalog links, reusing existing practice and playback components. Index filtering respects the recommended playing side; every study teaches both sides.
- [x] Audit existing opening legality, prose, duplicated lines and pedagogical coverage. Research at least one missing branch for every existing opening; save exact moves, sources and recommendation in an internal research artifact. Additional unapproved branches remain recommendations.
- [x] Review content against scope, then review code and data quality. Fix findings before final validation.
- [x] Run data checks, full unit tests, build and targeted desktop/mobile browser tests. Open the new study in the running preview and report completed content plus follow-up research.

## File ownership

- Root: `src/data/openingStudyTypes.ts`, `src/data/openingStudyCatalog.ts`, `src/pages/OpeningStudyPage.tsx`, integration in `src/App.tsx` / `src/pages/Openings.tsx`, tests, engine fixtures and documentation.
- Content author: `src/data/openingStudies.ts` and supporting files under `src/data/openingStudies/` only.
- Audit researcher: `docs/research/opening-audit-2026-12-08.json` only; report proposed corrections separately for root to review.

## Verification requirements

Every study is reachable once in the catalog, every related opening exists, each exercise position equals its recorded setup, all candidate and branch continuations are legal and annotated, and exercise positions do not duplicate existing puzzles or practical lessons. Browser checks must exercise answers and playback, not merely count headings. Engine evidence records FEN, candidate, depth and principal variation; finite-depth scores are estimates, not proofs of opening outcomes.

## Completion evidence

- Eight studies, 24 annotated branches and 24 distinct exercises with 72 candidate moves. Every study includes plans and defensive responses for both colors.
- Stockfish 18 lite checked 24 root positions and 72 forced candidates at depth 18; evidence is archived in `tests/fixtures/opening-studies-stockfish.json`.
- All 305 unit tests in 49 files passed. All 26 targeted Playwright tests passed across desktop and mobile, including regression coverage for short windows and the previous advanced lessons.
- Production build passed. The existing main bundle still emits Vite's size warning; the study page loads as a separate chunk.
- Audited all 19 existing openings, applied 26 recorded corrections and researched 19 additional variations. The research artifact distinguishes proposals from implemented lessons.
- Independent content and UI review findings were resolved. The running preview is open to Alien Gambit with untouched exercise progress.
