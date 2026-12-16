const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.addInitScript((mobile) => {
        localStorage.setItem('campus-sound', 'off');
        localStorage.setItem('campus-lighting', mobile ? 'day' : 'night');
        localStorage.setItem(
          'campus-visitor-v3',
          JSON.stringify({
            name: 'Henry',
            style: mobile ? 'female' : 'male',
            palette: mobile ? 'sage' : 'navy',
          }),
        );
      }, mobile);
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (l) => (mobile ? l.tap() : l.click());
      const btn = (name) => tap(p.getByRole('button', { name, exact: true }));
      const id = mobile ? 'bench' : 'terrace';
      const file = 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + 'dining-';
      const shot = (name) => p.screenshot({ path: file + name + '.jpg', quality: 94, scale: 'css' });
      const scene = p.locator('.campus canvas');
      const stats = () => scene.evaluate((c) => JSON.parse(c.dataset.stats));
      await tap(p.getByTitle('園區導覽', { exact: true }));
      await tap(p.locator('[data-station=' + id + ']'));
      await btn('略過移動');
      await p.waitForSelector('[data-near=' + id + ']');
      await tap(p.locator('.cp-arrival'));
      await p.waitForSelector('[data-activity=sit]');
      for (const action of ['sip', 'bite']) {
        await p.waitForFunction((a) => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return s.meal?.action === a && (a === 'bite' || s.meal.left === 3);
        }, action);
        if (action === 'bite') await p.waitForTimeout(1740);
        await shot(action + '-before');
        await scene.evaluate((c) => delete c.dataset.stowed);
        await tap(p.getByTitle('訪客自拍', { exact: true }));
        const before = await stats();
        assert.equal(before.meal.action, action);
        assert.equal(before.onTable, false);
        await p.waitForSelector('canvas[data-stowed="true"]');
        await p.waitForTimeout(1170);
        await shot(action + '-pose');
        const image = p.locator('.cp-selfie');
        await image.waitFor();
        assert.equal(await scene.getAttribute('data-stowed'), 'true');
        fs.writeFileSync(
          file + action + '.png',
          Buffer.from((await image.getAttribute('src')).split(',')[1], 'base64'),
        );
        await btn('回園區');
        await p.waitForTimeout(810);
        const after = await stats();
        assert.deepEqual(after.meal, before.meal);
        assert.equal(after.onTable, false);
        await shot(action + '-after');
        console.log(id, action, 'put down + resume', after.meal);
      }
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).meal?.turn === 2,
      );
      assert.deepEqual((await stats()).meal, { turn: 2, action: 'rest', cookies: 2, left: 3 });
      await btn('站起來');
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
