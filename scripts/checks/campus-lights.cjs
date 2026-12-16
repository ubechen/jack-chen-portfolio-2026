const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        hasTouch: mobile,
        isMobile: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      await p.addInitScript(() => {
        localStorage.setItem('campus-sound', 'off');
        localStorage.setItem('campus-lighting', 'night');
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (e) => (mobile ? e.tap() : e.click());
      const shot = async (id) =>
        p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-light-' + id + '.jpg',
          quality: 95,
          scale: 'css',
        });
      await tap(p.getByTitle('園區導覽', { exact: true }));
      const label = p.locator('.cp-here span');
      await label.waitFor();
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(500);
      const readings = await label.evaluate((s) => {
        const a = s.getAnimations()[0];
        a.pause();
        const result = [];
        for (const time of [0, 208, 416, 598, 780]) {
          a.currentTime = time;
          result.push([s.getBoundingClientRect().y, s.parentElement.getBoundingClientRect().y]);
        }
        a.currentTime = 208;
        return result;
      });
      console.log(mobile, 'marker', readings);
      assert.equal(new Set(readings.map((a) => a[1])).size, 1);
      assert.ok(readings[0][0] - readings[1][0] >= 7.95);
      await shot('map');
      await p.emulateMedia({ reducedMotion: 'reduce' });
      await p.waitForTimeout(150);
      assert.equal(await label.evaluate((s) => s.getAnimations().length), 0);
      await p.emulateMedia({ reducedMotion: 'no-preference' });
      await tap(p.locator('.cp-map-home'));
      await p.waitForTimeout(1600);
      await shot('inside');
      await tap(p.getByRole('button', { name: '走出拱門', exact: true }));
      await p.getByRole('button', { name: '走回園區', exact: true }).waitFor();
      await p.waitForTimeout(1800);
      await shot('outside');
      await tap(p.getByTitle('日夜設定', { exact: true }));
      await tap(p.getByRole('menuitemradio', { name: '白天' }));
      await p.waitForTimeout(450);
      await shot('day');
      await tap(p.getByTitle('園區導覽', { exact: true }));
      await tap(p.locator('[data-station=studio]'));
      await tap(p.getByRole('button', { name: '略過移動', exact: true }));
      await p.waitForSelector('[data-near=studio]');
      await p.waitForTimeout(550);
      await shot('desk-day');
      await tap(p.getByTitle('日夜設定', { exact: true }));
      await tap(p.getByRole('menuitemradio', { name: '夜晚' }));
      await p.waitForTimeout(500);
      await shot('desk-night');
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
