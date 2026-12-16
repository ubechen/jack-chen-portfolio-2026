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
      p.setDefaultTimeout(55000);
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
        await p.evaluate(() =>
          localStorage.setItem(
            'campus-visitor-v3',
            JSON.stringify({ style: 'female', palette: 'cream', name: '' }),
          ),
        );
        await p.reload();
        await p.waitForSelector('[data-render-mode=ready]');
      }
      const until = async (step, extra = 0) =>
        p.waitForFunction(
          ({ step, extra }) => {
            const m = JSON.parse(document.querySelector('.campus canvas').dataset.stats).meal;
            return m && m.turn === step && m.action !== 'rest' && (step === 1 ? m.cookies : m.left) === extra;
          },
          { step, extra },
          { timeout: 30000 },
        );
      const sit = async (id) => {
        await travel(id);
        await open();
        await p.waitForFunction(() => {
          const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return s.activity === 'sit' && !s.service;
        });
      };
      const id = mobile ? 'bench' : 'terrace';
      await sit(id);
      await shot(mobile ? 'bench-tea' : 'tea', 950);
      await until(0, 3);
      await shot('sip', 0);
      await until(1, 3);
      await shot('bite', 1420);
      await shot('nibble', 530);
      await until(1, 2);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).meal?.turn === 7,
        null,
        { timeout: 85000 },
      );
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      await shot('finished', 620);
      assert.match(await talk.innerText(), /好好吃.*好好喝/);
      const meal = (await stats()).meal;
      assert.deepEqual(meal, { turn: 7, left: 0, cookies: 0, action: 'rest' });
      console.log(id, meal);
      await wait(4900);
      await shot('phone');
      assert.equal((await stats()).relaxing, 'phone');
      await p.locator('.cp-talk[data-speaker="Jack"]').waitFor();
      assert.match(await talk.innerText(), /休息/);
      await shot('relax-care', 700);
      const latest = await stats();
      assert.equal(latest.relaxing, 'listen');
      assert.ok(Math.abs(latest.headTurn) > 0.38);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('canvas').dataset.stats).relaxing === 'lap',
      );
      await shot('lap', 890);
      assert.ok(Math.abs((await stats()).headTurn) < 0.18);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('canvas').dataset.stats).relaxing === 'phone',
      );
      await shot('resume-phone', 860);
      await p.locator('.cp-talk[data-speaker="Jack"]').waitFor({ timeout: 50000 });
      assert.equal((await stats()).relaxing, 'listen');
      assert.match(await talk.innerText(), /休息/);
      console.log('repeat greeting passed', mobile);
      assert.ok(Math.hypot(latest.frame[0] - latest.j[0], latest.frame[2] - latest.j[1]) < 2.2);
      assert.deepEqual(latest.meal, meal);
      console.log(id, 'phone and visitor check-in passed');
      await btn('站起來');
      await sit(mobile ? 'terrace' : 'bench');
      await shot(mobile ? 'tea' : 'bench-tea', 820);
      assert.equal((await stats()).meal.left, 4);
      await until(0, 3);
      await shot('other-sip', 0);
      await p.keyboard.press('w');
      await wait(210);
      assert.equal((await stats()).meal, undefined);
      assert.equal((await stats()).mug, '');
      assert.deepEqual(errors, []);
      console.log('interrupt passed', mobile);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
