const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        deviceScaleFactor: mobile ? 2 : 1,
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(30000);
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, t = 240) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-bar-' + name + '.jpg',
          quality: 93,
          scale: 'css',
        });
      };
      const phase = async (phase) =>
        p.waitForFunction((phase) => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return s.activity === 'sit' && (s.service || 'served') === phase;
        }, phase);
      await title('園區導覽');
      await tap(p.locator('[data-station=cafe]'));
      await btn('略過移動');
      await p.waitForSelector('[data-near=cafe]');
      await tap(p.locator('.cp-arrival'));
      await tap(p.locator('.cp-open-bar'));
      await shot('menu');
      for (const [seat, order] of [
        [1, '餅乾'],
        [4, '三明治'],
        [3, '薯條'],
        [2, '漢堡、薯條'],
      ]) {
        if (seat === 2) {
          await btn('站起來');
          await title('日夜設定');
          await tap(p.getByRole('menuitemradio', { name: '夜晚' }));
          await tap(p.locator('.cp-arrival'));
          await shot('menu-night');
        } else if (seat !== 1) {
          await btn('吧台菜單');
          await tap(p.locator('.cp-bite-list button').filter({ hasText: order }).first());
        }
        await btn('吧台第 ' + seat + ' 席');
        if (seat === 1) await btn('略過移動');
        await p.waitForSelector('[data-activity=sit]');
        let s = await stats();
        console.log('sit', mobile, seat, s.v, s.j, s.service, s.dish);
        assert.equal(s.dish, order);
        assert.equal(s.barSeat, [11.83, 10.61, 9.39, 8.17][seat - 1]);
        await phase('placing');
        if (seat === 2 || seat === 1) await shot('place-' + seat, 800);
        await phase('served');
        s = await stats();
        assert.ok(Math.hypot(s.barSeat - s.j[0], s.j[1] - 0.48) < 0.1);
        assert.equal(s.mug, 'table');
        assert.equal(s.drink, '美式咖啡');
        await shot('served-' + seat, 500);
        await p.locator('.cp-talk:not([data-speaker="Jack"])').filter({ hasText: '謝謝！' }).waitFor();
        if (seat === 2) await shot('thanks', 150);
        assert.ok(Math.abs((await stats()).j[0] - s.barSeat) < 0.1);
        await p.waitForFunction(() => {
          const { hostStool } = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return !!hostStool;
        });
        await shot('wait-' + seat, 560);
        const waiting = await stats();
        assert.ok(waiting.dishes && !waiting.service && !waiting.checkingIn);
        assert.deepEqual(waiting.hostStool, [seat < 3 ? 8.17 : 11.83, 0.211, -1.11]);
        assert.ok(Math.cos(waiting.hostYaw) > 0.99);
        console.log('waiting', seat, waiting.j, waiting.hostYaw);
        console.log('served', seat, s.j, s.meal, s.frame);
      }
      if (!mobile && !process.env.SKIP_MEAL) {
        for (const turn of [1, 3]) {
          await p.waitForFunction((turn) => {
            const meal = JSON.parse(document.querySelector('.campus canvas').dataset.stats).meal;
            return meal.turn === turn && meal.action === 'bite';
          }, turn);
          await shot('bite-' + turn, 1440);
        }
        await p.locator('.cp-talk').filter({ hasText: '漢堡、薯條好美味' }).waitFor({ timeout: 63000 });
        await shot('finished');
        const s = await stats();
        assert.equal(s.meal.cookies, 0);
        assert.equal(s.meal.left, 0);
        console.log('finished', s.meal);
      }
      await btn('站起來');
      await p.waitForSelector('[data-activity=sit]', { state: 'detached' });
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
