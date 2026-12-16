const { chromium } = require('playwright');
const assert = require('node:assert/strict');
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
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(40000);
      await p.addInitScript((female) => {
        localStorage.setItem('campus-sound', 'off');
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem(
          'campus-visitor-v3',
          JSON.stringify({
            style: female ? 'female' : 'male',
            palette: female ? 'sage' : 'cream',
            name: 'Henry',
          }),
        );
      }, mobile);
      await p.goto('http://127.0.0.1:8096/campus-preview?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (ms) => p.waitForTimeout(ms);
      const click = (l) => (mobile ? l.tap() : l.click());
      const btn = (name) => click(p.getByRole('button', { name, exact: true }));
      const shot = async (name, ms = 0) => {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + 'service-' + name + '.jpg',
          scale: 'css',
          quality: 95,
        });
      };
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const phase = (value) =>
        p.waitForFunction((value) => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return s.activity === 'sit' && (s.service || 'served') === value;
        }, value);
      const travel = async (id) => {
        await click(p.getByTitle('園區導覽', { exact: true }));
        await click(p.locator('[data-station=' + id + ']'));
        await btn('略過移動');
        await p.waitForSelector('[data-near=' + id + ']');
        await wait(180);
      };
      const action = async () => click(p.locator('.cp-arrival'));
      const enjoy = p.locator('.cp-talk[data-speaker="Jack"]').filter({ hasText: '請慢慢享用' });
      for (const id of ['bench', 'terrace', 'cafe']) {
        await travel(id);
        if (id === 'cafe') {
          await action();
          await btn('冰飲');
          await btn('鮮奶茶');
          await p.waitForSelector('[data-activity=coffee]');
          await p.locator('.cp-talk[data-speaker="Henry"]').waitFor();
        } else if (!mobile && id === 'bench') await p.keyboard.press('e');
        else await action();
        await p.waitForSelector('[data-activity=sit]');
        assert.equal(await p.locator('[role=dialog]:visible').count(), 0);
        const first = await stats();
        console.log('sit', mobile, id, first.j, first.service, first.drink, first.temperature);
        assert.equal(first.temperature, id === 'cafe' ? 'iced' : 'hot');
        assert.equal(first.drink, id === 'cafe' ? '鮮奶茶' : '美式咖啡');
        await phase('placing');
        assert.equal(await enjoy.isVisible(), false);
        await shot(id + '-carry', 240);
        await shot(id + '-place', 470);
        await phase('served');
        const end = await stats();
        console.log('served', id, end.j, end.meal, end.mug);
        assert.deepEqual(end.meal, { turn: 0, action: 'rest', cookies: 3, left: 4 });
        assert.equal(end.mug, 'table');
        await shot(id + '-rest', 1120);
        assert.ok(await enjoy.isVisible());
        assert.deepEqual((await stats()).j, end.j);
        await p.locator('.cp-talk[data-speaker="Henry"]').filter({ hasText: '謝謝！' }).waitFor();
        await shot(id + '-thanks', 140);
        if (id === 'bench') {
          await click(p.getByTitle('訪客自拍', { exact: true }));
          await shot('seated-phone', 1380);
          await p.locator('.cp-selfie').waitFor();
          const png = await p.locator('.cp-selfie').getAttribute('src');
          require('node:fs').writeFileSync(
            'previews.local/campus/' + (mobile ? 'm-' : 'd-') + 'portrait-seat.png',
            Buffer.from(png.split(',')[1], 'base64'),
          );
          await btn('回園區');
        }
        await btn('站起來');
        await wait(270);
        assert.equal((await stats()).mug, '');
      }
      await travel('bench');
      await action();
      await phase('carrying');
      await btn('站起來');
      await wait(350);
      assert.equal(await enjoy.isVisible(), false);
      assert.equal((await stats()).service, undefined);
      assert.equal((await stats()).mug, '');
      if (!mobile) await p.keyboard.press('e');
      else await action();
      await phase('served');
      assert.ok(await enjoy.isVisible());
      await btn('站起來');
      await enjoy.waitFor({ state: 'hidden' });
      assert.deepEqual(errors, []);
      console.log('interrupt, restart pass', mobile);
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
