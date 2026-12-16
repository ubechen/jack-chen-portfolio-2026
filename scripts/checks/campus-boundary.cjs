const { chromium } = require('playwright');
const assert = require('node:assert/strict');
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
      p.setDefaultTimeout(60000);
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.addInitScript(() =>
        sessionStorage.setItem(
          'campus-visit-v1',
          JSON.stringify({ v: [12.3, 4.9], j: [-1, 9], vd: Math.PI / 2, jd: 0, yaw: 0, tilt: 0.53, zoom: 1 }),
        ),
      );
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const canvas = p.locator('.campus canvas');
      const stats = () => canvas.evaluate((c) => JSON.parse(c.dataset.stats));
      const hint = p.locator('.cp-boundary');
      const shot = (name) =>
        p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 92,
        });
      const click = (el) => (mobile ? el.tap() : el.click());
      const wait = (ms) => p.waitForTimeout(ms);
      const check = await p.evaluate(async () => {
        const { walkable, outsideCampus, byId, walkEnd, places } = await import('/src/campus/navigation.ts');
        return {
          edges: [
            [-13.1, 5],
            [13.1, 5],
            [0, -8.65],
            [0, walkEnd + 0.1],
            [2.2, 14],
            [-2.2, 14],
            [-12.4, 1.8],
            [12.6, -6.45],
          ].every((q) => outsideCampus(q) && !walkable(q)),
          inside: [
            [0, walkEnd],
            [0, 13.1],
            [12.95, 5],
            [-12.95, 5],
            [0, -8.52],
          ].every((q) => !outsideCampus(q) && walkable(q)),
          props: places.every((s) => !outsideCampus(s.target) && !walkable(s.target)),
          bike: outsideCampus(byId('bike').target),
        };
      });
      console.log(mobile, check);
      assert.deepEqual(check, { edges: true, inside: true, props: true, bike: false });
      await wait(550);
      const rect = await canvas.boundingBox();
      const x = rect.x + 0.91 * rect.width,
        y = rect.y + 0.615 * rect.height;
      if (mobile) await p.touchscreen.tap(x, y);
      else await p.mouse.click(x, y);
      await hint.waitFor({ timeout: 9000 });
      const end = await stats();
      console.log('outside tap', mobile, end.v);
      assert.ok(end.v[0] > 12.8 && end.v[0] <= 13);
      assert.match(await hint.innerText(), /園區邊界/);
      await shot('boundary');
      await hint.waitFor({ state: 'detached', timeout: 9000 });
      await p.keyboard.down('ArrowRight');
      await hint.waitFor({ timeout: 7000 });
      await wait(400);
      assert.equal(await hint.count(), 1);
      await p.keyboard.up('ArrowRight');
      await p.keyboard.down('a');
      await hint.waitFor({ state: 'detached', timeout: 2000 });
      await p.keyboard.up('a');
      assert.ok((await stats()).v[0] < 13);
      await click(p.getByTitle('園區導覽', { exact: true }));
      await click(p.locator('[data-station=bike]'));
      await click(p.getByRole('button', { name: '略過移動', exact: true }));
      await p.waitForSelector('[data-near=bike]');
      await p.keyboard.down('w');
      await wait(630);
      await p.keyboard.up('w');
      assert.equal(await hint.count(), 0);
      await click(p.getByTitle('回入口', { exact: true }));
      await click(p.getByRole('button', { name: '自己逛', exact: true }));
      if (mobile) {
        await p.keyboard.down('a');
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('canvas').dataset.stats).v[0] <= -0.94,
        );
        await p.keyboard.up('a');
      }
      await p.keyboard.down('s');
      await p.getByRole('button', { name: '走回園區' }).waitFor({ timeout: 8000 });
      assert.equal(await hint.count(), 0);
      await hint.waitFor({ timeout: 7000 });
      await p.keyboard.up('s');
      const outside = await stats();
      console.log('outside gate', mobile, outside.v, outside.farewell);
      assert.ok(outside.v[1] > 16.25 && outside.v[1] <= 16.5);
      await p.waitForFunction(
        () =>
          JSON.parse(document.querySelector('canvas').dataset.stats).goodbye?.every(
            (a) => a.stage === 'wag' || a.stage === 'wait',
          ),
        null,
        { timeout: 10000 },
      );
      await shot('boundary-gate');
      await click(p.getByRole('button', { name: '走回園區' }));
      await hint.waitFor({ state: 'detached', timeout: 3000 });
      await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] < 11);
      assert.deepEqual(errors, []);
      await p.close();
      console.log('boundary PASS', mobile);
    }
  } finally {
    await b.close();
  }
})();
