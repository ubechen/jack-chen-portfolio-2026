const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = new URL(process.env.SITE || 'http://127.0.0.1:4201/');
const folder = 'previews.local/p3/';
fs.mkdirSync(folder, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    p.setDefaultTimeout(70000);
    const errors = [],
      writes = [],
      vision = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.on('request', (r) => {
      // The public Christmas tree polls its read-only list via POST.
      if (r.method() !== 'GET') {
        const path = new URL(r.url()).pathname;
        const listOnly =
          r.method() === 'POST' &&
          path === '/rest/v1/rpc/sky_cards' &&
          r.postData() === JSON.stringify({ p_action: 'list' });
        if (!listOnly) writes.push([r.method(), path, r.postDataBuffer()?.length]);
      }
      if (r.url().includes('/vision/')) vision.push(r.url());
    });
    await p.route('**/*', (r) =>
      r
        .request()
        .url()
        .startsWith(root.origin + '/')
        ? r.continue()
        : r.abort(),
    );
    await p.addInitScript(() => {
      localStorage.setItem('campus-sound', 'off');
      localStorage.setItem('campus-lighting', 'day');
      // Provide a local fixture instead of opening the operator's webcam.
      navigator.mediaDevices.getUserMedia = async () => {
        const img = new Image();
        img.src = new URL('portrait-jack.webp', location.href).href;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 640;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 640, 640);
        const stream = canvas.captureStream(5);
        window.track = stream.getTracks()[0];
        window.fake = canvas;
        setTimeout(() => ctx.drawImage(img, 0, 0, 640, 640), 100);
        return stream;
      };
    });
    const shot = async (name) => {
      await p.waitForTimeout(430);
      await p.screenshot({ path: folder + name + '.jpg', quality: 91 });
    };
    const click = (name) => p.getByRole('button', { name, exact: true }).first().click();
    try {
      await p.goto(new URL('?measure&intro', root).href, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('[data-render-mode=ready]');
      await click('自己逛');
      await click('角色檢視');
      await click('照片試配');
      await p.locator('.cp-face-lab').waitFor();
      assert.equal(vision.length, 0);
      assert.match(await p.locator('.cp-face-lab [role=status]').textContent(), /實驗版/);
      const input = p.locator('.cp-face-lab input[type=file]');
      const message = p.locator('.cp-face-lab [role=status]');
      const upload = async (file) => {
        await input.setInputFiles(file);
        await p.locator('.cp-face-lab fieldset:enabled').waitFor();
        console.log(await message.textContent());
      };
      await upload('public/portrait-jack.webp');
      assert.match(await message.textContent(), /已按照片/);
      await p.getByRole('combobox', { name: '眼鏡' }).selectOption('on');
      await shot('face');
      await click('套用造型');
      await click('鼠尾草綠');
      const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('campus-visitor-v3')));
      assert.deepEqual(Object.keys(saved).sort(), ['name', 'palette', 'style']);
      await click('照片試配');
      const pair = await p.evaluate(async () => {
        const img = new Image();
        img.src = new URL('portrait-jack.webp', location.href).href;
        await img.decode();
        const frame = document.createElement('canvas');
        frame.width = 960;
        frame.height = 480;
        const ctx = frame.getContext('2d');
        for (const x of [0, 480]) ctx.drawImage(img, x, 0, 480, 480);
        return frame.toDataURL().split(',')[1];
      });
      await upload({ name: 'pair.png', mimeType: 'image/png', buffer: Buffer.from(pair, 'base64') });
      assert.match(await message.textContent(), /多張/);
      await upload('public/campus/arrival-day.webp');
      assert.match(await message.textContent(), /找不到/);
      await click('自拍');
      await p.waitForFunction(() => window.track?.readyState === 'live');
      await click('關閉鏡頭');
      assert.equal(await p.evaluate(() => window.track.readyState), 'ended');
      await click('自拍');
      await click('拍照試配');
      await p.locator('.cp-face-lab fieldset:enabled').waitFor();
      assert.equal(await p.evaluate(() => window.track.readyState), 'ended');
      assert.match(await message.textContent(), /已按照片/);
      await p.getByRole('combobox', { name: '眼鏡' }).selectOption('off');
      await click('取消');
      await click('照片試配');
      assert.equal(await p.getByRole('combobox', { name: '眼鏡' }).inputValue(), 'on');
      await click('取消');
      await click('女生');
      await p.setViewportSize({ width: 1240, height: 820 });
      await click('用照片試配臉型');
      await p.getByRole('combobox', { name: '臉型' }).selectOption('round');
      await shot('face-wide');
      await click('套用造型');
      await click('回園區');
      await p.getByTitle('園區導覽', { exact: true }).first().click();
      await p.locator('[data-station="bench"]').first().click();
      await click('略過移動');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).garage === 'detail',
      );
      await shot('bench');
      assert.deepEqual(writes, []);
      assert.deepEqual(errors, []);
      console.log('Portrait tests, browser camera stub, wardrobe privacy, garage walk passed');
    } catch (e) {
      await shot('error');
      console.log((await p.locator('body').innerText()).slice(0, 350));
      throw e;
    }
  } finally {
    await browser.close();
  }
})();
