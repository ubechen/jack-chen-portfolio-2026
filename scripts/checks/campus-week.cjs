const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        timezoneId: 'Asia/Taipei',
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
        localStorage.removeItem('campus-lighting');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.clock.setFixedTime(new Date('2026-12-14T00:15:00+08:00'));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, t = 280) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-week-' + name + '.jpg',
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
      const setDate = async (day) => {
        // 00:15 in Taipei is still the previous day in UTC.
        await p.clock.setFixedTime(new Date('2026-12-' + (13 + day) + 'T00:15:00+08:00'));
      };
      const palette = ['ff3441', 'ff8720', 'ffdf36', '32ed89', '319fff', '6154ff', 'c353ff'];
      await title('園區導覽');
      await p.locator('.cp-map-note').filter({ hasText: '需要我帶路嗎' }).waitFor({ timeout: 6500 });
      await shot('directory', 80);
      const colors = await p
        .locator('.cp-pin[data-kind=seat] i')
        .evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
      assert.deepEqual(colors, Array(4).fill('rgb(185, 83, 48)'));
      await tap(p.locator('[data-station=overlook]'));
      if (!mobile) await btn('略過移動');
      await p.getByRole('button', { name: '回看拱門' }).waitFor();
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).overlook,
      );
      if (!mobile) await p.mouse.wheel(0, -510);
      await p.waitForTimeout(690);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).tower.beacon > 0.83,
      );
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).tower.beacon < 0.025,
      );
      for (let day = 1; day <= 7; day++) {
        await setDate(day);
        await p.waitForFunction(
          (color) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).tower.color === color,
          palette[day - 1],
          { timeout: 8000 },
        );
        if (!mobile || day === 2 || day === 5) await shot(day, 130);
        console.log('day', mobile, day, (await stats()).tower);
      }
      await title('日夜設定');
      await btn('正午');
      await waitTime(12);
      await p.keyboard.press('Escape');
      assert.deepEqual((await stats()).tower, { color: null, beacon: 0 });
      await shot('noon');
      await title('日夜設定');
      await btn('星空');
      await waitTime(21);
      await p.keyboard.press('Escape');
      await setDate(2);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).tower.color === 'ff8720',
      );
      await btn('回看拱門');
      const welcome = p.locator('.cp-talk[data-speaker="Jack"]').filter({ hasText: '歡迎回來' });
      assert.ok(!(await welcome.isVisible()));
      await btn('眺望城市');
      await btn('走回園區');
      await welcome.waitFor({ timeout: 9500 });
      await shot('return', 820);
      const { goodbye, j, v, hostYaw } = await stats();
      console.log('return', mobile, j, v, goodbye);
      assert.ok(goodbye.length === 2 && goodbye.every((a) => a.stage === 'watch' && a.visible));
      for (const { pos, heading } of [...goodbye, { pos: j, heading: hostYaw }]) {
        assert.ok(Math.cos(heading - Math.atan2(v[0] - pos[0], v[1] - pos[1])) > 0.91);
      }
      await welcome.waitFor({ state: 'hidden', timeout: 8200 });
      await p.waitForFunction(
        () => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).goodbye,
      );
      await title('園區導覽');
      await tap(p.locator('[data-station=bar]'));
      await btn('吧台第 3 席');
      await btn('略過移動');
      await p.waitForSelector('[data-activity=sit]');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).barSeat === 9.39,
      );
      await title('園區導覽');
      await shot('bar');
      console.log('PASS', mobile);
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
