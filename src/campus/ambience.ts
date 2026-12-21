// Quiet, intermittent field calls. Share the music clock, but keep these
// voices separate from the cat and dog whose calls depend on visibility.
export function courtyardSounds() {
  let night: boolean | undefined;
  let next = 0,
    phrase = 0;
  const active = new Set<OscillatorNode>();
  function silence() {
    for (const voice of active) voice.stop();
    active.clear();
    next = 0;
  }
  function light(dark: boolean) {
    if (night === dark) return;
    silence();
    night = dark;
    phrase = 0;
  }
  function tick(ctx: AudioContext, reply = false) {
    if (night === undefined) return;
    const now = ctx.currentTime;
    if (!next) next = now + 1.15;
    if (reply ? night : now < next) return;
    const t = now + 0.03;
    const output = ctx.createStereoPanner();
    output.pan.value = Math.random() * 0.94 - 0.47;
    output.connect(ctx.destination);

    // Each contour is a continuous pitch slide, in evenly spaced steps.
    function call(offset: number, duration: number, level: number, hz: number[], attack = 0.13) {
      const voice = ctx.createOscillator(),
        gain = ctx.createGain();
      const start = t + offset,
        end = start + duration;
      voice.frequency.setValueAtTime(hz[0], start);
      for (let i = 1; i < hz.length; i++)
        voice.frequency.linearRampToValueAtTime(hz[i], start + (duration * i) / (hz.length - 1));
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(level, start + duration * attack);
      gain.gain.linearRampToValueAtTime(level * 0.72, start + duration * 0.58);
      gain.gain.exponentialRampToValueAtTime(0.00001, end);
      voice.connect(gain).connect(output);
      active.add(voice);
      voice.onended = () => active.delete(voice);
      voice.start(start);
      voice.stop(end + 0.005);
    }

    if (reply) {
      call(0, 0.19, 0.009, [2080, 2750, 3170, 2750]);
      call(0.24, 0.31, 0.008, [2630, 3400, 3150, 2530, 2050]);
      next = now + 9;
      return;
    }
    if (!night) {
      const pitch = 0.92 + Math.random() * 0.15;
      const notes =
        phrase % 2 === 0
          ? [
              [0, 0.18, 2040, 3020, 3650, 2780],
              [0.198, 0.116, 2880, 3380, 2520],
              [0.4, 0.265, 2130, 2370, 3080, 2910, 3130, 2450, 1780],
              [0.79, 0.146, 2890, 3770, 2770, 2360],
            ]
          : [
              [0, 0.24, 2460, 2880, 3190, 3280, 2650, 2060],
              [0.35, 0.218, 2340, 2860, 3220, 3100, 2420],
              [0.765, 0.105, 2970, 3890, 3180],
              [0.9, 0.097, 2800, 3720, 2930],
              [1.037, 0.216, 2790, 3120, 2840, 2190, 2060],
            ];
      for (const [at, len, ...curve] of notes)
        call(
          at,
          len,
          0.0056 * (1 - at * 0.38),
          curve.map((f) => f * pitch),
        );
      next = now + 10 + Math.random() * 10;
    } else if (phrase % 4 === 1) {
      // The second hoot carries a little further than the first.
      const root = 363 + Math.random() * 39;
      for (const [at, len] of [
        [0, 0.43],
        [0.67, 0.87],
      ]) {
        const contour = [0.82, 1, 1.035, 1, 0.989, 1.009, 0.994, 0.965, 0.862].map((k) => root * k);
        call(at, len, 0.011, contour, 0.22);
        call(
          at,
          len,
          0.0023,
          contour.map((f) => f * 2),
          0.24,
        );
      }
      next = now + 7 + Math.random() * 6;
    } else {
      const base = 3710 + Math.random() * 490;
      for (let i = 0; i < 3; i++) {
        const at = i * 0.55 + Math.random() * 0.045;
        for (let j = 0; j < 4; j++) {
          const f = base + j * 18;
          call(
            at + j * 0.052,
            0.049,
            0.0037 * Math.sin(((j + 1) * Math.PI) / 5),
            [f * 0.97, f, f * 1.012],
            0.23,
          );
        }
      }
      next = now + 5.6 + Math.random() * 5;
    }
    phrase++;
  }
  return { light, tick, silence };
}
