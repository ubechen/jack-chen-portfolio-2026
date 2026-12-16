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
      await shot('welcome');
      if (!mobile) {
        const point = await p.locator('canvas').boundingBox();
        await p.mouse.click(point.width * 0.76, point.y + point.height * 0.43);
        await p.waitForSelector('[data-going=directory]');
        assert.equal(await p.locator('.cp-directory').count(), 0);
        await p.waitForSelector('[data-near=directory]');
        await shot('kiosk', 860);
        await open();
        await p.locator('.cp-map').waitFor();
        await p.keyboard.press('Escape');
      } else {
        // On a narrow phone the camera starts inside the two reception counters.
        await btn('自己逛');
        // Walk clear of the entrance planter before approaching the map from the left.
        await p.keyboard.down('w');
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] <= 9.86,
        );
        await p.keyboard.up('w');
        await p.keyboard.down('d');
        await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[0] >= 2.4);
        await p.keyboard.up('d');
        await wait(560);
        await p.touchscreen.tap(305, 395);
        await p.waitForSelector('[data-near=directory]');
        await shot('kiosk', 920);
        await p.touchscreen.tap(155, 350);
        await p.locator('.cp-map').waitFor();
        await p.keyboard.press('Escape');
      }
      await travel('studio');
      await shot('work');
      await p.mouse.wheel(0, -400);
      await shot('work-near', 640);
      await travel('booth');
      await shot('booth');
      await open();
      await btn('虛擬人物合照');
      await p.locator('a[download]').waitFor();
      await shot('souvenir');
      await p.keyboard.press('Escape');
      await travel('cafe');
      await open();
      await shot('drinks');
      assert.equal(await p.locator('.cp-drinks button svg').count(), 4);
      const drink = mobile ? '鮮奶茶' : '卡布奇諾';
      await btn(drink);
      await p.waitForSelector('[data-activity=coffee]');
      await shot('offer', 610);
      assert.equal((await stats()).drink, drink);
      assert.equal(await talk.innerText(), '請你喝' + drink + '！');
      if (mobile) await btn('接過奶茶，去坐坐');
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      assert.equal(await talk.innerText(), '謝謝！');
      const before = await stats();
      assert.equal(before.mug, 'visitor');
      await shot('received', 650);
      assert.deepEqual((await stats()).v, before.v);
      await p.waitForSelector('[data-activity=sit]');
      await shot('seated', 800);
      assert.equal((await stats()).mug, 'table');
      await btn('站起來');
      console.log(mobile, 'displays and coffee passed');
      await title('園區導覽');
      await p.locator('.cp-map-home').click();
      await shot('arch', 720);
      await btn('走出拱門');
      await p.getByText('謝謝你的參觀，歡迎下次再來！', { exact: true }).waitFor();
      await shot('farewell', 1220);
      const departed = await stats();
      console.log('departure', departed);
      assert.ok(departed.v[1] > 15.45 && departed.v[1] <= 16.5 && departed.j[1] > 12.9);
      await btn('走回園區');
      await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] < 10.7);
      assert.ok(!(await stats()).farewell);
      await p.keyboard.down('s');
      await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] > 16.23);
      await p.keyboard.up('s');
      console.log('second exit', await stats());
      await p.getByText('謝謝你的參觀，歡迎下次再來！', { exact: true }).waitFor();
      await travel('studio', false);
      console.log(mobile, 'keyboard exit and return to studio passed', errors);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
