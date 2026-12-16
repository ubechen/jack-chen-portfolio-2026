const { chromium } = require('playwright'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const prefix = 'previews.local/campus/' + (mobile ? 'm-' : 'd-');
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: 2,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      p.setDefaultTimeout(12000);
      if (mobile)
        await p.addInitScript(() =>
          localStorage.setItem(
            'campus-visitor-v2',
            JSON.stringify({ style: 'female', coat: '#829f85', pack: '#7e5067', name: 'Alex' }),
          ),
        );
      await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview');
      await p.waitForSelector('[data-render-mode=ready]');
      const btn = (name) => p.getByRole('button', { name, exact: true }).click();
      const shot = async (name) => {
        await p.waitForTimeout(320);
        await p.screenshot({ path: prefix + name + '.jpg', quality: 93, scale: 'css' });
      };
      await p.getByTitle('園區導覽', { exact: true }).click();
      await btn('拍貼機');
      await btn('略過移動');
      await p.waitForSelector('[data-near=booth]');
      await p.locator('.cp-prompt button').click();
      await btn(mobile ? 'AI 實驗室' : '入口拱門');
      const stamps = p.locator('.cp-seals input');
      assert.equal(await stamps.count(), 7);
      for (const el of await stamps.all()) await el.check();
      await shot('stamps');
      await btn('虛擬人物合照');
      const a = p.locator('a[download]');
      await a.waitFor();
      await shot('postcard');
      const download = p.waitForEvent('download');
      await a.click();
      await (await download).saveAs(prefix + 'postcard.png');
      const bytes = fs.readFileSync(prefix + 'postcard.png');
      assert.equal(bytes.readUInt32BE(16), 1600);
      assert.equal(bytes.readUInt32BE(20), 1160);
      await btn('重新製作');
      await btn('咖啡庭院');
      for (const el of (await stamps.all()).slice(3)) await el.uncheck();
      await btn('虛擬人物合照');
      await a.waitFor();
      await shot('pair');
      await p.keyboard.press('Escape');
      await p.locator('.cp-prompt button').waitFor();
      assert.deepEqual(errors, []);
      console.log(prefix, '7 and 3 stamps, export, return PASS');
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
