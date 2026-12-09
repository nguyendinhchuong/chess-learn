# Pikafish browser assets

Loaded only by the level-6 xiangqi bot. Search: one thread, 32 MiB hash, 4 seconds/move. The 2700 Elo label is a target, not a measured rating or a Pikafish UCI strength setting.

## Exact sources

- Browser port: https://github.com/brianhliou/pikafish-wasm/releases/tag/v0.1.0
- Upstream engine: https://github.com/official-pikafish/Pikafish/tree/6a59ee2f7b105bff64d9efc2692591107787e2b1
- Build toolchain: Emscripten 3.1.74. `source.patch` and `build.sh` here are unmodified copies from the browser port's v0.1.0 tag. See its README for the rebuild procedure.
- `pikafish.js`: SHA-256 `17bc398028450c4c56df27812324cca8e5af9e2c86662f4a0d7f5b328270df3a`.
- `pikafish.wasm`: SHA-256 `b437f89ca16a1ff9181878813d1991f60b22067dca6b3feb79a26033224a83b1`.
- NNUE: `pikafish.nnue` extracted from https://github.com/official-pikafish/Pikafish/releases/download/Pikafish-2026-09-06/Pikafish.2026-09-06.7z
- Original NNUE size: 50,706,378 bytes; SHA-256 `7d13d73569a9b571ba0eb20cf1596247bc2a42738967e61afef6482b231e900e`, matching the browser port's published checksum.

Do not replace the NNUE with the rolling `master-net` download: newer networks may be incompatible. Reassemble the four `.part*` files in manifest order to recover the original byte-for-byte network. Each part is at most 16 MiB to support static hosts with per-file upload limits. `worker.js` is this project's adapter; it verifies every chunk and the combined network before initialization. `network.json` records their hashes. The network is cached through normal HTTP caching; it is never downloaded at site startup.

## Licenses

The engine and browser port are GPL-3.0-or-later; see `LICENSE`, `AUTHORS` and the exact source/patch/build links above. The adapter is also GPL-3.0-or-later.

The NNUE weights have **separate terms**, reproduced in `NNUE-License.md`: no commercial use without the Pikafish team's permission. The app's GPL license does not grant commercial rights to the weights. Obtain permission before commercial deployment, or replace this network/engine integration with appropriately licensed assets.

## Hosting

Pthreads require HTTPS (localhost is allowed), WebAssembly SIMD, SharedArrayBuffer and cross-origin isolation. Serve the document and Worker scripts with:

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Vite dev/preview and `public/_headers` (Cloudflare Pages/Netlify) include these. Other hosts need equivalent configuration; plain GitHub Pages does not honor `_headers`. Unsupported browsers or missing headers use the visibly marked JavaScript fallback. The compiled module reserves 256 MiB initially and permits growth to 1 GiB; its preallocated helper pool contains 8 Workers even though only one search thread is used. This can be unsuitable for low-memory devices.

To verify all shipped binary hashes: `node scripts/verify-pikafish.mjs` from the project root. To obtain the original network again, download the fixed release above, extract `pikafish.nnue`, check the full SHA-256, and split at the byte sizes recorded in `network.json`.
