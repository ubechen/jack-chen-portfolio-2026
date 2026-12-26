const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = process.env.BROWSER === 'webkit'
    ? await webkit.launch()
    : await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        hasTouch: mobile,
        isMobile: mobile,
      });
      let finish;
      const hold = new Promise((resolve) => (finish = resolve));
      await p.route('**/campus/jack.glb', async (route) => {
        await hold;
        await route.continue();
      });
      // Check the original document too. A late script can hide a loader after first paint.
      const legacyRequests = [];
      p.on('request', (request) => {
        if (new URL(request.url()).pathname.endsWith('/Jack_Loading.webp')) legacyRequests.push(request.url());
      });
      const response = await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview', {
        waitUntil: 'domcontentloaded',
      });
      assert.doesNotMatch(await response.text(), /loader-wrapper|Jack_Loading\.webp/i);
      await p.locator('[data-render-mode="loading"] .cp-progress [role="status"]').waitFor();
      await p.locator('.cp-fallback .cp-row').waitFor();
      await p.evaluate(() => document.fonts.ready);
      const result = await p.evaluate(() => {
        const panel = document.querySelector('.cp-fallback').getBoundingClientRect();
        const [a, b] = [...document.querySelectorAll('.cp-fallback .cp-row > *')].map((x) =>
          x.getBoundingClientRect(),
        );
        return {
          left: a.left - panel.left,
          right: panel.right - b.right,
          widthDiff: a.width - b.width,
          heightDiff: a.height - b.height,
          offset: a.top - b.top,
          gap: b.left - a.right,
        };
      });
      console.log(mobile, result);
      assert.ok(
        Math.abs(result.left - result.right) < 1 &&
          Math.abs(result.widthDiff) < 1 &&
          !result.heightDiff &&
          !result.offset &&
          result.gap > 0,
      );
      await p.screenshot({
        path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + 'loading.jpg',
        scale: 'css',
        quality: 91,
      });
      finish();
      await p.waitForSelector('[data-render-mode=ready]');
      assert.deepEqual(legacyRequests, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
