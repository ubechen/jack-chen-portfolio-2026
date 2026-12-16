// Exercise live path following, including the proximity-only approach and moving the camera.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const out = 'previews.local/campus/';
  try {
    for (const mobile of [false, true]) {
      const p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: 2,
        hasTouch: mobile,
        isMobile: mobile,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      p.setDefaultTimeout(15000);
      const wait = (ms) => p.waitForTimeout(ms);
      const stats = () =>
        p
          .locator('canvas')
          .first()
          .evaluate((c) => JSON.parse(c.dataset.stats));
      const snap = async (name) =>
        p.screenshot({ path: out + (mobile ? 'm-' : 'd-') + name + '.jpg', quality: 91, scale: 'css' });
      const click = (name) => p.getByRole('button', { name, exact: true }).click();
      const map = () => p.getByTitle('園區導覽', { exact: true }).click();
      const travel = async (id) => {
        await map();
        const target = p.locator('[data-station="' + id + '"]');
        if (mobile) await target.tap();
        else await target.click();
        try {
          await p.waitForSelector('[data-near="' + id + '"]');
        } catch (e) {
          console.error(id, await stats());
          throw e;
        }
        await wait(590);
      };
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      await map();
      await click('入口');
      await wait(400);
      await snap('arch');
      await p.getByTitle('回入口', { exact: true }).click();
      await click('自己逛');
      await wait(400);
      assert.equal(await p.locator('.cp-play .cp-row button').count(), 3);
      const before = await stats();
      if (mobile) {
        await p.touchscreen.tap(194, 375);
        await wait(780);
        assert.ok(Math.hypot(...(await stats()).v.map((v, i) => v - before.v[i])) > 0.6);
        await snap('walk');
      } else {
        await p.keyboard.press('Space');
        await wait(240);
        assert.ok((await stats()).jumping);
        await snap('jump');
        await p.keyboard.down('Shift');
        await p.keyboard.down('w');
        await wait(560);
        await p.keyboard.up('w');
        await p.keyboard.up('Shift');
        assert.ok(Math.abs(before.v[1] - (await stats()).v[1]) > 1.9);
      }
      for (const id of [
        'babyflow',
        'moldmage',
        'angleasy',
        'drone',
        'esg-board-game',
        'ai-pc',
        'amr-robot',
      ]) {
        await travel(id);
        const { v, j } = await stats();
        const sep = Math.hypot(v[0] - j[0], v[1] - j[1]);
        console.log(mobile, id, v, j, sep);
        assert.ok(sep > 0.86 && sep < 2.15, id);
        assert.ok(await p.locator('.cp-talk').isVisible());
        await snap('tour-' + id);
        if (['drone', 'esg-board-game', 'moldmage'].includes(id)) {
          const w = p.viewportSize().width;
          await p.mouse.move(w * 0.86, 410);
          await p.mouse.down();
          for (const i of [1, 2, 3, 4]) {
            await p.mouse.move(w * 0.86 - i * 124, 415, { steps: 4 });
            await wait(440);
            await snap(id + '-orbit' + i);
          }
          await p.mouse.up();
        }
      }
      await travel('terrace');
      await p.locator('.cp-prompt button').click();
      await p.waitForFunction(() => {
        const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
        return s.activity === 'sit' && !s.service;
      });
      await wait(580);
      await snap('terrace');
      await click('站起來');
      await travel('bike');
      await p.locator('.cp-prompt button').click();
      await click('騎一圈');
      await p.waitForSelector('[data-activity=ride]');
      await p.waitForSelector('[data-activity=ride]', { state: 'detached', timeout: 30000 });
      assert.equal((await stats()).activity, undefined);
      assert.deepEqual(errors, []);
      await p.close();
    }
    console.log('tour PASS');
  } finally {
    await browser.close();
  }
})();
