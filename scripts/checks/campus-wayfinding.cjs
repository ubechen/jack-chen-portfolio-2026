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
      await btn('自己逛');
      await wait(910);
      await shot('guide-entry');
      const walk = async (z) => {
        await p.keyboard.down('w');
        await p.waitForFunction(
          (t) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).v[1] < t,
          z,
          { timeout: 12000 },
        );
        await p.keyboard.up('w');
        await wait(440);
      };
      await walk(7.56);
      await shot('guide-fork');
      const x = mobile ? 132 : 496;
      await p.mouse.move(x, 300);
      await p.mouse.down();
      await p.mouse.move(x, 454, { steps: 6 });
      await p.mouse.up();
      await p.mouse.wheel(0, 570);
      await wait(860);
      await shot('guide-overhead');
      await walk(0.95);
      await shot('guide-rear');
      const pos = await stats();
      console.log('walk', mobile, pos.v);
      assert.ok(pos.v[1] < 1);
      await click(p.getByTitle('園區導覽', { exact: true }));
      await click(p.locator('[data-station=cafe]'));
      await btn('略過移動');
      await p.waitForSelector('[data-near=cafe]');
      await wait(700);
      await shot('guide-cafe');
      assert.deepEqual(errors, []);
      await p.close();
      console.log('wayfinding PASS', mobile);
    }
  } finally {
    await b.close();
  }
})();
