# Rồng Thần: Stockfish và Pikafish

User approved upgrading both level-6 bots with dedicated engines, targeting approximately 2700 Elo. Keep the existing static/browser architecture and four-second search budget. Level 1–5 and analysis stay unchanged.

Update: the user subsequently approved removing the chess handicap. The chess configuration/label below is superseded by [the full-strength plan](../plans/2026-12-09-dragon-full-strength.md): `UCI_LimitStrength=false`, `Skill Level=20`, no `UCI_Elo`, label “Toàn lực”. The original design is retained here for context.

- Chess: reuse the bundled Stockfish 18 lite single-thread WASM in a separate bot Worker. Set UCI_LimitStrength=true and UCI_Elo=2700; consume `bestmove`, which may differ from the first PV when strength is limited.
- Xiangqi: package the GPL Pikafish WASM port with a hash-pinned official NNUE, load it only for level 6, and use one search thread. Provide cross-origin isolation headers in dev/preview and static hosting. Split NNUE below static-host per-file limits. Verify compatibility by executing the real network/engine pair.
- A shared UCI bot transport handles handshake, deadlines, cancellation, engine failure and results. Each game's board validates the final move and creates its own notation.
- Disable the local opening book for level 6. Other levels retain their current engine and book.
- On unavailable/failed engines, use the existing JavaScript bot and explicitly show reduced-strength fallback in the player strip. Never return an obsolete move or trigger fallback after cancellation.
- 2700 is a target, not measured FIDE/xiangqi Elo. Label this in selection/game UI and documentation. Pikafish runs at full strength within the budget; it has no calibrated 2700 setting in this integration.
- Preserve source references, exact hashes, GPL and the NNUE's separate noncommercial-use condition. No deployment is included.

Validation: protocol tests (bestmove vs PV, history, options, timeout, cancellation, illegal move/failure), real Stockfish and Pikafish browser smoke tests, build, existing unit suite and relevant UI/online regressions after headers change. A statistically meaningful rating tournament is separate from functional verification.
