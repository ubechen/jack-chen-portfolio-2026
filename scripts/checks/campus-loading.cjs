const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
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
      await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview', {
        waitUntil: 'domcontentloaded',
      });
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
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
