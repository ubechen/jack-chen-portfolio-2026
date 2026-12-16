// Trace scheduled Web Audio times in a disposable page. This runs the preview's
// audio module alone so there are no scene load delays between rapid switches.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    const base = new URL(process.env.SITE || 'http://127.0.0.1:8096').origin;
    await p.route('**/music-check', (r) =>
      r.fulfill({ contentType: 'text/html', body: '<button>start</button>' }),
    );
    await p.goto(base + '/music-check');
    await p.locator('button').click();
    const result = await p.evaluate(async () => {
      const { soundtrack } = await import('/src/campus/audio.ts');
      const delay = (n) => new Promise((resolve) => setTimeout(resolve, n));
      const outputs = new Map(),
        seen = new Map();
      const first = AudioNode.prototype.connect,
        drop = AudioNode.prototype.disconnect,
        ramp = AudioParam.prototype.linearRampToValueAtTime;
      AudioNode.prototype.connect = function (dst, ...rest) {
        outputs.set(this, dst);
        return first.call(this, dst, ...rest);
      };
      AudioNode.prototype.disconnect = function (...rest) {
        if (seen.has(this)) seen.get(this).cancelled = true;
        return drop.apply(this, rest);
      };
      AudioParam.prototype.linearRampToValueAtTime = function (value, end) {
        if (value === 0) {
          for (const [node, track] of seen) if (this === node.gain) track.end = end;
        }
        return ramp.call(this, value, end);
      };
      const launch = OscillatorNode.prototype.start;
      OscillatorNode.prototype.start = function (t) {
        const bus = outputs.get(outputs.get(this));
        if (bus instanceof GainNode && !seen.has(bus))
          seen.set(bus, { start: t, note: this.frequency.value });
        return launch.call(this, t);
      };
      localStorage.setItem('campus-sound', 'on');
      const sound = soundtrack(undefined, true);
      for (let i = 0; i < 50 && !seen.size; i++) await delay(40);
      await delay(190);
      sound.christmas(false);
      await delay(185);
      sound.christmas(true);
      sound.christmas(false);
      sound.christmas(true);
      await delay(160);
      sound.christmas(false);
      await delay(182);
      sound.dispose();
      return Array.from(seen.values());
    });
    console.log(result);
    assert(result.length >= 6);
    assert(Math.abs(result[0].note - 659.26) < 0.1);
    const tracks = result.filter((s, i) => !s.cancelled || i === result.length - 1);
    for (let i = 1; i < tracks.length; i++) assert(tracks[i - 1].end <= tracks[i].start, 'overlapping music');
    console.log('No tracks overlap, including rapid toggles');
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
