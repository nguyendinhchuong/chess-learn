/* GPL-3.0-or-later. Adapter for brianhliou/pikafish-wasm v0.1.0.
 * Fetch assets only after the first UCI command; see README.md for provenance. */
let initializing;
let command;
const base = new URL('.', self.location.href);
const hex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');

async function loadNetwork() {
  const response = await fetch(new URL('network.json', base));
  if (!response.ok) throw new Error('Không tải được thông tin NNUE');
  const manifest = await response.json();
  const bytes = new Uint8Array(manifest.size);
  let offset = 0;
  // Sequential chunks bound peak memory on phones. HTTP cache persists across Workers.
  for (const part of manifest.parts) {
    const response = await fetch(new URL(part.file, base));
    if (!response.ok) throw new Error('Không tải được dữ liệu NNUE');
    const chunk = new Uint8Array(await response.arrayBuffer());
    if (chunk.length !== part.size || hex(await crypto.subtle.digest('SHA-256', chunk)) !== part.sha256) {
      throw new Error('Dữ liệu NNUE bị hỏng');
    }
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  if (offset !== manifest.size || hex(await crypto.subtle.digest('SHA-256', bytes)) !== manifest.sha256) {
    throw new Error('Mạng NNUE không đúng phiên bản');
  }
  return bytes;
}

async function initialize() {
  if (!self.crossOriginIsolated) throw new Error('Pikafish cần bật COOP/COEP');
  importScripts(new URL('pikafish.js', base).href);
  const [module, net] = await Promise.all([
    self.Pikafish({
      locateFile: file => new URL(file, base).href,
      mainScriptUrlOrBlob: new URL('pikafish.js', base).href,
      print: line => self.postMessage(String(line)),
      printErr: line => { if (/error|failed|abort/i.test(String(line))) self.postMessage('engine-error ' + line); },
      onAbort: reason => self.postMessage('engine-error ' + reason),
    }),
    loadNetwork(),
  ]);
  module.FS.writeFile('/pikafish.nnue', net);
  module.cwrap('pikafish_initialize', null, [])();
  command = module.cwrap('pikafish_command', null, ['string']);
}

self.onmessage = async ({ data }) => {
  if (typeof data !== 'string') return;
  try {
    initializing ??= initialize();
    await initializing;
    command(data);
  } catch (error) { self.postMessage('engine-error ' + (error.message || String(error))); }
};
