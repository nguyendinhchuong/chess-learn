# Dragon engines implementation plan

**Goal:** Run both level-6 bots using dedicated engines, targeting ~2700 Elo with honest fallback and rating labels.

**Architecture:** Separate bot Workers share a UCI transport; board validation stays variant-specific. Existing analysis Workers remain independent. Pikafish and its network are local static assets, fetched only on demand.

**Tech stack:** TypeScript, React, Web Workers, WebAssembly, Vitest, Playwright.

- [x] Add failing protocol tests in `tests/uci-bot.test.ts`: strength settings, actual bestmove selection, history, no-PV results, cancellation during load/search, timeouts and failed startup.
- [x] Implement `src/engine/uci-bot.ts`, returning raw bestmove and search metadata. Use handshake before search, bound startup/search time, terminate workers on cancellation, and reject errors so clients can fall back.
- [x] Package verified Pikafish JS/WASM and chunked NNUE in `public/pikafish/`; add adapter Worker, provenance, checksums, license, reproducible source/download instructions and verification script. Add COOP/COEP to Vite and static hosting.
- [x] Add client routing tests, then route only level 6 in both clients, validate legal moves and guard fallback against cancellation. Mark results with engine metadata.
- [x] Update level-6 profiles, selection/game target labels, loading/fallback text and README; preserve levels 1–5.
- [x] Run real engine browser tests including move history, tactical move, cancellation/restart, missing assets/unsupported environment, and UI flow. Run `npm test` and `npm run build`.
- [x] Review the change, fix findings, rerun affected checks and report measured outcomes/limits.

## Verification (2026-12-09)

- `npm test`: 49 files, 316 tests passed, including 23 new protocol/client tests.
- `npx playwright test e2e/dragon-engines.spec.ts --workers=1`: 18 passed (desktop and mobile emulation).
- Selected existing online-room and low-level bot flows: 12 passed across desktop/mobile; Vite logged EPIPE on WebSocket teardown, without test failures.
- `npm run build`: passed; Vite reports the main bundle exceeds its 1600 kB warning threshold (1639.64 kB).
- `node scripts/verify-pikafish.mjs`: all local assets match pinned hashes.
- Production preview: both bots played an opening move with target/engine labels, no app console errors or blocked resources. Google Fonts/GTM returned 200; Analytics collection returned 204. Desktop screenshots inspected.
- Real Pikafish smoke: starting position, 1-second budget, completed depth 18 on this machine. This is a performance observation, not Elo calibration.
- Independent code review found no actionable correctness issue. Its COEP/production-resource concern was checked in production preview.

Use the system Node if Codex's bundled Node rejects Rollup's native-module signature: `PATH=/opt/homebrew/bin:$PATH npm test`. No deployment or calibrated rating tournament was performed.
