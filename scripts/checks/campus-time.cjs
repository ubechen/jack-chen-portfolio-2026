const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        deviceScaleFactor: mobile ? 2 : 1,
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(26000);
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, t = 280) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-time-' + name + '.jpg',
          quality: 94,
          scale: 'css',
        });
      };
      const waitTime = (hour) =>
        p.waitForFunction(
          (v) =>
            Math.abs(JSON.parse(document.querySelector('.campus canvas').dataset.stats).hour - v) < 0.001,
          hour,
        );
      await title('園區導覽');
      await tap(p.locator('.cp-map-home'));
      await btn('走出拱門');
      await btn('眺望城市');
      await waitTime(12);
      await shot('noon', 620);
      const noon = await stats();
      const before = noon.flight;
      assert.equal(noon.flightScale, 0.62);
      assert.deepEqual(noon.rooftopLights, [0, 0, 0, 0, 0]);
      await p.waitForFunction(
        () => {
          const [x, y] = JSON.parse(document.querySelector('.campus canvas').dataset.stats).flight;
          return x < 2.7 && x > -5 && y > 1;
        },
        {},
        { timeout: 55000 },
      );
      await shot('jet', 80);
      console.log('flight', mobile, before, (await stats()).flight);
      await title('日夜設定');
      const slider = p.getByRole('slider');
      const bounds = await slider.boundingBox();
      if (mobile) await p.touchscreen.tap(bounds.x + bounds.width * 0.29, bounds.y + 16);
      else {
        await p.mouse.move(bounds.x + bounds.width * 0.5, bounds.y + 16);
        await p.mouse.down();
        await p.mouse.move(bounds.x + bounds.width * 0.28, bounds.y + 16, { steps: 7 });
        await p.mouse.up();
      }
      await p.waitForTimeout(420);
      console.log('scrub', await slider.inputValue(), (await stats()).hour);
      assert.ok((await stats()).hour < 8);
      await btn('日出');
      await waitTime(6);
      assert.deepEqual((await stats()).cottage, { windows: 0xfff8e1, porch: false });
      await shot('dawn');
      await btn('夕陽');
      await waitTime(17.5);
      await shot('panel');
      await p.keyboard.press('Escape');
      await shot('sunset', 480);
      assert.ok((await stats()).overlook);
      await title('訪客自拍');
      await p.locator('.cp-selfie').waitFor();
      await shot('portrait');
      await btn('回園區');
      await title('日夜設定');
      await btn('星空');
      await waitTime(21);
      assert.deepEqual((await stats()).cottage, { windows: 0xffd882, porch: true });
      assert.equal((await stats()).night, true);
      await slider.focus();
      await p.keyboard.press('End');
      await waitTime(24);
      assert.deepEqual((await stats()).cottage, { windows: 0x33415c, porch: true });
      await p.keyboard.press('Home');
      await waitTime(0);
      assert.deepEqual((await stats()).cottage, { windows: 0x33415c, porch: true });
      await p.keyboard.press('Escape');
      // Confirm that each roof pulses independently and that the spires
      // remain steady when the visitor requests reduced motion.
      await p.waitForFunction(
        () =>
          JSON.parse(document.querySelector('.campus canvas').dataset.stats).rooftopLights.filter(
            (level) => level > 0.55,
          ).length >= 2,
      );
      await shot('stars', 5);
      const pulses = await p.evaluate(async () => {
        const c = document.querySelector('.campus canvas');
        const samples = [];
        const start = performance.now();
        do {
          await new Promise(requestAnimationFrame);
          samples.push(JSON.parse(c.dataset.stats).rooftopLights);
        } while (performance.now() - start < 2800);
        return samples;
      });
      for (let i = 0; i < 5; i++) {
        assert.ok(pulses.some((levels) => levels[i] > 0.8));
        assert.ok(pulses.some((levels) => levels[i] < 0.04));
      }
      assert.ok(pulses.some((levels) => Math.max(...levels) - Math.min(...levels) > 0.8));
      console.log('roof lights', mobile, 'samples', pulses.length, 'night', pulses[0]);
      await p.emulateMedia({ reducedMotion: 'reduce' });
      await p.waitForTimeout(500);
      assert.deepEqual((await stats()).rooftopLights, [1, 1, 1, 1, 1]);
      await shot('roofs');
      await p.emulateMedia({ reducedMotion: 'no-preference' });
      await title('日夜設定');
      await btn('正午');
      await waitTime(12);
      assert.deepEqual((await stats()).rooftopLights, [0, 0, 0, 0, 0]);
      await p.keyboard.press('Escape');
      await title('日夜設定');
      await tap(p.getByRole('menuitemradio', { name: '跟隨時間' }));
      await p.waitForTimeout(380);
      assert.ok(
        Math.abs(
          (await stats()).hour -
            (await p.evaluate(() => new Date().getHours() + new Date().getMinutes() / 60)),
        ) < 0.02,
      );
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
