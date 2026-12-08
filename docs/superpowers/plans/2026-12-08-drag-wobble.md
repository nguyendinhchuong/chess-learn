# Mộc Mây drag wobble

**Goal:** Add the requested gentle wobble while holding and dragging a chess piece.

**Design:** Horizontal and vertical movement drive independent torsional springs held near the base (82% of the sprite height). Faster movement creates stronger same-direction lean, with smoothly limited input torque and an 18-degree extreme stop. A stationary pointer removes the drive, retaining angular momentum for 1–2 visible decaying rebounds. Piece position stays directly under the pointer. The existing landing animation takes over on a valid drop. Enable only for Mộc Mây with “Theo skin”, animations enabled and no system reduced-motion preference. The user approved the “Ngả trước/sau” preview for integration: screen-up pitches the top away, screen-down toward the player. Vertical pitch is bounded to 22 degrees; diagonal movement combines both axes with piece-relative perspective.

**Architecture:** A small DOM animation controller owns the spring and requestAnimationFrame lifecycle in `src/components/chessDragMotion.ts`. `Board.tsx` supplies pointer samples and stops it on drop, cancel, blur, board changes and unmount. Keep per-frame values outside React state. The starting pointer position defines the drag threshold so slow movement still starts dragging.

**Tech:** Existing React, TypeScript, CSS and Playwright; no new dependencies.

- [x] Add browser checks in `e2e/appearance.spec.ts`: holding vs dragging, direction reversal, bounded rotation, stationary settling, legal drop, rejected/cancelled drop, reduced motion and motion settings. Observe the new behavior fail before implementation.
- [x] Add the controller and integrate the drag lifecycle in `Board.tsx`; add the drag pivot in `src/styles/chess-appearance.css` and update the appearance hint.
- [x] Run the appearance browser suite on desktop/mobile, targeted chess motion/appearance unit tests, production build and diff checks. Inspect the animated drag in Chrome. Obtain a focused code review and fix actionable findings.

**Verification:** New checks first failed on the cumulative drag threshold and missing rotation. After implementation, 12 drag-specific browser cases and 16 existing appearance cases passed across desktop/mobile; 23 targeted unit tests and the production build passed. The existing Vite bundle-size warning remains. Visual inspection confirmed a gentle rotation while dragging on the running preview server. Independent code review found no actionable issues.

## Stronger inertia revision

- Use the exact constant-torque solution of `Iθ'' + cθ' + kθ = τ(hand)` with natural frequency 14 rad/s and damping ratio 0.26. This models an actively driven elastic grip; same-direction tilt is an intentional hand-torque input, not the prediction for an unsupported free pendulum.
- Integrate input samples and frame timestamps on the same time axis, splitting each step at the 40 ms drive timeout. Angular velocity remains continuous when the pointer stops or reverses. The extreme angular stop dissipates outward velocity.
- `tests/chess-drag-motion.test.ts` verifies speed response, direction changes, decaying rebounds, absence of vertical-to-horizontal leakage and stop cleanup; four behavior assertions failed before the revision and all five tests now pass.
- Vertical alternatives remain archived in `output/moc-may-motion/vertical-motion-options.html`. The user selected and approved perspective pitch, now integrated in the production board. Vertical spring offset remains an unused alternative. Both previews were inspected at desktop/mobile widths.
- Physics reference: Timon Idema, [Damped Harmonic Oscillator](https://phys.libretexts.org/Bookshelves/University_Physics/Mechanics_and_Relativity_(Idema)/08%3A_Oscillations/8.02%3A_Damped_Harmonic_Oscillator).

The user has explicitly requested this addition to the approved skin/animation design. Keep changes local for review; no additional commit or deployment is requested.

**Revision checks:** All 28 targeted unit tests passed. The browser run passed 27/28 cases; the remaining landing-color assertion observed the loading skeleton during replacement. The assertion now waits for the real landing and polls its computed color; it passed all six desktop/mobile repeated checks. Production build and diff checks passed. Independent physics/lifecycle review found no actionable defects.

## Approved vertical integration

- [x] Add failing tests for pitch direction, diagonal composition and decay; observe both new cases fail with zero pitch.
- [x] Share the exact spring integrator across independent roll/pitch state, with one frame loop and cleanup only after both settle.
- [x] Match perspective to piece size; keep the existing motion preference/reduced-motion gates and drag/drop lifecycle.
- [x] Review direction, transform composition and cleanup independently; all seven physics unit tests passed in the review.

**Final integration verification:** 30 targeted unit tests, all 30 desktop/mobile appearance browser cases, production build and diff checks passed. Actual-board visual inspection confirmed perspective pitch on the active local server with no JavaScript errors. The existing Vite bundle-size warning remains.
