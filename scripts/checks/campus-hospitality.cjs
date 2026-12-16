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
      if (mobile) {
        for (const width of [320, 360, 375, 390]) {
          await p.setViewportSize({ width, height: 844 });
          await wait(120);
          const gap = await p.evaluate(
            () =>
              document.querySelector('.cp-tools').getBoundingClientRect().left -
              document.querySelector('.cp-info').getBoundingClientRect().right,
          );
          console.log(width, 'gap', gap);
          assert.ok(gap > 0);
        }
      }
      await shot('welcome');
      if (mobile) await btn('操作說明');
      else await p.keyboard.press('?');
      await p.getByText('園區操作說明').waitFor();
      await shot('keys');
      await p.keyboard.press('Escape');
      await btn('角色檢視');
      await btn('男生');
      await shot('boy');
      await btn('近景');
      await shot('boyface');
      await btn('女生');
      await shot('girlface');
      await btn('正面');
      await shot('girl');
      await btn('側面');
      await shot('bag');
      await btn('背面');
      await shot('strap');
      await btn('正面');
      for (const [id, label] of Object.entries({ sage: '鼠尾草綠', brick: '磚紅', navy: '海軍藍' })) {
        await btn(label);
        assert.equal(
          await p.evaluate(() => JSON.parse(localStorage.getItem('campus-visitor-v3')).palette),
          id,
        );
        await shot(id);
      }
      if (mobile) await btn('動作');
      await btn('比 YA');
      await shot('pose', 880);
      if (mobile) await btn('穿搭');
      await btn('奶油白');
      await btn('Jack');
      await btn('近景');
      for (const [id, m] of Object.entries({
        happy: '喜',
        angry: '怒',
        sad: '哀',
        laugh: '樂',
        natural: '自然',
      })) {
        await btn(m);
        await shot(id);
      }
      await btn('回園區');
      console.log(mobile, 'identity, expressions, shortcuts passed');
      await travel('card');
      await shot('info');
      await p.mouse.wheel(0, -516);
      await shot('desk', 630);
      await title('日夜設定');
      await title('切換夜晚');
      await shot('desk-night');
      await title('日夜設定');
      await title('切換白天');
      await title('回入口');
      await travel('booth', false);
      await shot('booth');
      console.log('booth reached', await stats());
      await travel('moldmage');
      await shot('screen');
      const first = await talk.innerText();
      assert.ok(first.length);
      await travel('ai-pc');
      await shot('speech');
      await travel('moldmage');
      assert.notEqual(await talk.innerText(), first);
      await travel('terrace');
      await open();
      await p.waitForFunction(() => {
        const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
        return s.activity === 'sit' && !s.service;
      });
      await shot('tea', 730);
      assert.equal((await stats()).mug, 'table');
      await btn('站起來');
      await travel('cafe', false);
      await open();
      await btn('拿鐵');
      await p.waitForSelector('[data-activity=coffee]');
      await shot('offer', 520);
      if (mobile) await btn('接過咖啡，去坐坐');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).mug === 'visitor',
      );
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      assert.equal(await talk.innerText(), '謝謝！');
      await shot('received', 350);
      assert.equal((await stats()).mug, 'visitor');
      await p.waitForFunction(() => {
        const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
        return s.activity === 'sit' && !s.service;
      });
      await shot('seated', 880);
      const seat = await stats();
      assert.equal(seat.mug, 'table');
      assert.ok(seat.v[1] < 6);
      await btn('站起來');
      await wait(180);
      assert.equal((await stats()).mug, '');
      console.log(mobile, 'coffee and seating PASS', seat.v);
      await travel('bench');
      await open();
      await p.waitForFunction(() => {
        const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
        return s.activity === 'sit' && !s.service;
      });
      await shot('bench-tea', 600);
      await btn('站起來');
      await title('回入口');
      if (mobile) await travel('booth');
      await talk.waitFor({ state: 'visible', timeout: 42000 });
      await shot('check-in');
      assert.match(await talk.innerText(), /需要|陪你/);
      const s = await stats();
      assert.ok(Math.hypot(s.v[0] - s.j[0], s.v[1] - s.j[1]) < 2.1);
      await p.keyboard.press('w');
      await talk.waitFor({ state: 'hidden' });
      console.log(mobile, 'idle assist passed', s.j, errors);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
