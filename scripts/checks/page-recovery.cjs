// Run against a production build served under its configured base path.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const site = new URL(process.env.SITE || 'http://127.0.0.1:4173/');

async function check(browser, asset, fault, options = {}) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const url = new URL('?test=keep#entry', site);
    const requests = [];
    let blocked = 0;
    let repaired = false;
    await page.addInitScript(({ offline, noGL }) => {
      if (offline) Object.defineProperty(navigator, 'onLine', { value: false });
      if (noGL) {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type.includes('webgl') ? null : get.call(this, type, ...args);
        };
      }
    }, options);
    await page.route('**/*', async (route) => {
      const request = route.request();
      const resource = new URL(request.url());
      if (resource.origin !== site.origin || request.method() !== 'GET') return route.abort();
      if (request.isNavigationRequest() && request.frame() === page.mainFrame()) {
        requests.push(resource);
        if (requests.length > 3) return route.abort();
      }
      if (
        !repaired &&
        resource.pathname.startsWith(site.pathname + 'assets/' + asset + '-') &&
        resource.pathname.endsWith('.js') &&
        (options.persistent || requests.length === 1)
      ) {
        blocked++;
        if (fault === 'network') return route.abort('failed');
        if (fault === 'missing') return route.fulfill({ status: 404, body: 'Not Found' });
        return route.fulfill({
          contentType: 'text/javascript',
          body: 'throw new TypeError(' + JSON.stringify(fault) + ');',
        });
      }
      return route.continue();
    });

    await page.goto(url.href, { waitUntil: 'commit' });
    const notice = page.locator('#page-recovery');
    if (options.navigate) {
      // After a deployment, a running tab may still request the old lazy chunk.
      await page.locator('[data-render-mode="static"] .cp-fallback a').click();
      await page.waitForURL(
        (url) => url.pathname.replace(/\/$/, '').endsWith('/about') && !url.searchParams.has('_pageRetry'),
      );
      await page.locator('#about-title').waitFor();
      await page.locator('#loader-wrapper').waitFor({ state: 'hidden' });
      assert(blocked > 0);
      assert(!(await notice.isVisible()));
      // A static server may redirect /about to /about/.
      assert.equal(new Set(requests.slice(1).map((u) => u.searchParams.get('_pageRetry'))).size, 1);
      assert(requests[1].searchParams.has('_pageRetry'));
      return;
    }
    const expected = options.offline || options.exception || options.noGL ? 1 : 2;
    if (options.persistent || options.offline || options.exception) {
      await notice.getByText(options.offline ? '目前沒有網路連線' : '頁面暫時無法載入').waitFor();
      await page.waitForTimeout(750);
      assert.equal(requests.length, expected);
      assert(
        !/Unexpected Application Error|TypeError|Importing a module/.test(
          await page.locator('body').innerText(),
        ),
      );
      assert.equal(
        await notice.locator('a').getAttribute('href'),
        site.pathname + 'Resume_Tai-Yun_Chen_Jack_tw.pdf',
      );
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (options.capture) await page.screenshot({ path: options.capture });
      assert(blocked > 0);
      if (!options.recover) return;
      repaired = true;
      await notice.getByRole('button', { name: '重新載入' }).click();
    }
    await page
      .locator(options.noGL ? '[data-render-mode="static"]' : '[data-render-mode="ready"]')
      .waitFor({ timeout: 60000 });
    if (!options.noGL) await page.locator('.cp-welcome').getByText('自己逛').waitFor();
    assert(!(await notice.isVisible()));
    assert.equal(page.url(), url.href);
    assert.equal(requests.length, expected + Number(repaired));
    for (const retry of requests.slice(1)) {
      assert(retry.searchParams.has('_pageRetry'));
      assert.equal(retry.searchParams.get('test'), 'keep');
    }
    if (!options.noGL) assert(blocked > 0);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = process.env.BROWSER === 'webkit'
    ? await webkit.launch()
    : await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const cases = [
      ['Campus', 'network'],
      [
        'Campus',
        'Importing a module script failed.',
        { persistent: true, recover: true, capture: process.env.CAPTURE },
      ],
      ['app', 'missing'],
      ['app', 'network', { persistent: true }],
      ['engine', 'network'],
      ['Campus', 'network', { offline: true }],
      ['Campus', 'Unrelated runtime error', { exception: true }],
      ['none', 'none', { noGL: true }],
      ['About', 'missing', { noGL: true, navigate: true }],
    ];
    for (const test of cases) {
      console.log('Testing', ...test);
      await check(browser, ...test);
    }
    console.log('Passed', cases.length, 'page recovery checks');
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
