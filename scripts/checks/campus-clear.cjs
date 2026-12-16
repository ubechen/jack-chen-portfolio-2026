const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const seat of process.argv.length > 2 ? process.argv.slice(2) : ['bar', 'cafe', 'bench']) {
      const mobile = seat === 'cafe';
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
      p.setDefaultTimeout(65000);
      await p.addInitScript((dark) => {
        localStorage.setItem('campus-lighting', dark ? 'night' : 'day');
        localStorage.setItem('campus-sound', 'off');
        localStorage.setItem(
          'campus-visitor-v3',
          JSON.stringify({ name: 'Henry', style: 'male', palette: 'cream' }),
        );
      }, seat === 'bar');
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const talk = (speaker, text) =>
        p
          .locator('.cp-talk[data-speaker="' + speaker + '"]')
          .filter({ hasText: text })
          .waitFor({ timeout: 125000 });
      const shot = async (name, t = 70) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-clear-' + seat + '-' + name + '.jpg',
          quality: 94,
          scale: 'css',
        });
      };
      await title('園區導覽');
      await tap(p.locator('[data-station=' + (seat === 'bar' ? 'cafe' : seat) + ']'));
      await btn('略過移動');
      await tap(p.locator('.cp-arrival'));
      if (seat === 'bar') {
        await tap(p.locator('.cp-open-bar'));
        await btn('吧台第 2 席');
        await btn('略過移動');
      }
      if (seat === 'cafe') {
        await btn('卡布奇諾');
        await p.waitForSelector('[data-activity=coffee]');
        await btn('接過咖啡，去坐坐');
      }
      await talk('Jack', '請慢慢享用');
      await talk('Henry', '謝謝！');
      await shot('thanks');
      console.log(seat, 'thanks');
      await talk('Henry', seat === 'bar' ? '漢堡、薯條好美味' : '餅乾好好吃');
      await shot('praise');
      const before = await stats();
      assert.ok(before.dishes);
      if (seat === 'bar') {
        assert.deepEqual(before.hostStool, [8.17, 0.211, -1.11]);
      }
      console.log(seat, 'praise', before.trayPosition);
      await talk('Jack', '休息得還好嗎');
      await shot('reach', 1080);
      const greeting = await stats();
      assert.equal(greeting.service, 'clearing');
      if (seat === 'bar') assert.ok(Math.abs(greeting.j[0] - before.barSeat) < 0.1);
      assert.equal(greeting.relaxing, 'listen');
      await shot('lift', 1590);
      const after = await stats();
      console.log(seat, 'lift', after.j, after.trayPosition);
      assert.ok(Math.hypot(...after.trayPosition.map((n, i) => n - before.trayPosition[i])) > 0.11);
      if (seat === 'bench') {
        await btn('站起來');
        await p.waitForTimeout(320);
        const stop = await stats();
        assert.ok(!stop.service && !stop.dishes && !stop.activity);
      } else {
        await shot('carry', 1560);
        await p.waitForFunction(() => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return !s.dishes && !s.service && s.relaxing === 'phone';
        });
        await shot('clean');
        if (seat === 'bar') {
          await p.waitForFunction(
            () => !!JSON.parse(document.querySelector('.campus canvas').dataset.stats).hostStool,
          );
          assert.deepEqual((await stats()).hostStool, [8.17, 0.211, -1.11]);
          await talk('Jack', '休息得還好嗎');
          const repeat = await stats();
          assert.ok(!repeat.service && !repeat.dishes);
          await shot('repeat', 520);
          console.log('repeat clean');
        }
        await btn('站起來');
      }
      console.log('passed', seat);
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
