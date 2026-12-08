import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let enabled = true;
vi.mock('../src/lib/storage', () => ({
  load: () => ({ sound: enabled }),
  DEFAULT_SETTINGS: { sound: true },
}));

const sources: ReturnType<typeof makeSource>[] = [];
function makeSource() {
  const source = {
    buffer: null as unknown,
    playbackRate: { value: 1 },
    connect: vi.fn().mockReturnThis(),
    disconnect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: null as (() => void) | null,
  };
  return source;
}

class TestAudioContext {
  state = 'running';
  currentTime = 1;
  destination = {};
  resume = vi.fn(async () => { this.state = 'running'; });
  decodeAudioData = vi.fn(async () => ({ duration: 0.2 }));
  createBufferSource = vi.fn(() => {
    const source = makeSource();
    sources.push(source);
    return source;
  });
  createGain = vi.fn(() => ({
    gain: { value: 1 }, connect: vi.fn().mockReturnThis(), disconnect: vi.fn(),
  }));
}

let context: TestAudioContext;
let fetchAudio: ReturnType<typeof vi.fn>;
const flush = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };

beforeEach(() => {
  vi.resetModules();
  enabled = true;
  sources.length = 0;
  context = new TestAudioContext();
  vi.stubGlobal('AudioContext', vi.fn(() => context));
  vi.stubGlobal('window', new EventTarget());
  fetchAudio = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(16) }));
  vi.stubGlobal('fetch', fetchAudio);
});

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe('recorded chess sounds', () => {
  it('decodes a bundled recording once and reuses it for subsequent moves', async () => {
    const { xiangqiSounds: sounds } = await import('../src/lib/sound');
    sounds.move();
    await flush();
    sounds.move();
    await flush();
    expect(fetchAudio).toHaveBeenCalledTimes(1);
    expect(fetchAudio.mock.calls[0][0]).toMatch(/move.*\.wav/);
    expect(context.decodeAudioData).toHaveBeenCalledTimes(1);
    expect(sources).toHaveLength(2);
    expect(sources[0].buffer).toBe(sources[1].buffer);
    expect(sources[0].start).toHaveBeenCalledOnce();
  });

  it('does not create an audio context or fetch recordings when muted', async () => {
    enabled = false;
    const { sounds } = await import('../src/lib/sound');
    sounds.move();
    sounds.end();
    sounds.error();
    await flush();
    expect(AudioContext).not.toHaveBeenCalled();
    expect(fetchAudio).not.toHaveBeenCalled();
  });

  it('honors muting while a recording is being decoded', async () => {
    let finish!: (buffer: { duration: number }) => void;
    context.decodeAudioData.mockImplementation(() => new Promise(resolve => { finish = resolve; }));
    const { sounds } = await import('../src/lib/sound');
    sounds.move();
    await flush();
    enabled = false;
    finish({ duration: 0.2 });
    await flush();
    expect(sources).toHaveLength(0);
  });

  it('does not replay feedback after a slow download', async () => {
    const time = vi.spyOn(performance, 'now').mockReturnValue(0);
    const { sounds } = await import('../src/lib/sound');
    sounds.move();
    time.mockReturnValue(1000);
    await flush();
    expect(sources).toHaveLength(0);
  });

  it('handles blocked audio without playing or rejecting to the caller', async () => {
    context.state = 'suspended';
    context.resume.mockRejectedValue(new Error('Autoplay blocked'));
    const { sounds } = await import('../src/lib/sound');
    expect(() => sounds.move()).not.toThrow();
    await flush();
    expect(context.resume).toHaveBeenCalled();
    expect(sources).toHaveLength(0);
  });

  it('can retry a failed recording request on a later move', async () => {
    fetchAudio.mockResolvedValueOnce({ ok: false });
    const { sounds } = await import('../src/lib/sound');
    sounds.move();
    await flush();
    expect(sources).toHaveLength(0);
    sounds.move();
    await flush();
    expect(sources).toHaveLength(1);
  });

  it('plays two wooden placements for castling', async () => {
    const { playMoveSound } = await import('../src/lib/sound');
    playMoveSound('O-O');
    await flush();
    expect(sources).toHaveLength(2);
    expect(sources[1].start.mock.calls[0][0]).toBeGreaterThan(sources[0].start.mock.calls[0][0]);
    expect(fetchAudio.mock.calls[0][0]).toMatch(/move.*\.wav/);
  });

  it('uses recorded wood for checkmate and incorrect answers too', async () => {
    const { xiangqiSounds: sounds } = await import('../src/lib/sound');
    sounds.end();
    sounds.error();
    await flush();
    expect(sources).toHaveLength(3);
    expect(fetchAudio.mock.calls.map(call => call[0])).toEqual(expect.arrayContaining([
      expect.stringMatching(/capture.*\.wav/), expect.stringMatching(/slide.*\.wav/),
    ]));
  });

  it('routes captures, checks, and checkmate in order of priority', async () => {
    const { sounds, playMoveSound } = await import('../src/lib/sound');
    const move = vi.spyOn(sounds, 'move').mockImplementation(() => {});
    const capture = vi.spyOn(sounds, 'capture').mockImplementation(() => {});
    const check = vi.spyOn(sounds, 'check').mockImplementation(() => {});
    const end = vi.spyOn(sounds, 'end').mockImplementation(() => {});
    playMoveSound('e4');
    playMoveSound('exd5');
    playMoveSound('Bxf7+');
    playMoveSound('Qxf7#');
    for (const sound of [move, capture, check, end]) expect(sound).toHaveBeenCalledOnce();
  });

  it('preloads without starting audio and decodes after the first gesture', async () => {
    const { initSounds } = await import('../src/lib/sound');
    initSounds();
    initSounds();
    await flush();
    expect(fetchAudio).toHaveBeenCalledTimes(8);
    expect(AudioContext).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('pointerdown'));
    await flush();
    expect(context.decodeAudioData).toHaveBeenCalledTimes(8);
    expect(sources).toHaveLength(0);
  });

  it('stops both current and scheduled contacts when sound is turned off', async () => {
    const { initSounds, sounds } = await import('../src/lib/sound');
    initSounds();
    sounds.end();
    await flush();
    expect(sources).toHaveLength(2);
    enabled = false;
    window.dispatchEvent(new Event('kydao-storage'));
    for (const source of sources) expect(source.stop).toHaveBeenCalledOnce();
    sources[0].onended?.();
    expect(sources[0].disconnect).toHaveBeenCalledOnce();
  });

  it('keeps the existing set for xiangqi and selects deeper recordings for chess', async () => {
    const { sounds, xiangqiSounds, soundsFor } = await import('../src/lib/sound');
    expect(soundsFor('chess')).toBe(sounds);
    expect(soundsFor('xiangqi')).toBe(xiangqiSounds);
    sounds.move();
    xiangqiSounds.move();
    await flush();
    const urls = fetchAudio.mock.calls.map(call => call[0]);
    expect(urls).toEqual(expect.arrayContaining([
      expect.stringMatching(/audio\/chess\/move-\d\.wav/),
      expect.stringMatching(/audio\/move\.wav/),
    ]));
    expect(sources).toHaveLength(2);
  });

  it('varies real chess contacts without repeating the previous recording', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    const { sounds } = await import('../src/lib/sound');
    for (let i = 0; i < 4; i++) { sounds.move(); await flush(); }
    expect(sources).toHaveLength(4);
    for (let i = 1; i < 4; i++) expect(sources[i].buffer).not.toBe(sources[i - 1].buffer);
  });
});
