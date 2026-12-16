const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
const url = site + '?measure';
const path = 'previews.local/campus/';
const stats = (p) => p.evaluate(() => JSON.parse(document.querySelector('.campus canvas').dataset.stats));
const shot = (p, name) => p.screenshot({ path: path + name + '.jpg', quality: 92, scale: 'css' });
const ready = (p) => p.locator('.campus[data-render-mode=ready]').waitFor();
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const errors = [];
  try {
    for (const [id, width, height, device, light] of [
      ['d', 1360, 850, null, 'day'],
      ['m', 390, 844, 'iPhone 13', 'night'],
      ['t', 1366, 1024, 'iPad Pro 11', 'day'],
    ]) {
      const p = await browser.newPage({
        ...devices[device],
        viewport: { width, height },
        deviceScaleFactor: 1,
        reducedMotion: 'no-preference',
      });
      p.on('pageerror', (e) => errors.push(e.message));
      p.setDefaultTimeout(45000);
      await p.addInitScript((light) => {
        localStorage.setItem('campus-lighting', light);
        localStorage.setItem('campus-sound', 'off');
        // Only freeze the 3D frame between samples. DOM, inputs and CSS still run normally.
        const raf = window.requestAnimationFrame.bind(window);
        window.limit = 0;
        window.requestAnimationFrame = (fn) =>
          raf((time) => {
            const raw = document.querySelector('.campus canvas')?.dataset.stats;
            if (fn.name === 'frame' && raw && JSON.parse(raw).intro >= window.limit) {
              window.frozen = fn;
              return;
            }
            fn(time);
          });
        window.resumeTo = (threshold) => {
          window.limit = threshold;
          if (window.frozen) raf(window.frozen);
          window.frozen = undefined;
        };
      }, light);
      let finish;
      const hold = new Promise((resolve) => (finish = resolve));
      await p.route('**/campus/jack.glb', async (route) => {
        await hold;
        await route.continue();
      });
      await p.goto(url, { waitUntil: 'domcontentloaded' });
      await p.locator('.cp-overview img').evaluate((el) => el.decode());
      await p.evaluate(() => document.fonts.ready);
      await shot(p, id + '-intro-load');
      finish();
      await ready(p);
      await p.waitForFunction(() => !!window.frozen);
      const first = await stats(p);
      assert.equal(first.intro, 0);
      assert.deepEqual(first.eye, [0, 27, 32]);
      await shot(p, id + '-intro-wide');
      console.log(id, 'wide', first.eye, first.fov);
      if (id === 't') {
        await p.evaluate(() => window.resumeTo(2));
        await p.keyboard.press('w');
        await p.waitForSelector('[data-mode=free]');
        await p.waitForFunction(() => !document.querySelector('canvas[data-opening]'));
        assert.equal((await stats(p)).intro, 1);
        await p.getByTitle('回入口', { exact: true }).click();
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).eye[0] < 0.01,
        );
        await shot(p, 't-intro-entry');
      } else {
        for (const [i, limit] of [
          [1, 0.18],
          [2, 0.48],
          [3, 0.76],
          [4, 1],
        ]) {
          await p.evaluate((limit) => window.resumeTo(limit), limit);
          await p.waitForFunction(() => !!window.frozen);
          const s = await stats(p);
          console.log(
            id,
            i,
            s.intro.toFixed(3),
            s.eye.map((n) => n.toFixed(1)),
            s.fov.toFixed(1),
          );
          if (i === 4) await p.waitForTimeout(330);
          await shot(p, id + '-intro-' + (i === 4 ? 'entry' : i));
        }
        await p.evaluate(() => window.resumeTo(2));
      }
      await p.locator('.cp-welcome').waitFor();
      const end = await stats(p);
      assert.equal(end.intro, 1);
      const target = id === 'm' ? [1.65, 4.19, 18.65] : [0, 4.7, 18.38];
      assert.ok(Math.hypot(...end.eye.map((n, i) => n - target[i])) < 0.02);
      assert.ok(Math.abs(end.fov - (id === 'm' ? 52 : 44)) < 0.02);
      assert.equal(await p.locator('.cp-welcome .cp-device-tip').isVisible(), !!device);
      assert.equal(await p.locator('.cp-welcome .cp-size-tip').isVisible(), id === 'm');
      if (id === 'd') {
        for (const [w, h] of [
          [1280, 720],
          [1024, 650],
          [900, 650],
        ]) {
          await p.setViewportSize({ width: w, height: h });
          assert.equal(await p.locator('.cp-welcome .cp-size-tip').isVisible(), w < 1280 || h < 720);
          assert.equal(await p.locator('.cp-welcome .cp-device-tip').isVisible(), false);
          await shot(p, 'd-intro-' + w);
        }
        await p.getByRole('button', { name: '自己逛' }).click();
        await p.keyboard.down('w');
        await p.waitForTimeout(700);
        await p.keyboard.up('w');
        const before = await stats(p);
        await p.reload();
        await ready(p);
        await p.waitForSelector('[data-mode=free]');
        const after = await stats(p);
        assert.equal(after.intro, 1);
        assert.ok(Math.hypot(...before.v.map((v, i) => v - after.v[i])) < 0.4);
        console.log('Restored', after.v);
        await p.emulateMedia({ reducedMotion: 'reduce' });
        await p.goto(url + '&intro');
        await ready(p);
        assert.equal((await stats(p)).intro, 1);
        await p.locator('.cp-welcome').waitFor();
        console.log('Reduced motion skipped');
      }
      if (id === 'm') {
        await p.setViewportSize({ width: 844, height: 390 });
        await p.waitForTimeout(400);
        await shot(p, 'm-intro-landscape');
      }
      await p.close();
    }
    assert.deepEqual(errors, []);
    console.log('PASS');
  } finally {
    await browser.close();
  }
})();
