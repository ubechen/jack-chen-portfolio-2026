const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: 2,
        hasTouch: mobile,
        isMobile: mobile,
      });
      p.setDefaultTimeout(60000);
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const canvas = p.locator('.campus canvas');
      const stats = () => canvas.evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = (name) =>
        p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 92,
        });
      const click = (el) => (mobile ? el.tap() : el.click());
      const wait = (ms) => p.waitForTimeout(ms);
      const btn = (name) => click(p.getByRole('button', { name, exact: true }));
      const map = () => click(p.getByTitle('園區導覽', { exact: true }));
      await map();
      await click(p.locator('.cp-map-home'));
      await btn('走出拱門');
      await p.waitForFunction(
        () =>
          JSON.parse(document.querySelector('canvas').dataset.stats).goodbye?.every(
            (a) => a.stage === 'wag' || a.stage === 'wait',
          ),
        null,
        { timeout: 15000 },
      );
      await wait(410);
      await shot('farewell');
      const running = await stats();
      console.log('at gate', mobile, running.j, running.v, running.goodbye);
      assert.deepEqual(
        running.goodbye.map((a) => a.id),
        ['cat', 'dog'],
      );
      assert.ok(running.goodbye.every((a) => a.visible && a.pos[0] * running.j[0] < 0));
      assert.equal(await p.locator('.cp-pet').count(), 0);
      await p.waitForFunction(
        () =>
          JSON.parse(document.querySelector('canvas').dataset.stats).goodbye?.every(
            (a) => a.stage === 'wait' && a.sounded,
          ),
        null,
        { timeout: 12000 },
      );
      const waiting = await stats();
      await wait(920);
      assert.deepEqual((await stats()).goodbye, waiting.goodbye);
      await btn('走回園區');
      await p.waitForFunction(
        () =>
          JSON.parse(document.querySelector('canvas').dataset.stats).goodbye?.every(
            (a) => a.stage === 'leave',
          ),
        null,
        { timeout: 10000 },
      );
      await p.waitForFunction(
        () => {
          const s = JSON.parse(document.querySelector('canvas').dataset.stats);
          return s.v[1] < 11 && !s.goodbye && !s.farewell;
        },
        null,
        { timeout: 18000 },
      );
      await map();
      await click(p.locator('[data-station=bike]'));
      await btn('略過移動');
      await p.waitForSelector('[data-near=bike]');
      await wait(790);
      await shot('bike-bay');
      await map();
      await wait(430);
      await shot('map-bike');
      if (mobile) {
        await p.setViewportSize({ width: 320, height: 698 });
        await wait(400);
        await shot('map-narrow');
      }
      assert.deepEqual(errors, []);
      await p.close();
      console.log('goodbye PASS', mobile);
    }
  } finally {
    await b.close();
  }
})();
