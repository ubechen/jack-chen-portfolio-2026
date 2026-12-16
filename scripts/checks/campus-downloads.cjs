const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        isMobile: mobile,
        hasTouch: mobile,
        acceptDownloads: true,
        timezoneId: 'Asia/Taipei',
      });
      const press = (link) => (mobile ? link.tap() : link.click());
      const check = async (type, width, height) => {
        const a = p.locator('.cp-panel a[download]');
        await a.waitFor();
        const expected = (stamp) => "Jack's-Product-Campus-" + type + '_' + stamp + '.png';
        const today = await p.evaluate(() => new Date().toLocaleDateString('sv-SE').replaceAll('-', ''));
        assert.equal(await a.getAttribute('download'), expected(today));
        // Simulate a tab left open past midnight. The UTC date is still January 1st.
        if (mobile) await p.clock.setFixedTime(new Date('2027-01-01T16:05:00Z'));
        const [file] = await Promise.all([p.waitForEvent('download'), press(a)]);
        assert.equal(file.suggestedFilename(), expected(mobile ? '20270102' : today));
        const bytes = fs.readFileSync(await file.path());
        assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a');
        assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [width, height]);
        console.log(mobile ? 'mobile' : 'desktop', file.suggestedFilename(), width, height, 'PASS');
        await press(p.locator('.cp-panel .cp-close'));
      };
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      if (mobile) await p.clock.setFixedTime(new Date('2027-01-01T15:55:00Z'));
      await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview');
      await p.waitForSelector('[data-render-mode=ready]');
      await press(p.getByRole('button', { name: '自己逛', exact: true }));
      await press(p.getByTitle('訪客自拍', { exact: true }));
      await check('Selfie', 960, 1200);
      await press(p.getByTitle('園區導覽', { exact: true }));
      await press(p.locator('[data-station="booth"]'));
      await press(p.getByText('略過移動'));
      await p.waitForSelector('[data-near="booth"]');
      await press(p.locator('.cp-arrival'));
      await press(p.getByRole('button', { name: '虛擬人物合照' }));
      await check('Postcard', 1600, 1160);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
