// Bản ghi âm quân cờ thật trên bàn gỗ; nguồn và giấy phép ở assets/audio/README.md.
import { load, DEFAULT_SETTINGS, Settings } from './storage';
import moveUrl from '../assets/audio/move.wav';
import captureUrl from '../assets/audio/capture.wav';
import slideUrl from '../assets/audio/slide.wav';
import chessMove1 from '../assets/audio/chess/move-1.wav';
import chessMove2 from '../assets/audio/chess/move-2.wav';
import chessMove3 from '../assets/audio/chess/move-3.wav';
import chessCapture1 from '../assets/audio/chess/capture-1.wav';
import chessCapture2 from '../assets/audio/chess/capture-2.wav';

const files = { move: moveUrl, capture: captureUrl, slide: slideUrl, chessMove1, chessMove2, chessMove3, chessCapture1, chessCapture2 };
type Sample = keyof typeof files;
type Contact = { sample: Sample; gain: number; delay?: number };
const bytes = new Map<Sample, Promise<ArrayBuffer>>();
const buffers = new WeakMap<AudioContext, Map<Sample, Promise<AudioBuffer>>>();
const active = new Set<AudioBufferSourceNode>();
let ctx: AudioContext | null = null;
let initialized = false;
let generation = 0;

const enabled = () => load<Settings>('settings', DEFAULT_SETTINGS).sound;

function recording(sample: Sample): Promise<ArrayBuffer> {
  let pending = bytes.get(sample);
  if (!pending) {
    pending = fetch(files[sample]).then(response => {
      if (!response.ok) throw new Error('Không tải được âm thanh');
      return response.arrayBuffer();
    }).catch(error => {
      bytes.delete(sample); // lần tương tác sau có thể thử lại
      throw error;
    });
    bytes.set(sample, pending);
  }
  return pending;
}

function buffer(ac: AudioContext, sample: Sample): Promise<AudioBuffer> {
  let cache = buffers.get(ac);
  if (!cache) buffers.set(ac, cache = new Map());
  let pending = cache.get(sample);
  if (!pending) {
    // decodeAudioData nhận quyền sở hữu dữ liệu, giữ bản gốc để tái tạo context.
    pending = recording(sample).then(data => ac.decodeAudioData(data.slice(0))).catch(error => {
      cache.delete(sample);
      bytes.delete(sample);
      throw error;
    });
    cache.set(sample, pending);
  }
  return pending;
}

function audio(): AudioContext {
  if (!ctx || ctx.state === 'closed') ctx = new AudioContext();
  return ctx;
}

async function warmAudio() {
  if (!enabled()) return;
  try {
    const ac = audio();
    // Gọi resume ngay trong thao tác người dùng, trước khi chờ tải mẫu.
    await Promise.all([
      ac.state === 'running' ? undefined : ac.resume(),
      ...Object.keys(files).map(sample => buffer(ac, sample as Sample)),
    ]);
  } catch { /* âm thanh không được phép/không hỗ trợ: ván cờ vẫn hoạt động */ }
}

/** Tải sẵn dữ liệu; mở khóa âm thanh ở lần chạm/bấm phím đầu tiên. */
export function initSounds() {
  if (initialized) return;
  initialized = true;
  if (enabled()) for (const sample of Object.keys(files) as Sample[]) {
    void recording(sample).catch(() => {});
  }
  window.addEventListener('pointerdown', warmAudio, { capture: true, passive: true });
  window.addEventListener('keydown', warmAudio, { capture: true });
  window.addEventListener('kydao-storage', () => {
    if (enabled()) return;
    generation++;
    for (const source of active) source.stop();
    active.clear();
  });
}

async function play(contacts: Contact[]) {
  if (!enabled()) return;
  const requested = performance.now();
  const version = generation;
  try {
    const ac = audio();
    const [_, decoded] = await Promise.all([
      ac.state === 'running' ? undefined : ac.resume(),
      Promise.all(contacts.map(contact => buffer(ac, contact.sample))),
    ]);
    // Không phát muộn hàng loạt sau khi mạng chậm, mở khóa audio hoặc bật tiếng lại.
    if (!enabled() || version !== generation || ac.state !== 'running' || performance.now() - requested > 300) return;
    const start = ac.currentTime;
    contacts.forEach((contact, index) => {
      const source = ac.createBufferSource();
      source.buffer = decoded[index];
      source.playbackRate.value = 0.98 + Math.random() * 0.04;
      const gain = ac.createGain();
      gain.gain.value = contact.gain * (0.96 + Math.random() * 0.08);
      source.connect(gain).connect(ac.destination);
      source.onended = () => {
        active.delete(source);
        source.disconnect();
        gain.disconnect();
      };
      active.add(source);
      source.start(start + (contact.delay ?? 0));
    });
  } catch { /* tải/giải mã/phát âm thanh thất bại không làm gián đoạn ván cờ */ }
}

function samplePicker(samples: readonly Sample[]) {
  let last = -1;
  return (): Sample => {
    if (samples.length === 1) return samples[0];
    // Chọn một cú gõ thật khác lần trước, thay vì chỉ đổi cao độ một mẫu.
    let next = Math.floor(Math.random() * (samples.length - (last < 0 ? 0 : 1)));
    if (last >= 0 && next >= last) next++;
    last = next;
    return samples[next];
  };
}

function createSounds(moves: readonly Sample[], captures: readonly Sample[], error: Sample) {
  const move = samplePicker(moves);
  const capture = samplePicker(captures);
  return {
    move: () => { void play([{ sample: move(), gain: 0.85 }]); },
    capture: () => { void play([{ sample: capture(), gain: 0.9 }]); },
    check: () => { void play([{ sample: capture(), gain: 1 }]); },
    castle: () => { void play([
      { sample: move(), gain: 0.85 },
      { sample: move(), gain: 0.75, delay: 0.11 },
    ]); },
    end: () => { void play([
      { sample: capture(), gain: 0.85 },
      { sample: move(), gain: 0.65, delay: 0.18 },
    ]); },
    error: () => { void play([{ sample: error, gain: 0.5 }]); },
  };
}

// Cờ vua: gỗ trầm, đục và chắc. Cờ tướng giữ bộ tiếp xúc sáng, gọn đã chọn.
export const sounds = createSounds(['chessMove1', 'chessMove2', 'chessMove3'], ['chessCapture1', 'chessCapture2'], 'chessMove1');
export const xiangqiSounds = createSounds(['move'], ['capture'], 'slide');

export const soundsFor = (variant: 'chess' | 'xiangqi') => variant === 'xiangqi' ? xiangqiSounds : sounds;

export function playMoveSound(san: string) {
  if (san.includes('#')) sounds.end();
  else if (san.includes('+')) sounds.check();
  else if (san.includes('x')) sounds.capture();
  else if (san.startsWith('O-O')) sounds.castle();
  else sounds.move();
}
