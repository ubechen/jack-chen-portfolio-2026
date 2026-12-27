// Exercise the built site, including the Pages base path and Vite's preload helper.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const site = new URL(process.env.SITE || 'http://127.0.0.1:4173/');

async function check(browser, mode) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const url = new URL(mode === 'lazy' ? 'studio/?test=keep#entry' : '?test=keep#entry', site);
    const docs = [], sheets = [], errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(mode => {
      if (mode === 'hidden') Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      if (mode === 'offline') Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });
      // The static fallback signals that React and the engine have started.
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.includes('webgl') ? null : get.call(this, type, ...args);
      };
    }, mode);
    await page.route('**/*', route => {
      const request = route.request();
      const resource = new URL(request.url());
      if (resource.origin !== site.origin || request.method() !== 'GET') return route.abort();
      if (request.isNavigationRequest()) {
        docs.push(resource);
        if (docs.length > 2) return route.abort();
      }
      const target = mode === 'lazy' ? 'Studio-' : 'exhibit-';
      if (resource.pathname.startsWith(site.pathname + 'assets/' + target) && resource.pathname.endsWith('.css')) {
        sheets.push(resource);
        if (mode === 'persistent' || sheets.length === 1) return route.fulfill({ status: 404, body: 'Not Found' });
      }
      return route.continue();
    });

    await page.goto(url.href, { waitUntil: 'commit' });
    if (mode === 'hidden' || mode === 'offline') {
      if (mode === 'offline') await page.getByText('目前沒有網路連線').waitFor();
      else await page.locator('[data-render-mode="static"]').waitFor();
      assert.equal(sheets.length, 1);
      assert.equal(docs.length, 1);
      await page.evaluate(() => {
        delete document.hidden;
        delete navigator.onLine;
        window.dispatchEvent(new Event('online'));
        document.dispatchEvent(new Event('visibilitychange'));
        window.dispatchEvent(new Event('pageshow'));
      });
    }
    if (mode === 'persistent') {
      await page.getByText('頁面暫時無法載入').waitFor();
      await page.waitForTimeout(500);
      assert.equal(sheets.length, 4);
    } else {
      await page.locator(mode === 'lazy' ? '.ws-page' : '[data-render-mode="static"]').waitFor();
      if (mode !== 'offline') {
        await page.waitForFunction(() => document.querySelector('link[data-style-retry]')?.sheet != null);
        assert(sheets[1].searchParams.has('retry'));
      }
      assert.equal(sheets.length, 2);
      assert.equal(page.url(), url.href);
      assert.equal(await page.locator('#page-recovery').count(), 0);
    }
    assert.equal(docs.length, ['persistent', 'offline'].includes(mode) ? 2 : 1);
    assert.doesNotMatch(await page.locator('body').innerText(), /Unexpected Application Error|Unable to preload CSS/);
    assert.deepEqual(errors, []);
    console.log(mode, 'documents', docs.length, 'stylesheet requests', sheets.length);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = process.env.BROWSER === 'webkit' ? await webkit.launch() : await chromium.launch({ channel: 'chrome' });
  try {
    const request = (await browser.newContext()).request;
    for (const hash of ['CFBXqovW', '_xBgvlYT', 'B73qzhn_']) {
      const response = await request.get(new URL('assets/exhibit-' + hash + '.css', site).href);
      assert.equal(response.status(), 200);
      assert.match(response.headers()['content-type'], /text\/css/);
      assert.match(await response.text(), /\.exhibit-page\b/);
    }
    const html = await (await request.get(site.href)).text();
    assert.match(html, /vite:preloadError[\s\S]*<link [^>]*assets\/exhibit-[\w-]+\.css/);
    for (const mode of ['hidden', 'offline', 'lazy', 'persistent']) await check(browser, mode);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
