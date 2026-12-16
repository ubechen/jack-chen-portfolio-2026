const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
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
      p.setDefaultTimeout(15000);
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 200));
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (t) => p.waitForTimeout(t),
        btn = (name) => p.getByRole('button', { name, exact: true }).click(),
        title = (name) => p.getByTitle(name, { exact: true }).click();
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, ms = 330) => {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      };
      const open = () => p.locator('.cp-prompt button').click();
      const travel = async (id, skip = true) => {
        await title('園區導覽');
        await p.locator('[data-station="' + id + '"]').click();
        if (skip) await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(150);
      };
      const talk = p.locator('.cp-talk');
      await btn('認識 Jack');
      const profile = p.locator('.cp-profile');
      const photo = profile.locator('img');
      await photo.evaluate((el) => el.decode());
      await shot('profile');
      assert.equal(await profile.getByText(/帶我看|MoldMage/).count(), 0);
      for (const width of mobile ? [320, 360, 390, 430] : [680, 768, 1024, 1366]) {
        await p.setViewportSize({ width, height: mobile ? 844 : 840 });
        await wait(90);
        const b = await profile.boundingBox(),
          im = await photo.boundingBox();
        assert.ok(im.x > b.x + b.width * 0.57);
        assert.equal(await profile.evaluate((el) => el.scrollWidth <= el.clientWidth + 1), true);
      }
      await p.setViewportSize({ width: mobile ? 390 : 1312, height: mobile ? 844 : 840 });
      await p.keyboard.press('Escape');
      await wait(350);
      await shot('start');
      if (mobile) await p.touchscreen.tap(165, 467);
      else await p.mouse.click(562, 459);
      await p.waitForSelector('[data-near=jack]');
      await shot('meet', 860);
      const { v, j } = await stats();
      assert.ok(Math.abs(Math.hypot(v[0] - j[0], v[1] - j[1]) - 1.35) < 0.01);
      await open();
      await profile.waitFor();
      await p.keyboard.press('Escape');
      await travel('studio');
      await open();
      await profile.waitFor();
      assert.equal(await profile.getByText(/帶我看|MoldMage/).count(), 0);
      await shot('studio-panel');
      assert.deepEqual(errors, []);
      console.log(mobile, 'profile, Jack and studio passed');
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
