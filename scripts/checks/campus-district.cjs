const { chromium } = require('playwright');
const assert = require('node:assert/strict');

// Run against a built site with SITE set to its local root. Hold the model
// until the paused guide has painted once to exercise the first-visit race.
const site = new URL(process.env.SITE || 'http://127.0.0.1:8096/');
site.searchParams.set('measure', '');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    for (const fail of [false, true]) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        reducedMotion: 'reduce',
      });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.addInitScript(() => localStorage.setItem('campus-sound', 'off'));
      let requests = 0, release;
      const gate = new Promise((resolve) => { release = resolve; });
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.origin !== site.origin && url.protocol !== 'data:') return route.abort();
        if (url.pathname.endsWith('/city/xinyi.glb')) {
          requests++;
          await gate;
          if (fail) return route.fulfill({ status: 404, body: 'missing' });
        }
        return route.continue();
      });
      const select = (name) => page.getByRole('button', { name, exact: true }).tap();
      const stats = () => page.locator('.campus canvas').first().evaluate((c) => JSON.parse(c.dataset.stats));
      const waitForPhase = (phase) => page.waitForFunction((target) =>
        JSON.parse(document.querySelector('.campus canvas').dataset.stats).district.phase === target, phase);
      await page.goto(site.href, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('[data-render-mode=ready]');
      await select('自己逛');
      await page.getByTitle('園區導覽', { exact: true }).tap();
      assert.equal(requests, 0, 'no district download during entry');
      await select('切換視角');
      await select('城市觀景台');
      await waitForPhase('loading');
      const credit = page.locator('.cp-aerial .cp-city-credit a[href$="sources.html"]');
      await credit.waitFor();
      const source = new URL(await credit.getAttribute('href'), site);
      const sources = await (await page.request.get(source.href)).text();
      assert.match(sources, /BAIMO LAB/);
      assert.match(sources, /ODbL 1.0/);
      for (const name of ['xinyi.geojson', 'xinyi-blocks.json']) {
        assert(sources.includes('href="' + name + '"'));
        const data = await (await page.request.get(new URL(name, source).href)).json();
        if (name.endsWith('.geojson')) assert.equal(data.type, 'FeatureCollection');
        else assert(data.roofs.length > 0 && data.trees.length > 0);
      }
      release();
      await waitForPhase(fail ? 'fallback' : 'ready');
      const portrait = (await stats()).district.triangles;
      assert.equal(portrait === 0, fail);
      await page.setViewportSize({ width: 1024, height: 650 });
      if (!fail) await page.waitForFunction((count) =>
        JSON.parse(document.querySelector('.campus canvas').dataset.stats).district.triangles > count, portrait);
      await select('直接前往城市觀景台');
      await page.waitForFunction(() => JSON.parse(document.querySelector('.campus canvas').dataset.stats).overlook);
      const state = await stats();
      assert.equal(state.district.phase, fail ? 'fallback' : 'ready');
      assert.equal(requests, 1);
      assert.deepEqual(errors, []);
      console.log('City guide, rotation and visit', state.district);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
