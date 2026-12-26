const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const url = new URL(process.env.SITE || 'http://127.0.0.1:4201/');
url.search = '?measure&intro';
const out = 'previews.local/p2/';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-unsafe-swiftshader'],
  });
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    timezoneId: 'Asia/Taipei',
    hasTouch: true,
    isMobile: true,
    acceptDownloads: true,
  });
  const errors = [];
  p.on('pageerror', (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  p.setDefaultTimeout(55000);
  const shot = (name) => p.screenshot({ path: out + name + '.jpg', quality: 90 });
  const btn = (name) => p.getByRole('button', { name, exact: true }).first().click();
  const title = (name) => p.getByTitle(name, { exact: true }).first().click();
  const stats = () =>
    p
      .locator('.campus canvas')
      .first()
      .evaluate((c) => JSON.parse(c.dataset.stats));
  async function until(f) {
    await p.waitForFunction(
      '(()=>{const raw=document.querySelector(".campus canvas")?.dataset.stats;return raw && (' +
        f.toString() +
        ')(JSON.parse(raw))})()',
    );
  }
  async function hour(m) {
    await title('日夜設定');
    await p.getByRole('slider').evaluate((el, m) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, m);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }, m);
    await p.waitForFunction(
      (m) =>
        Math.abs(JSON.parse(document.querySelector('.campus canvas').dataset.stats).hour * 60 - m) < 0.01,
      m,
    );
    await p.keyboard.press('Escape');
  }
  async function go(id) {
    await title('園區導覽');
    await p.locator('[data-station="' + id + '"]').click();
    await btn('略過移動');
    await p.waitForTimeout(850);
  }
  try {
    await p.route('**/*', (r) =>
      r
        .request()
        .url()
        .startsWith(url.origin + '/')
        ? r.continue()
        : r.abort(),
    );
    await p.addInitScript(() => {
      localStorage.setItem('campus-lighting', 'custom');
      localStorage.setItem('campus-minute', '600');
      localStorage.setItem('campus-sound', 'off');
    });
    await p.goto(url.href, { waitUntil: 'domcontentloaded' });
    await btn('自己逛');
    await go('bike');
    const panel = () => p.locator('.cp-arrival').first().click();
    await panel();
    await shot('stroll-menu');
    await btn('推嬰兒車導覽');
    await until((s) => s.pushing && s.family.position[2] > -7);
    await shot('stroll');
    assert((await stats()).family.roll.every((r) => Math.abs(r) > 1));
    await btn('結束散步');
    await until((s) => !s.pushing && s.family.state === 'parked');
    assert.deepEqual((await stats()).family.position, [-1.76, 0, -9.1]);
    console.log('mobile departure, wheels, early return PASS');
    await hour(720);
    await panel();
    assert(await p.getByRole('button', { name: '推嬰兒車導覽' }).isDisabled());
    await shot('nap');
    await p.keyboard.press('Escape');
    await hour(960);
    await panel();
    await btn('推嬰兒車導覽');
    await until((s) => s.pushing && s.family.position[2] > -8);
    await hour(1260);
    await until((s) => !s.pushing && s.family.state === 'home');
    await panel();
    assert(await p.getByRole('button', { name: '推嬰兒車導覽' }).isDisabled());
    await p.keyboard.press('Escape');
    console.log('nap + night pickup PASS');
    await hour(540);
    await until((s) => s.leisure === 'feed' && s.feeding.served.includes(540));
    await shot('breakfast');
    await go('studio');
    await until((s) => s.leisure !== 'feed' && !s.strollerReason);
    await hour(541);
    await hour(540);
    assert.deepEqual((await stats()).feeding.served, [540]);
    assert.equal((await stats()).feeding.pending, undefined);
    console.log('morning return, feeding, guest navigation and rewind PASS');
    await p.setViewportSize({ width: 1190, height: 780 });
    await hour(970);
    await go('bike');
    await panel();
    await btn('推嬰兒車導覽');
    await until((s) => s.pushing && s.stopIndex === 1);
    await hour(990);
    await until((s) => s.pushing && s.feeding.pending === 990);
    await until((s) => s.pushing && s.stopIndex === 3);
    await shot('tour-cafe');
    await until((s) => s.pushing && s.stopIndex === 6);
    await shot('tour-studio');
    await until((s) => s.pushing && s.stopIndex === 10);
    await until((s) => !s.pushing && s.family.state === 'parked');
    assert.deepEqual((await stats()).family.position, [-1.76, 0, -9.1]);
    await until((s) => s.leisure === 'feed' && s.feeding.served.includes(990));
    console.log('full walk and deferred 16:30 feeding PASS');
    assert.deepEqual(errors, []);
  } catch (e) {
    await shot('error');
    console.log(
      (await p.locator('body').innerText()).slice(-450),
      JSON.stringify(await stats()).slice(0, 710),
    );
    throw e;
  } finally {
    await browser.close();
  }
})();
