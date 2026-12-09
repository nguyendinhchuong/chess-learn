# Nineteen opening variations implementation plan

> Use superpowers:subagent-driven-development and dispatching-parallel-agents for isolated content batches and independent review. Work in the existing isolated worktree. The user has approved the nineteen researched variations and their integration; proceed without another approval gate.

**Goal:** Turn all nineteen entries in the opening audit into practical lessons attached to their respective opening, with defensive guidance and an exercise for each color.

**Architecture:** Keep the eight gambit studies unchanged. A lightweight expansion catalog maps nineteen unique lesson IDs to their parent opening. Open a variation through `/khai-cuoc/<parent>?bien=<variation>` from the parent's variation selector and lesson links. Reuse the existing study view and DecisionPractice; load expansion content lazily. Each expansion has two annotated branches, explicit plans/defensive duties for both colors, and two unique exercises with three explained choices. Internal sources and engine evidence are never rendered.

**Tech stack:** React, TypeScript, Vite, Vitest, Playwright, bundled Stockfish 18 lite.

- [x] Write a failing browser test for opening the Hungarian lesson from Italian and verify the failure is its missing link.
- [x] Author nineteen content modules in three disjoint batches under `src/data/openingExpansions/`. Reuse the existing OpeningStudy interface and helpers. Preserve the researched defining moves, qualify evaluations, and validate every move and note.
- [x] Create `openingExpansionCatalog.ts` and `openingExpansions.ts`. Extract `OpeningStudyContent` from the current study page; render expansion routes with the correct parent breadcrumb. Add parent links and selector entries without creating duplicate opening entries or index cards.
- [x] Add structural tests for all nineteen parent mappings, two branches, both-color exercises, unique positions versus existing content, canonical SAN and engine-evidence alignment. Test navigation, answers, progress, keyboard scope and mobile layout in Playwright.
- [x] Verify all 38 exercise roots and 114 candidate moves at depth 18. Review incorrect/accepted labels against the stated task and engine evidence; revise misleading continuations and feedback.
- [x] Perform independent specification/content and code/UI reviews. Resolve findings and rerun affected checks.
- [x] Run full unit tests, production build and relevant browser tests. Update research statuses and README; open an integrated new variation in the running preview.

## Content ownership

- Batch A: Italian Hungarian, Ruy Lopez Schliemann, Scotch Four Knights, King's Gambit Bishop, Philidor Rellstab, Sicilian Moscow.
- Batch B: French Fort Knox, Caro-Kann Tartakower, Scandinavian Qd8, Pirc Sveshnikov, London Pterodactyl, QGD Lasker.
- Batch C: QGA Mannheim, Slav Schlechter, King's Indian Averbakh, Nimzo-Indian Leningrad, Neo-Grünfeld, Dutch Carlsbad, English Hedgehog.
- Root: catalogs, integration, shared view, acceptance and data checks, engine runner/evidence, documentation.

## Validation commands

Use `PATH=/opt/homebrew/bin:$PATH` for all Node tooling.

```sh
npx vitest run tests/data-opening-expansions.test.ts
REFRESH_EXPANSION_EVIDENCE=1 npx vitest run scripts/verify-opening-expansions.test.ts --dir scripts
npx playwright test e2e/opening-expansions.spec.ts e2e/opening-studies.spec.ts e2e/practical-lessons.spec.ts --workers=2
npm test
npm run build
git diff --check
```

Finite-depth engine checks validate training decisions, not forced results for an entire opening. Alternative sound moves must be accepted or rejected only against an explicit narrower task, with clear feedback.

## Completion evidence

- Implemented all nineteen approved parent-linked variations, 38 annotated branches and 38 unique exercises with 114 explained candidates. Full source/verification metadata stays internal.
- All 309 unit tests across 50 files passed. Depth-18 Stockfish verification checked every root and candidate; evidence is archived.
- All 44 new desktop/mobile browser tests passed, alongside 26 legacy practical-study tests. The new recovery test first reproduced a failed-chunk/back-navigation bug; the variation-aware error boundary fixed it.
- Independent integration and chess reviews found no remaining blockers after corrections to bishop origins, pin geometry, open/half-open files and rook coordination. A King's Gambit continuation explicitly demonstrates the queen exchange after Nxg5.
- Production build passed. Per-variation data stays in lazy chunks; the pre-existing large main-bundle warning remains.
- Hungarian Defense is open in the running preview, with exercise progress untouched at 0/2. The audit now records implementation routes and verification totals.
