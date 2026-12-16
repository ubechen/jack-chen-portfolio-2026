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
      await p.addInitScript(() => {
        window.hr = 8;
        Date.prototype.getHours = function () {
          return window.hr;
        };
        window.audio = [];
        window.notes = 0;
        window.AudioContext = class extends AudioContext {
          constructor() {
            super();
            window.audio.push(this);
          }
          createOscillator() {
            window.notes++;
            return super.createOscillator();
          }
        };
      });
      await p.reload();
      await p.waitForSelector('[data-render-mode=ready]');
      const click = async (title) => {
        const node = p.getByTitle(title, { exact: true });
        if (mobile) await node.tap();
        else await node.click();
      };
      const mode = async (night) =>
        p.waitForFunction(
          (dark) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).night === dark,
          night,
        );
      const change = (hour) =>
        p.evaluate((h) => {
          window.hr = h;
          window.dispatchEvent(new Event('focus'));
        }, hour);
      const shot = async (name) => {
        await p.waitForTimeout(400);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          quality: 93,
          scale: 'css',
        });
      };
      const toggle = p.locator('[data-audio-toggle]');
      assert.equal(await p.evaluate(() => audio.length), 1);
      const running = await p.evaluate(() => audio[0].state === 'running');
      assert.equal(await toggle.getAttribute('aria-pressed'), String(running));
      await mode(false);
      await shot('welcome');
      await click('日夜設定');
      await shot('clock');
      await p.waitForFunction(() => audio.length === 1 && audio[0].state === 'running' && window.notes >= 1);
      await p.keyboard.press('Escape');
      await change(18);
      await mode(true);
      await change(5);
      await mode(true);
      await change(6);
      await mode(false);
      await click('日夜設定');
      await click('切換夜晚');
      await mode(true);
      await change(12);
      await p.waitForTimeout(260);
      assert.ok(await p.evaluate(() => JSON.parse(document.querySelector('canvas').dataset.stats).night));
      await click('關閉音效');
      await p.waitForFunction(() => audio[0].state === 'suspended');
      await p.reload();
      await p.waitForSelector('[data-render-mode=ready]');
      await mode(true);
      assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
      await click('日夜設定');
      await click('切換跟隨時間');
      await mode(false);
      await click('開啟音效');
      await p.waitForFunction(() => audio.length === 1 && audio[0].state === 'running');
      await click('角色裝扮與檢視');
      await p.waitForSelector('[data-mode=inspect]');
      await p.keyboard.press('Escape');
      await p.getByRole('button', { name: '認識 Jack', exact: true }).click();
      await shot('profile');
      console.log('auto day/night, manual override, mute, audio after gesture and studio passed', mobile);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
