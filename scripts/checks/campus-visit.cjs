const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: mobile ? 2 : 1,
        isMobile: mobile,
        hasTouch: mobile,
        acceptDownloads: true,
      });
      const errors = [];
      p.setDefaultTimeout(30000);
      p.on('pageerror', (e) => {
        console.log(e);
        errors.push(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 190));
      });
      await p.addInitScript((mobile) => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem(
          'campus-visitor-v3',
          JSON.stringify({
            style: mobile ? 'female' : 'male',
            name: 'Henry',
            palette: mobile ? 'sage' : 'cream',
          }),
        );
        const original = AudioBufferSourceNode.prototype.start;
        window.releases = 0;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (this.buffer?.duration < 0.1) window.releases++;
          return original.apply(this, args);
        };
      }, mobile);
      const wait = (n) => p.waitForTimeout(n);
      const click = (l) => (mobile ? l.tap() : l.click());
      const btn = (name) => click(p.getByRole('button', { name, exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const title = (s) => click(p.getByTitle(s, { exact: true }));
      async function shot(id, ms = 300) {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + id + '.jpg',
          quality: 92,
          scale: 'css',
        });
        console.log(mobile, id);
      }
      const go = async (id) => {
        await title('園區導覽');
        if (id === 'media') await shot('lab-map');
        await click(p.locator('[data-station="' + id + '"]'));
        if (await p.locator('button:has-text("略過移動")').count()) await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(530);
      };
      const open = () => click(p.locator('.cp-arrival'));
      const close = () => click(p.locator('.cp-panel .cp-close'));
      const selfie = async (id) => {
        const start = await p.evaluate(() => window.releases);
        const initial = (await stats()).frame;
        await title('訪客自拍');
        if (id === 'gate') {
          await shot('pickup', 490);
          await shot('lifting', 370);
          await shot('phone-' + id, 515);
        } else await shot('phone-' + id, 1610);
        await p.locator('.cp-selfie').waitFor();
        await shot('selfie-' + id);
        const data = await p
          .locator('.cp-selfie')
          .evaluate((i) => [i.naturalWidth, i.naturalHeight, i.src.slice(0, 22)]);
        assert.deepEqual(data, [960, 1200, 'data:image/png;base64,']);
        assert.equal(await p.evaluate(() => window.releases), start + 3);
        const download = p.waitForEvent('download');
        await click(p.getByRole('link', { name: '儲存自拍' }));
        const file = await download;
        const date = await p.evaluate(() => new Date().toLocaleDateString('sv-SE').replaceAll('-', ''));
        assert.equal(file.suggestedFilename(), "Jack's-Product-Campus-Selfie_" + date + '.png');
        assert.equal(await file.failure(), null);
        await file.saveAs('previews.local/campus/' + (mobile ? 'm-' : 'd-') + 'portrait-' + id + '.png');
        await close();
        await wait(260);
        assert.deepEqual((await stats()).frame, initial);
      };
      try {
        await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
        await p.waitForSelector('[data-render-mode=ready]');
        await btn('自己逛');
        await shot('visit', 870);
        assert.equal(await p.locator('.cp-name').count(), 0);
        await selfie('gate');
        await go('media');
        await shot('play-lab');
        await open();
        await shot('lab-panel');
        await close();
        await go('bike');
        await shot('rack-new');
        await go('terrace');
        await shot('collection');
        await selfie('terrace');
        await go('booth');
        await open();
        const count = await p.evaluate(() => window.releases);
        await btn('虛擬人物合照');
        await p.getByAltText('園區紀念卡').waitFor();
        assert.equal(await p.evaluate(() => window.releases), count + 3);
        await close();
        await go('cafe');
        await open();
        await btn('冰飲');
        await shot('cold-menu');
        assert.equal(await p.locator('.cp-panel').getByText('問問 Jack').count(), 0);
        await btn('拿鐵');
        await p.waitForSelector('[data-activity=coffee]');
        await shot('cold-mug', 800);
        await p.waitForSelector('.cp-talk[data-speaker="Henry"]');
        await shot('thanks', 160);
        await p.waitForSelector('[data-activity=sit]');
        await shot('on-ice', 1450);
        assert.equal((await stats()).temperature, 'iced');
        assert.deepEqual(errors, []);
      } catch (e) {
        console.log(e);
        await shot('failure', 0);
        console.log((await p.locator('body').innerText()).slice(0, 390));
        process.exitCode = 1;
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
