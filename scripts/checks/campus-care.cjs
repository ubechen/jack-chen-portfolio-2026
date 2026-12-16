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
      p.setDefaultTimeout(50000);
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
      await travel('babyflow');
      await shot('crib', 210);
      await p.waitForFunction(() => {
        const progress = JSON.parse(document.querySelector('canvas').dataset.stats).baby;
        return progress >= 0.45;
      });
      await shot('lift', 0);
      await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).baby === 1);
      await shot('cradle', 580);
      console.log('holding', mobile, await stats());
      await open();
      await p.keyboard.press('Escape');
      await wait(240);
      assert.equal((await stats()).baby, 1);
      await travel('moldmage', false);
      assert.equal((await stats()).baby, 0);
      await travel('babyflow');
      await wait(990);
      await travel('studio');
      assert.equal((await stats()).baby, 0);
      await title('回入口');
      await wait(900);
      if (!mobile) {
        const point = await p.locator('canvas').boundingBox();
        await p.mouse.click(point.width * 0.76, point.y + point.height * 0.43);
        await p.waitForSelector('[data-going=directory]');
        assert.equal(await p.locator('.cp-directory').count(), 0);
        await p.waitForSelector('[data-near=directory]');
        await shot('kiosk', 860);
      } else {
        await btn('自己逛');
        await p.keyboard.down('w');
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] <= 9.86,
        );
        await p.keyboard.up('w');
        await p.keyboard.down('d');
        await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[0] >= 2.4);
        await p.keyboard.up('d');
        await wait(770);
        await p.touchscreen.tap(305, 395);
        await p.waitForSelector('[data-near=directory]');
        await open();
        await p.locator('.cp-map-note').filter({ hasText: '需要我帶路嗎' }).waitFor({ timeout: 5500 });
        await p.keyboard.press('Escape');
      }
      await talk.waitFor({ state: 'visible', timeout: 21000 });
      assert.match(await talk.innerText(), /在找哪一站/);
      await shot('directory-care', 750);
      const ss = await stats();
      console.log('directory', mobile, ss.v, ss.j);
      assert.ok(Math.hypot(ss.v[0] - ss.j[0], ss.v[1] - ss.j[1]) <= 1.95);
      await travel('cafe');
      await talk.waitFor();
      assert.match(await talk.innerText(), /咖啡/);
      await shot('coffee-hello', 780);
      assert.deepEqual(errors, []);
      console.log('PASS', mobile);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
