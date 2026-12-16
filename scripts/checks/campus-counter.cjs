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
      await travel('cafe');
      await shot('pastry');
      await open();
      await btn('卡布奇諾');
      await p.waitForSelector('[data-activity=coffee]');
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      await p.waitForSelector('[data-activity=sit]');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).service === 'placing',
      );
      await shot('service-path', 60);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).j[0] === 10.65,
      );
      await shot('at-counter', 650);
      await until(1, 3);
      await shot('treat', 1540);
      await until(1, 2);
      await shot('hands-down', 970);
      const lap = await stats();
      console.log('wrist after bite', mobile, lap.hand, lap.frame);
      assert.ok(
        lap.hand[1] > 0.79 &&
          lap.hand[1] < 0.84 &&
          Math.hypot(lap.hand[0] - lap.frame[0], lap.hand[2] - lap.frame[2]) < 0.38,
      );
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).meal?.turn === 7,
        null,
        { timeout: 90000 },
      );
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      await shot('finished', 580);
      assert.match(await talk.innerText(), /好好吃.*卡布奇諾也好好喝/);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).relaxing === 'phone',
      );
      await shot('phone', 870);
      const phone = await stats();
      console.log('phone', mobile, phone.j, phone.meal);
      assert.deepEqual(phone.j, [10.65, 0.55]);
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).j[0] < 7.4,
      );
      await shot('barista', 320);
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
      await btn('站起來');
      if (!mobile) {
        await p.mouse.move(860, 395);
        await p.mouse.down();
        for (const i of [1, 2, 3, 4, 5]) {
          await p.mouse.move(860 - i * 81, 398, { steps: 9 });
          await shot('car-orbit-' + i, 510);
        }
        await p.mouse.up();
      }
      assert.deepEqual(errors, []);
      console.log(mobile, 'full café visit passed');
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
