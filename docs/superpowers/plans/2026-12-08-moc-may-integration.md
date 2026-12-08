# Mộc Mây integration plan

> **For agentic workers:** Use superpowers:subagent-driven-development for isolated asset work and review; the controller owns app integration. Steps use checkbox syntax for tracking.

**Goal:** Ship the approved Mộc Mây chess pieces, five colorways and soft movement/capture animation, with an accessible appearance picker.

**Architecture:** Keep classic assets and existing preferences compatible. A typed appearance registry supplies reusable SVG pieces and board colors; a context and root CSS variables keep boards, miniatures, notation and promotion choices consistent. A separate transition detector and cancellable Web Animations renderer handle valid forward moves, captures, en passant, castling and promotion without delaying game state.

**Tech Stack:** Existing React 18, TypeScript, SVG, CSS, Web Animations API, Vitest and Playwright. No additional runtime dependencies.

## Approved design and acceptance

- Mộc Mây has the approved rounded clay silhouettes: cross king, rounded crown queen, slit bishop, cloud-mane knight, broad rook and round pawn. Provide both armies and all six types as scalable assets.
- Colorways: original clay, Matcha, Đại Dương, Oải Hương, Đào Hồng. A colorway sets coordinated pieces and board; users can then choose the board independently.
- Keep Cổ điển and the existing wood/green/blue boards. Preserve saved choices and isolate chess appearance from xiangqi preferences.
- Replace the chess palette cycle button with a dialog containing a live board preview, skin choices, named palettes, board choices and soft/simple/off motion choices. Apply immediately and persist; provide close button, Escape, keyboard focus and a mobile layout.
- Soft movement uses anticipation, lift, travel and a single settle. Pawn/ordinary move 320 ms, knight 380 ms, capture 420 ms; captured sprites contract and fade with three small cloud puffs. Reduced motion uses a short plain slide, with no lift, squash or particles.
- Input and engine state remain immediate. Cancel animations on subsequent moves, undo/navigation, orientation/appearance changes and unmount; correctly show castling rooks, captured en-passant pawns and promoted pieces. Drag drops settle in place without replaying the full route.

## Tasks

- [x] 1. Add and run failing registry/legacy-settings tests; create `src/lib/chessAppearance.ts`, `src/assets/mocMay.ts` and `tests/chess-appearance.test.ts`. Verify all 60 piece variants and fallback behavior.
- [x] 2. Add and run failing move-transition tests in `tests/chess-motion.test.ts`; implement `src/components/chessMotion.ts` with exact legal forward-transition detection and cleanup. Cases: normal, capture, knight, castle, en passant, promotion, undo, unrelated FEN and invalid move.
- [x] 3. Extend `src/lib/storage.ts`; add appearance context/image component and `src/components/ChessAppearancePicker.tsx`. Integrate in `src/App.tsx` and add scoped CSS. Preserve existing xiangqi controls and saved settings.
- [x] 4. Integrate motion in `src/components/Board.tsx`; use themed pieces in main board, MiniBoard, promotion, notation, player captures, online side icons and landing pieces. Avoid per-frame React state updates.
- [x] 5. Add focused browser coverage in `e2e/appearance.spec.ts` for picking/persistence, miniatures, live motion, reduced motion and mobile dialog/focus. Run targeted tests then `npm test` and `npm run build`; visually inspect desktop/mobile skin layouts.
- [x] 6. Obtain independent spec and code review, fix actionable findings, rerun affected checks and report the delivered behavior with verification evidence.

## Validation commands

```sh
npx vitest run tests/chess-appearance.test.ts tests/chess-motion.test.ts
npm test
npm run build
npx playwright test e2e/appearance.spec.ts
git diff --check
```

The existing preview under `output/moc-may-motion/` is design evidence, not a runtime dependency. No deployment or unrelated engine changes are included.

## Verification results

- All 60 generated SVG variants parsed and decoded in Chrome; contact sheet visually inspected.
- `npm test`: 46 files, 286 tests passed. Final targeted registry/transition run: 23 tests passed.
- Appearance browser coverage: 12 desktop/mobile checks passed; 4 additional desktop/mobile checks for dragged castling, en passant and undo passed. Both dialog layouts visually inspected.
- `npm run build` and `git diff --check` passed. Vite reports the main bundle above its 1600 kB warning threshold (1633.78 kB minified).
- Independent spec review and code quality review passed. Spec review fixes have regression coverage for legacy xiangqi colors, animation cancellation after changing board color, puzzle indicators and landing board colors.
