const { chromium } = require('playwright'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
const prefix = process.argv[2] || 'after';
const url = (process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure';
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const results = [];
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
      await p.addInitScript(() => {
        const proto = WebGL2RenderingContext.prototype,
          clear = proto.clear;
        window.samples = [];
        window.loss = 0;
        document.addEventListener('webglcontextlost', () => window.loss++, true);
        proto.clear = function (...args) {
          if (this.canvas.classList.contains('cp-canvas') || this.canvas.matches('.campus canvas'))
            window.samples.push(performance.now());
          return clear.apply(this, args);
        };
      });
      await p.goto(url, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('[data-render-mode=ready]');
      await p.waitForTimeout(1400);
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const mark = () => p.evaluate(() => (window.samples = []));
      const report = async (mode) => {
        const data = await p.evaluate(() => {
          const f = window.samples,
            d = f
              .slice(1)
              .map((t, i) => t - f[i])
              .sort((a, b) => a - b),
            ms = f.at(-1) - f[0];
          return {
            ms: Math.round(ms),
            fps: +((1000 * (f.length - 1)) / ms).toFixed(1),
            p95: +d[Math.floor(d.length * 0.95)].toFixed(1),
            max: Math.round(d.at(-1)),
            long: d.filter((x) => x > 50).length,
            stalls: f
              .slice(1)
              .flatMap((t, i) => (t - f[i] > 50 ? [[Math.round(f[i] - f[0]), Math.round(t - f[i])]] : [])),
            loss: window.loss,
          };
        });
        results.push({ mobile, mode, ...data, stats: await stats() });
        console.log(mobile ? 'phone' : 'desktop', mode, JSON.stringify(data));
      };
      await p.getByRole('button', { name: '選專案', exact: true }).click();
      await p.locator('.cp-guide-list button').filter({ hasText: 'MoldMage' }).click();
      await mark();
      await p.waitForSelector('[data-near=moldmage]', { timeout: 20000 });
      await p.waitForTimeout(300);
      await report('guide');
      await p.getByTitle('回入口', { exact: true }).click();
      await p.waitForTimeout(700);
      await p.getByRole('button', { name: '自己逛', exact: true }).click();
      await p.waitForTimeout(600);
      await mark();
      for (const key of ['w', 's', 'w', 's', 'w', 's', 'w', 's']) {
        await p.keyboard.down(key);
        await p.waitForTimeout(1500);
        await p.keyboard.up(key);
      }
      await report('walk');
      assert.deepEqual(errors, []);
      await p.close();
      fs.writeFileSync('previews.local/campus/motion-' + prefix + '.json', JSON.stringify(results, null, 2));
    }
  } finally {
    await b.close();
  }
})();
