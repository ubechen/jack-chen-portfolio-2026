const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        hasTouch: mobile,
        isMobile: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      const errors = [];
      p.on('pageerror', (e) => {
        console.log(e.message);
        errors.push(e.message);
      });
      p.setDefaultTimeout(26000);
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click());
      const btn = (name) => tap(p.getByRole('button', { name, exact: true }));
      const title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, ms = 560) => {
        await p.waitForTimeout(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-vista-' + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
        const s = await stats();
        console.log(mobile ? 'phone' : 'desktop', name, s.draws, s.triangles, s.night, s.overlook);
      };
      const light = async (name) => {
        await title('日夜設定');
        await tap(p.getByRole('menuitemradio', { name }));
      };
      const go = async (id) => {
        await title('園區導覽');
        await tap(p.locator('[data-station="' + id + '"]'));
        await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
      };
      await shot('welcome');
      if (!mobile && !process.env.SKIP_PET) {
        await btn('自己逛');
        await p.getByRole('button', { name: '摸摸小貓' }).waitFor();
        await p.waitForFunction(() => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return s.pet?.seekingJack && s.pet.heart && s.hostBend > 0.33;
        });
        assert.equal(await p.locator('.cp-pet').count(), 0);
        await shot('jack-cat', 155);
        assert.equal((await stats()).pet.trust, 0);
      }
      await title('園區導覽');
      await tap(p.locator('.cp-map-home'));
      await shot('entry');
      await btn('走出拱門');
      await p.getByRole('button', { name: '眺望城市' }).waitFor();
      await shot('exit', 1850);
      await btn('眺望城市');
      await shot('day', 975);
      const photo = async (view) => {
        const image = p.locator('.cp-selfie');
        await image.waitFor();
        const [w, h] = await image.evaluate((img) => [img.naturalWidth, img.naturalHeight]);
        assert.deepEqual([w, h], [960, 1200]);
        assert.ok(
          await p
            .locator('[download]')
            .getAttribute('download')
            .then((a) => /Selfie_\d{8}\.png/.test(a)),
        );
        await shot('photo-' + view, 240);
      };
      await title('訪客自拍');
      await shot('pose', 1310);
      await photo('view');
      if (!mobile)
        for (const view of ['hotel', 'port', 'wheel', 'cable']) {
          await p.locator('#cp-background').selectOption(view);
          await btn('重拍');
          await photo(view);
        }
      await btn('回園區');
      assert.equal((await stats()).overlook, true);
      await light('夜晚');
      await shot('night');
      assert.equal((await stats()).night, true);
      await title('訪客自拍');
      await photo('night');
      await btn('回園區');
      await btn('回看拱門');
      await shot('gate');
      // Walk to each lower landing and back while keeping the centre rail solid.
      const hold = async (key, axis, sign, bound) => {
        await p.keyboard.down(key);
        try {
          await p.waitForFunction(
            ([i, k, v]) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).v[i] * k >= v,
            [axis, sign, bound],
            { timeout: 8500 },
          );
        } finally {
          await p.keyboard.up(key);
        }
      };
      await p.keyboard.down('s');
      await p.waitForTimeout(550);
      await p.keyboard.up('s');
      assert.ok((await stats()).v[1] < 16.52);
      for (const side of [-1, 1]) {
        await hold(side > 0 ? 'd' : 'a', 0, side, 3.28);
        await hold('s', 1, 1, 22.65);
        assert.ok(Math.abs((await stats()).frame[1] + 1.32) < 0.02);
        await hold('s', 1, 1, 26.08);
        await p.keyboard.down('s');
        await p.waitForTimeout(420);
        await p.keyboard.up('s');
        assert.ok((await stats()).v[1] <= 27.27);
        assert.ok(Math.abs((await stats()).frame[1] + 2.16) < 0.02);
        await shot(side < 0 ? 'west' : 'east', 760);
        await hold('w', 1, -1, -15.96);
        assert.ok(Math.abs((await stats()).frame[1]) < 0.02);
      }
      await hold('a', 0, -1, -0.25);
      await btn('眺望城市');
      {
        await p.waitForTimeout(480);
        if (mobile) await p.touchscreen.tap(32, 628);
        else await p.mouse.click(448, 650);
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).v[1] > 25.86,
        );
        await shot('descent', 850);
      }
      await btn('走回園區');
      await p.getByRole('button', { name: '眺望城市' }).waitFor({ state: 'hidden' });
      assert.equal((await stats()).overlook, false);
      await go('cafe');
      await shot('cafe');
      await go('terrace');
      await shot('terrace');
      await go('bench');
      await shot('bench');
      await light('白天');
      await shot('bench-day');
      await go('studio');
      await shot('glass');
      await go('cafe');
      await shot('open');
      if (!mobile) {
        await p.mouse.move(850, 581);
        await p.mouse.down();
        await p.mouse.move(850, 337, { steps: 8 });
        await p.mouse.up();
        await shot('sky', 1050);
        assert.ok((await stats()).tilt < 0.1);
        await light('夜晚');
        await shot('stars');
        await p.keyboard.press('r');
        await p.mouse.move(839, 435);
        await p.mouse.down();
        await p.mouse.move(316, 422, { steps: 12 });
        await p.mouse.up();
        await shot('back', 980);
        await p.mouse.wheel(0, 380);
        await p.mouse.move(660, 391);
        await p.mouse.down();
        await p.mouse.move(580, 421, { steps: 6 });
        await p.mouse.up();
        await shot('bar', 960);
      }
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
