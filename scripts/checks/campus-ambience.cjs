const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    await p.goto(new URL('/src/campus/campus.json', site).href);
    for (const night of [false, true]) {
      const output = await p.evaluate(async (night) => {
        const { courtyardSounds } = await import('/src/campus/ambience.ts');
        const ctx = new OfflineAudioContext(1, 24000 * 25, 24000);
        let now = 0;
        const clock = new Proxy(ctx, {
          get(target, name) {
            if (name === 'currentTime') return now;
            const v = Reflect.get(target, name, target);
            return typeof v === 'function' ? v.bind(target) : v;
          },
        });
        const calls = courtyardSounds();
        calls.light(night);
        calls.tick(clock);
        now = 1.3;
        calls.tick(clock);
        now = 22;
        calls.tick(clock);
        const audio = await ctx.startRendering();
        const data = audio.getChannelData(0);
        return [...data.slice(24000, 4 * 24000), ...data.slice(21.7 * 24000, 24.7 * 24000)].map((x) =>
          Math.round(32767 * x),
        );
      }, night);
      const peak = (xs) => xs.reduce((p, n) => Math.max(p, Math.abs(n)), 0);
      const peaks = [peak(output.slice(0, 72000)), peak(output.slice(72000))];
      console.log('amplitudes', peaks);
      assert.ok(peaks[0] > 60 && peaks[0] < 290);
      assert.ok(peaks[1] > (night ? 212 : 90) && peaks[1] < 510);
      console.log(night ? 'cricket + owl' : 'birds', peaks);
      const wav = Buffer.alloc(44 + output.length * 2);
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
      wav.writeUInt32LE(output.length * 2, 40);
      output.forEach((n, i) => wav.writeInt16LE(n * 34, 44 + i * 2));
      fs.writeFileSync('previews.local/campus/courtyard-' + (night ? 'night' : 'day') + '.wav', wav);
    }
    await p.close();
    for (const mobile of [false, true]) {
      const page = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1190, height: 800 },
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        window.calls = [];
        const set = AudioParam.prototype.setValueAtTime;
        AudioParam.prototype.setValueAtTime = function (value, at) {
          if (value > 1500) window.calls.push(value);
          return set.call(this, value, at);
        };
      });
      await page.goto(site);
      await page.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click());
      await tap(page.getByText('自己逛', { exact: true }));
      await page.waitForFunction(() => calls.length >= 4, null, { timeout: 7000 });
      const light = async (title) => {
        await tap(page.getByTitle('日夜設定', { exact: true }));
        await tap(page.getByRole('menuitemradio', { name: title }));
        await page.evaluate(() => (window.calls = []));
      };
      await light('夜晚');
      await page.waitForFunction(() => calls.length === 12, null, { timeout: 6000 });
      await tap(page.locator('[data-audio-toggle]'));
      await light('白天');
      await page.waitForTimeout(2100);
      assert.equal(await page.evaluate(() => window.calls.length), 0);
      await tap(page.locator('[data-audio-toggle]'));
      await page.waitForFunction(() => calls.length >= 4 && calls.length <= 5, null, { timeout: 5000 });
      console.log(mobile, 'bird, night chirring, mute, restart passed');
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
