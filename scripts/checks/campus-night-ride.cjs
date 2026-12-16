const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      p.setDefaultTimeout(30000);
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (n) => p.waitForTimeout(n),
        tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true })),
        stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats)),
        shot = async (n, t = 440) => {
          await wait(t);
          await p.screenshot({
            path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + n + '.jpg',
            quality: 95,
            scale: 'css',
          });
        };
      async function rack() {
        await title('園區導覽');
        await tap(p.locator('[data-station=bike]'));
        await btn('略過移動');
        await p.waitForSelector('[data-near=bike]');
        await wait(650);
      }
      async function change(label, night) {
        await title('日夜設定');
        await btn(label);
        await p.keyboard.press('Escape');
        await wait(300);
        const s = await stats();
        assert.deepEqual([s.night, s.bikeLights, s.babySleeping], [night, night, night]);
      }
      await rack();
      if (!mobile) {
        await p.mouse.move(596, 397);
        await p.mouse.wheel(0, -470);
      }
      await shot('day-zoom', 900);
      await change('星空', true);
      await shot('night-zoom', 560);
      if (!mobile) {
        await p.mouse.move(680, 430);
        await p.mouse.down();
        await p.mouse.move(594, 361, { steps: 10 });
        await p.mouse.up();
        await p.mouse.down({ button: 'middle' });
        await p.mouse.move(789, 479, { steps: 6 });
        await p.mouse.up({ button: 'middle' });
        await shot('night-stroller', 1020);
      }
      await change('日出', false);
      await change('正午', false);
      if (!mobile) await shot('day-stroller');
      await change('夕陽', false);
      await change('星空', true);
      await tap(p.locator('.cp-arrival'));
      await btn('騎去喝杯咖啡');
      await p.waitForSelector('[data-activity=ride]');
      const observation = p.evaluate(
        () =>
          new Promise((resolve) => {
            let n = 0,
              failures = 0;
            const c = document.querySelector('.campus canvas');
            function sample() {
              const s = JSON.parse(c.dataset.stats);
              if (s.activity !== 'ride') return resolve({ n, failures });
              if (!s.bikeLights || !s.night || !s.babySleeping) failures++;
              n++;
              requestAnimationFrame(sample);
            }
            sample();
          }),
      );
      await shot('night-ride', 1650);
      await shot('night-route', 2600);
      const result = await observation;
      console.log(mobile ? 'mobile' : 'desktop', result);
      assert.equal(result.failures, 0);
      assert.ok(result.n > 10);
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
