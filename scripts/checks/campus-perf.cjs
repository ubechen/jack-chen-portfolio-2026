const { chromium } = require('playwright'),
  fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const mobile = process.argv.includes('--mobile');
    fs.mkdirSync('previews.local/campus', { recursive: true });
    const route = process.argv[2] || '',
      results = [];
    for (let run = 0; run < 3; run++) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: 2,
      });
      p.on('pageerror', (e) => console.error(e));
      await p.addInitScript(() => {
        const marks = (window.marks = { frames: [] });
        const gl = WebGL2RenderingContext.prototype,
          clear = gl.clear;
        gl.clear = function (...args) {
          if (
            this.canvas.clientWidth > 300 &&
            this.getParameter(this.FRAMEBUFFER_BINDING) === null &&
            window.sampling
          )
            marks.frames.push(performance.now());
          return clear.apply(this, args);
        };
        const tick = () => {
          const a = document.querySelector('a[href$="/resume"]');
          if (!marks.resume && a) {
            const r = a.getBoundingClientRect();
            if (a.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)))
              marks.resume = performance.now();
          }
          if (document.querySelector('[data-render-mode="ready"]')) marks.ready ??= performance.now();
          if (!marks.ready || !marks.resume) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      await p.goto('http://127.0.0.1:4186/jack-chen-portfolio-2026/' + route, {
        waitUntil: 'domcontentloaded',
      });
      await p.waitForFunction(() => window.marks.ready && window.marks.resume, null, { timeout: 90000 });
      const res = await p.evaluate(() => {
        const all = performance.getEntriesByType('resource');
        return {
          resume: Math.round(marks.resume),
          ready: Math.round(marks.ready),
          bytes: all.reduce((a, e) => a + e.transferSize, 0),
          files: all.map((e) => [e.name.split('?')[0].split('/').pop(), e.transferSize]),
        };
      });
      if (run === 2) {
        await p.getByRole('button', { name: '自己逛', exact: true }).first().click();
        await p.waitForTimeout(900);
        await p.evaluate(() => (window.sampling = true));
        for (const key of ['w', 's', 'w', 's', 'w', 's', 'w', 's', 'w', 's']) {
          await p.keyboard.down(key);
          await p.waitForTimeout(2000);
          await p.keyboard.up(key);
        }
        Object.assign(
          res,
          await p.evaluate(() => {
            window.sampling = false;
            const f = marks.frames,
              d = f
                .slice(1)
                .map((v, i) => v - f[i])
                .sort((a, b) => a - b);
            return {
              fps: ((f.length - 1) * 1000) / (f.at(-1) - f[0]),
              p95: d[Math.floor(d.length * 0.95)],
              n: f.length,
            };
          }),
        );
      }
      results.push(res);
      console.log({ ...res, files: undefined });
      await p.close();
      fs.writeFileSync(
        'previews.local/campus/' + (mobile ? 'phone-' : '') + (route || 'baseline') + '.json',
        JSON.stringify(results, null, 2),
      );
    }
  } finally {
    await b.close();
  }
})();
