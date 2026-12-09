// Verify local assets without fetching an unpinned upstream network.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root = new URL('../public/pikafish/', import.meta.url);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
for (const [file, expected] of [
  ['pikafish.js', '17bc398028450c4c56df27812324cca8e5af9e2c86662f4a0d7f5b328270df3a'],
  ['pikafish.wasm', 'b437f89ca16a1ff9181878813d1991f60b22067dca6b3feb79a26033224a83b1'],
]) assert.equal(digest(await readFile(new URL(file, root))), expected, file);
const manifest = JSON.parse(await readFile(new URL('network.json', root), 'utf8'));
const chunks = [];
for (const part of manifest.parts) {
  const bytes = await readFile(new URL(part.file, root));
  assert.equal(bytes.length, part.size, part.file);
  assert.equal(digest(bytes), part.sha256, part.file);
  assert.ok(bytes.length <= 16 * 1024 * 1024, 'static hosting file size');
  chunks.push(bytes);
}
const network = Buffer.concat(chunks);
assert.equal(network.length, 50_706_378);
assert.equal(manifest.sha256, '7d13d73569a9b571ba0eb20cf1596247bc2a42738967e61afef6482b231e900e');
assert.equal(digest(network), manifest.sha256);
console.log('Pikafish JS, WASM and all NNUE chunks match the pinned release.');
