const { chromium } = require('playwright');
const fs = require('node:fs'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await b.newPage();
    await page.goto('http://127.0.0.1:8096/src/campus/campus.json');
    const result = await page.evaluate(async () => {
      const { soundtrack } = await import('/src/campus/audio.ts');
      const context = new OfflineAudioContext(1, 24000 * 3, 24000);
      let at = 0;
      window.AudioContext = function () {
        return new Proxy(context, {
          set(obj, key, value) {
            return Reflect.set(obj, key, value, obj);
          },
          get(obj, key) {
            if (key === 'currentTime') return at;
            if (key === 'state') return 'running';
            if (['resume', 'suspend', 'close'].includes(key)) return async () => {};
            const v = Reflect.get(obj, key, obj);
            return typeof v === 'function' ? v.bind(obj) : v;
          },
        });
      };
      // Isolate the sound effects from the automatic background music.
      const create = context.createOscillator.bind(context);
      context.createOscillator = () => {
        const osc = create();
        const start = osc.start.bind(osc);
        osc.start = (...args) => {
          if (osc.type === 'sine' && osc.frequency.value < 600) osc.disconnect();
          return start(...args);
        };
        return osc;
      };
      const sound = soundtrack();
      sound.on(true);
      await sound.ready();
      sound.greet('cat');
      at = 1.95;
      sound.greet('dog');
      at = 2.57;
      sound.shutter();
      sound.on(false);
      at = 2.93;
      sound.shutter();
      sound.greet('cat');
      sound.dispose();
      const output = await context.startRendering(),
        data = output.getChannelData(0);
      return Array.from(data, (x) => Math.round(x * 32767));
    });
    const peak = (a, z) => Math.max(...result.slice(a * 24000, z * 24000).map(Math.abs));
    const peaks = [
      [0, 0.5],
      [0.97, 1.85],
      [1.95, 2.2],
      [2.26, 2.54],
      [2.57, 2.63],
      [2.647, 2.72],
      [2.93, 3],
    ].map((t) => peak(...t));
    console.log('Two meows, two barks, two shutter impulses, mute', peaks);
    assert.ok(peaks.slice(0, 6).every((x) => x > 200 && x < 7000));
    assert.equal(peaks[6], 0);
    const quiet = await page.evaluate(async () => {
      // Simulate losing sight of a calling pet between its two notes.
      const { soundtrack } = await import('/src/campus/audio.ts');
      const contexts = [];
      const stop = AudioScheduledSourceNode.prototype.stop;
      AudioScheduledSourceNode.prototype.stop = function (when) {
        if (this.buffer?.duration > 0.18) contexts.push(when);
        return stop.call(this, when);
      };
      const sound = soundtrack();
      sound.on(true);
      await sound.ready();
      sound.greet('cat');
      sound.greet('dog');
      const scheduled = contexts.length;
      sound.hushPets((kind) => kind === 'cat');
      const dogStopped = contexts.length - scheduled;
      sound.hushPets();
      sound.dispose();
      return [scheduled, dogStopped, contexts.length - scheduled - dogStopped];
    });
    assert.deepEqual(quiet, [4, 2, 2]);
    console.log('Both scheduled calls cancelled independently', quiet);
    if (process.env.SOUND_SAMPLE) {
      function writeSample(path, data) {
        const wav = Buffer.alloc(44 + data.length * 2);
        wav.write('RIFF');
        wav.writeUInt32LE(wav.length - 8, 4);
        wav.write('WAVEfmt ', 8);
        wav.writeUInt32LE(16, 16);
        wav.writeUInt16LE(1, 20);
        wav.writeUInt16LE(1, 22);
        wav.writeUInt32LE(24000, 24);
        wav.writeUInt32LE(48000, 28);
        wav.writeUInt16LE(2, 32);
        wav.writeUInt16LE(16, 34);
        wav.write('data', 36);
        wav.writeUInt32LE(data.length * 2, 40);
        data.forEach((v, i) => wav.writeInt16LE(v, 44 + 2 * i));
        fs.writeFileSync(path, wav);
      }
      writeSample(process.env.SOUND_SAMPLE, result);
      if (process.env.PUPPY_SAMPLE)
        writeSample(process.env.PUPPY_SAMPLE, result.slice(1.88 * 24000, 2.56 * 24000));
    }
  } finally {
    await b.close();
  }
})();
