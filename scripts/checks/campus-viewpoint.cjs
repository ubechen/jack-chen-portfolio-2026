const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const options = {
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      };
      const pressure = await b.newPage(options);
      await pressure.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type.includes('webgl') ? null : get.call(this, type, ...args);
        };
      });
      const shot = (page, name) =>
        page.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      await pressure.goto(site);
      await pressure.waitForSelector('[data-render-mode=static]');
      const row = pressure.locator('.cp-fallback .cp-row');
      assert.deepEqual(await row.locator(':scope > *').allTextContents(), ['關於我', '全部作品']);
      await shot(pressure, 'fallback-new');
      await row.getByRole('button', { name: '全部作品' }).click();
      await pressure.locator('.cp-list').waitFor();
      assert.equal(await pressure.locator('.cp-list>div').count(), 7);
      await pressure.locator('.cp-panel .cp-close').click();
      await row.getByRole('link', { name: '關於我' }).click();
      await pressure.waitForURL('**/about');
      await pressure.close();
      console.log('Fallback, about & directory', mobile);
      const p = await b.newPage(options);
      p.setDefaultTimeout(45000);
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
      });
      await p.goto(site + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const press = async (name) => {
        const btn = p.getByTitle(name, { exact: true });
        await (mobile ? btn.tap() : btn.click());
      };
      await p.getByText('自己逛').click();
      await p.waitForTimeout(550);
      const x = options.viewport.width / 2;
      const drag = async (button) => {
        await p.mouse.move(x - 102, 420);
        await p.mouse.down({ button });
        await p.mouse.move(x + 124, 515, { steps: 12 });
        await p.mouse.up({ button });
      };
      await drag('left');
      if (!mobile) await drag('middle');
      await p.mouse.wheel(0, -300);
      await p.waitForTimeout(450);
      await shot(p, 'orbit');
      const before = await stats();
      assert.ok(Math.abs(before.yaw) > 1 && before.zoom < 1);
      await press('重設視角');
      await p.waitForTimeout(450);
      const after = await stats();
      assert.deepEqual(before.frame, after.frame);
      assert.deepEqual(after.pan, [0, 0, 0]);
      assert.ok(after.rearView && after.zoom === 1 && Math.cos(after.yaw - after.dir) < -0.999);
      await shot(p, 'aligned');
      await drag('left');
      await p.keyboard.press('r');
      await p.waitForTimeout(200);
      assert.ok((await stats()).rearView);
      await press('園區導覽');
      await p.locator('[data-station="terrace"]').click();
      await p.getByText('略過移動').click();
      await p.locator('.cp-arrival').click();
      await p.waitForSelector('[data-activity=sit]');
      await p.waitForTimeout(780);
      await press('訪客自拍');
      await p.locator('.cp-selfie').waitFor();
      await shot(p, 'seated-selfie');
      await p.getByText('回園區', { exact: true }).click();
      assert.equal((await stats()).activity, 'sit');
      assert.deepEqual(errors, []);
      console.log('Reset position/heading, keyboard and seated photo', mobile);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
