import { courtyardSounds } from './ambience';
import type { Pet } from './companions';

// D major, B minor, G, A, E minor, F# minor, D/F#, A sus4.
const chords = [
  [50, 62, 66, 69, 73],
  [47, 62, 66, 69, 71],
  [43, 59, 62, 66, 69],
  [45, 61, 64, 69, 71],
  [52, 62, 64, 67, 71],
  [42, 61, 64, 66, 69],
  [42, 62, 66, 69, 74],
  [45, 62, 64, 67, 69],
];
const progressions = [
  [0, 1, 2, 3, 6, 1, 4, 7],
  [2, 6, 4, 3, 1, 5, 2, 0],
  [4, 3, 6, 1, 2, 6, 7, 3],
  [1, 5, 2, 0, 4, 1, 2, 7],
  [2, 3, 1, 0, 6, 4, 7, 3],
  [0, 6, 2, 1, 4, 7, 3, 0],
];
const patterns = [
  [1, 0, 3, 0, 4, 0, 2, 0],
  [0, 2, 3, 0, 0, 1, 0, 2],
  [4, 0, 0, 3, 2, 0, 0, 0],
  [2, 0, 1, 3, 0, 0, 2, 0],
  [1, 0, 0, 0, 2, 0, 3, 4],
  [3, 0, 2, 0, 0, 0, 1, 0],
];

// A small puppy's bright "yip": a rounded onset, a quick pitch lift,
// then a gentle release. No low growl or sharp noise burst.
function puppyCall(ctx: AudioContext, second: boolean) {
  const duration = second ? 0.19 : 0.226;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
  const out = buffer.getChannelData(0);
  const pitch = second ? 515 : 468;
  let phase = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / out.length;
    const mouth = Math.sin(Math.PI * Math.pow(t, 0.68));
    const hz = pitch * (0.69 + 0.56 * mouth - t * 0.18 + 0.018 * Math.sin(18 * t));
    phase += (2 * Math.PI * hz) / ctx.sampleRate;
    const breath = 0.06 * (Math.random() * 2 - 1);
    const vowel = 0.64 * Math.sin(phase) + mouth * (0.32 * Math.sin(2 * phase) + 0.14 * Math.sin(3 * phase));
    out[i] = (vowel + breath) * Math.min(1, t * 9) * Math.pow(1 - t, 1.4);
  }
  return buffer;
}

export type SoundState = 'waiting' | 'playing' | 'muted' | 'unavailable';

export function soundtrack(notify?: (state: SoundState) => void, initialChristmas = false) {
  let ctx: AudioContext,
    timer: number | undefined,
    beat = 0,
    festive = initialChristmas,
    enabled = true,
    disposed = false;
  try {
    enabled = localStorage.getItem('campus-sound') !== 'off';
  } catch {
    /* Session only. */
  }
  // skymary, “cat meow short” (CC0). Decode once, never play a late fetch
  // after the animal has already walked out of view.
  let meow: AudioBuffer | undefined;
  let loading: Promise<void> | undefined;
  function loadMeow(context: AudioContext) {
    return fetch(import.meta.env.BASE_URL + 'campus/meow.wav')
      .then((response) => {
        if (!response.ok) throw new Error('meow');
        return response.arrayBuffer();
      })
      .then((data) => context.decodeAudioData(data))
      .then((clip) => {
        if (!disposed) meow = clip;
      })
      .catch(() => {
        loading = undefined;
      });
  }
  const courtyard = courtyardSounds();
  const voices = new Map<AudioScheduledSourceNode, Pet>();
  function startVoice(kind: Pet, source: AudioScheduledSourceNode, start: number, duration: number) {
    voices.set(source, kind);
    source.onended = () => voices.delete(source);
    source.start(start);
    source.stop(start + duration);
  }
  function hushPets(keep?: (kind: Pet) => boolean) {
    if (!voices.size) return;
    for (const [voice, kind] of voices) {
      if (keep?.(kind)) continue;
      voice.stop(ctx.currentTime);
      voices.delete(voice);
    }
  }

  // Music gets its own output. Switching tracks must also silence notes
  // already scheduled on the Web Audio clock, without cutting off effects.
  let musicBus: GainNode | undefined;
  let startAt = 0;
  function stopMusic(fade = false) {
    clearInterval(timer);
    timer = undefined;
    if (!musicBus) return;
    const now = ctx.currentTime;
    if (fade && ctx.state === 'running' && now >= startAt) {
      startAt = now + 0.05;
      musicBus.gain.setValueAtTime(1, now);
      musicBus.gain.linearRampToValueAtTime(0, startAt);
    } else {
      // A second click during the fade cancels the pending track entirely.
      musicBus.disconnect();
    }
    musicBus = undefined;
  }
  function play(freq: number, time: number, level = 0.035, offset = 0, bus?: GainNode) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const osc = ctx.createOscillator(),
      vol = ctx.createGain(),
      t = bus ? Math.max(ctx.currentTime, startAt) : ctx.currentTime + offset;
    osc.frequency.value = freq;
    osc.type = 'sine';
    vol.gain.setValueAtTime(0, t);
    vol.gain.linearRampToValueAtTime(level, t + 0.012);
    vol.gain.exponentialRampToValueAtTime(0.0001, t + time);
    osc.connect(vol).connect(bus ?? ctx.destination);
    osc.start(t);
    osc.stop(t + time + 0.01);
  }
  // A two-phrase bell arrangement of Jingle Bells, one eighth note per tick.
  const refrain = [
    76, 76, 76, 0, 76, 76, 76, 0, 76, 79, 72, 74, 76, 0, 0, 0, 77, 77, 77, 77, 77, 76, 76, 76, 76, 74, 74, 76,
    74, 0, 79, 0, 76, 76, 76, 0, 76, 76, 76, 0, 76, 79, 72, 74, 76, 0, 0, 0, 77, 77, 77, 77, 77, 76, 76, 76,
    79, 79, 77, 74, 72, 0, 0, 0,
  ];
  function nextBeat() {
    if (!enabled || document.hidden || ctx?.state !== 'running') return;
    courtyard.tick(ctx);
    const tone = (midi: number, length: number, volume: number, overtone = 1) =>
      play(440 * 2 ** ((midi - 69) / 12) * overtone, length, volume, 0, musicBus);
    if (festive) {
      const tick = beat++ % refrain.length;
      const note = refrain[tick];
      if (note) {
        tone(note, 0.72, 0.027);
        tone(note, 0.28, 0.007, 2);
      }
      if (tick % 2 === 0) {
        const bass = [48, 48, 48, 48, 53, 48, 55, 55, 48, 48, 48, 48, 53, 48, 55, 48][tick >> 2];
        tone(bass + (tick % 4 ? 7 : 0), 0.93, 0.022);
      }
      return;
    }
    // Six eight-bar phrases. A small pickup or a rest changes the rhythm
    // on each return to the tonic. Keep only the current beat scheduled.
    const tick = beat++ % (48 * 8);
    const bar = Math.floor(tick / 8),
      slot = tick % 8;
    const phrase = Math.floor(bar / 8);
    const chord = chords[progressions[phrase][bar % 8]];
    const line = patterns[(phrase + (bar % 3)) % patterns.length];
    if (slot === 0) {
      tone(chord[0], 2.7, 0.019);
      tone(chord[2] - 12, 2.1, 0.009);
    }
    if (slot === 4 && (bar + phrase) % 3 === 1) tone(chord[1] - 12, 1.35, 0.012);
    if (bar % 8 === 7 && slot >= 4) return;
    const note = line[slot];
    if (note) tone(chord[note], line[slot + 1] ? 0.92 : 1.69, slot % 2 ? 0.011 : 0.017);
  }

  // Wait for the browser to start the audio clock. A blocked resume() can
  // stay pending until a gesture, and must not consume the opening bars.
  let gameActive = false;
  function update() {
    if (disposed) return;
    if (!gameActive && enabled && !document.hidden && ctx?.state === 'running') {
      if (timer === undefined) {
        musicBus = ctx.createGain();
        musicBus.connect(ctx.destination);
        nextBeat();
        timer = window.setInterval(nextBeat, festive ? 255 : 340);
      }
      notify?.('playing');
      return;
    }
    stopMusic();
    courtyard.silence();
    if (gameActive || !enabled || document.hidden) {
      hushPets();
      if (ctx?.state === 'running') void ctx.suspend().catch(() => {});
    }
    notify?.(!enabled ? 'muted' : window.AudioContext ? 'waiting' : 'unavailable');
  }

  function sync() {
    if (disposed) return;
    if (!gameActive && enabled && !document.hidden && window.AudioContext) {
      try {
        if (!ctx || ctx.state === 'closed') {
          ctx = new AudioContext();
          ctx.onstatechange = update;
        }
        loading ??= loadMeow(ctx);
        if (ctx.state !== 'running') void ctx.resume().then(update, update);
      } catch {
        // A browser can reject creation until the next direct input.
      }
    }
    update();
  }

  function unlock(event: Event) {
    if (
      !enabled ||
      ctx?.state === 'running' ||
      (event.target instanceof Element && event.target.closest('[data-audio-toggle]'))
    )
      return;
    sync();
  }
  const gestures = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'];
  gestures.forEach((name) => window.addEventListener(name, unlock, true));
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  sync();
  return {
    ready: () => loading,
    game(active: boolean) {
      gameActive = active;
      sync();
    },
    christmas(value: boolean) {
      if (value === festive) return;
      festive = value;
      beat = 0;
      stopMusic(true);
      update();
    },
    hushPets,
    light: courtyard.light,
    chirp() {
      if (enabled && !document.hidden && ctx?.state === 'running') courtyard.tick(ctx, true);
    },
    on(b: boolean) {
      enabled = b;
      if (!enabled) hushPets();
      try {
        localStorage.setItem('campus-sound', b ? 'on' : 'off');
      } catch {
        /* Session only. */
      }
      sync();
    },
    step() {
      play(107, 0.113, 0.045);
    },
    shutter() {
      if (!enabled || document.hidden || ctx?.state !== 'running') return;
      // Two short mechanical transients, a bright opening and a lower spring return.
      const t = ctx.currentTime;
      for (const [delay, length, cutoff, gain] of [
        [0, 0.035, 4700, 0.14],
        [0.076, 0.068, 2700, 0.125],
        [0.11, 0.033, 6100, 0.048],
      ]) {
        const noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
        const samples = noise.getChannelData(0);
        for (let i = 0; i < samples.length; i++)
          samples[i] = (Math.random() * 2 - 1) * Math.exp((-5 * i) / samples.length) * gain;
        const src = ctx.createBufferSource(),
          filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = cutoff;
        filter.Q.value = 0.68;
        src.buffer = noise;
        src.connect(filter).connect(ctx.destination);
        src.start(t + delay);
      }
      play(1310, 0.031, 0.035);
      play(635, 0.068, 0.042, 0.078);
    },
    greet(kind: Pet, goodbye = false) {
      if (!enabled || document.hidden || ctx?.state !== 'running') return;
      const now = ctx.currentTime;
      if (kind === 'cat') {
        if (!meow) return;
        const gap = meow.duration + 0.115;
        for (const offset of goodbye ? [0] : [0, gap]) {
          const source = ctx.createBufferSource();
          const level = ctx.createGain();
          source.buffer = meow;
          const rate = offset ? 1.01 : 1.085;
          source.playbackRate.value = rate;
          level.gain.value = goodbye ? 0.035 : offset ? 0.034 : 0.05;
          source.connect(level).connect(ctx.destination);
          startVoice(kind, source, now + offset, meow.duration / rate);
        }
        return;
      }
      // Two barks when greeting, one softer call when waving goodbye.
      for (const offset of goodbye ? [0] : [0, 0.31]) {
        const source = ctx.createBufferSource();
        const level = ctx.createGain();
        source.buffer = puppyCall(ctx, offset > 0);
        level.gain.value = goodbye ? 0.048 : offset ? 0.056 : 0.071;
        source.connect(level).connect(ctx.destination);
        startVoice(kind, source, now + offset, source.buffer.duration);
      }
    },
    stamp() {
      play(495, 0.25);
      play(740, 0.46, 0.035, 0.104);
    },
    brew() {
      for (let i = 0; i < 14; i++) play(235 + Math.random() * 235, 0.18, 0.028, i * 0.105);
      play(659, 0.62, 0.04, 1.6);
    },
    dispose() {
      disposed = true;
      courtyard.silence();
      hushPets();
      window.removeEventListener('pageshow', sync);
      if (ctx) ctx.onstatechange = null;
      gestures.forEach((name) => window.removeEventListener(name, unlock, true));
      document.removeEventListener('visibilitychange', sync);
      stopMusic();
      void ctx?.close();
    },
  };
}
