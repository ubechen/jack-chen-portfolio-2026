// Use with the local Vite preview. Only the disposable browser context receives a wish.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const site = (process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure';
async function check(browser, mobile) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: mobile ? 2 : 1,
    timezoneId: 'Asia/Taipei',
    reducedMotion: 'no-preference',
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.setDefaultTimeout(45000);
  await page.addInitScript(() => {
    if (localStorage.getItem('campus-christmas-v1') !== null) return;
    localStorage.setItem('campus-sound', 'off');
    localStorage.setItem('campus-lighting', 'custom');
    localStorage.setItem('campus-minute', '1259');
    const today = new Date();
    localStorage.setItem(
      'campus-christmas-v1',
      JSON.stringify({ enabled: true, month: today.getMonth(), year: today.getFullYear() }),
    );
  });
  const canvas = page.locator('.campus canvas');
  const stats = () => canvas.evaluate((c) => JSON.parse(c.dataset.stats));
  const waitFor = async (key, value) =>
    page.waitForFunction(
      ([key, value]) => {
        const data = document.querySelector('.campus canvas')?.dataset.stats;
        return data && key.split('.').reduce((item, k) => item?.[k], JSON.parse(data)) === value;
      },
      [key, value],
    );
  const tap = (locator) => (mobile ? locator.tap() : locator.click());
  const btn = (name) => tap(page.getByRole('button', { name, exact: true }));
  const toggle = (name) => tap(page.getByRole('switch', { name, exact: true }));
  const shot = (name) =>
    page.screenshot({
      path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-holiday-' + name + '.jpg',
      quality: 94,
      scale: 'css',
    });
  const clock = async (minute) => {
    await tap(page.getByTitle('日夜設定', { exact: true }));
    await page.locator('#cp-time-of-day').fill(String(minute));
    await page.keyboard.press('Escape');
    await page.waitForFunction(
      (n) =>
        Math.abs(JSON.parse(document.querySelector('.campus canvas').dataset.stats).hour * 60 - n) < 0.01,
      minute,
    );
  };
  const panel = () => btn('聖誕佈置與許願卡');
  await page.goto(site);
  await waitFor('intro', 1);
  await btn('自己逛');
  await page.waitForTimeout(1200);
  const tools = await page.locator('.cp-tools').boundingBox(),
    info = await page.locator('.cp-info').boundingBox();
  assert(info.x + info.width < tools.x);
  await panel();
  await btn('聖誕音樂');
  assert.equal(await page.getByRole('button', { name: '園區配樂' }).getAttribute('aria-pressed'), 'false');
  await page.waitForFunction(
    () =>
      localStorage.getItem('campus-sound') === 'on' &&
      JSON.parse(localStorage.getItem('campus-christmas-v1')).music,
  );
  await page.getByTitle('關閉音效', { exact: true }).waitFor({ state: 'attached' });
  const field = page.locator('#cp-wish');
  const wish = '願每個人都有美好的一年';
  await field.fill(wish);
  await shot('card');
  await btn('掛上聖誕樹');
  await waitFor('christmas.card', true);
  await page.waitForFunction(() => {
    const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
    return Math.hypot(s.v[0] - 1.87, s.v[1] - 3.96) < 0.11;
  });
  await page.waitForTimeout(920);
  const state = await stats();
  assert(state.christmas.visible);
  const prompt = page.locator('.cp-arrival').filter({ hasText: '開啟 聖誕許願樹' });
  await prompt.waitFor();
  await shot('tree');
  await tap(prompt);
  await field.waitFor();
  await btn('關閉');
  if (!mobile) {
    await page.keyboard.press('e');
    await field.waitFor();
    await btn('關閉');
  }
  const [x, y] = state.christmas.ndc;
  const box = await canvas.boundingBox();
  const point = [box.x + (box.width * (1 + x)) / 2, box.y + (box.height * (1 - y)) / 2];
  if (mobile) await page.touchscreen.tap(...point);
  else await page.mouse.click(...point);
  await field.waitFor();
  assert.equal(await field.inputValue(), wish);
  const checkRegularMusic = async (muted) => {
    const festive = page.getByRole('button', { name: '聖誕音樂' });
    assert.equal(await festive.getAttribute('aria-pressed'), 'false');
    assert(await festive.isDisabled());
    assert.equal(await page.getByRole('button', { name: '園區配樂' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-audio-toggle]').getAttribute('aria-pressed'), String(!muted));
    const prefs = await page.evaluate(() => ({
      music: JSON.parse(localStorage.getItem('campus-christmas-v1')).music,
      sound: localStorage.getItem('campus-sound'),
    }));
    assert.deepEqual(prefs, { music: false, sound: muted ? 'off' : 'on' });
  };
  await toggle('聖誕佈置');
  await checkRegularMusic(false);
  await toggle('聖誕佈置');
  await btn('聖誕音樂');
  await btn('關閉');
  await tap(page.locator('[data-audio-toggle]'));
  await panel();
  await toggle('聖誕佈置');
  await checkRegularMusic(true);
  await btn('關閉');
  await waitFor('christmas.enabled', false);
  assert.equal((await stats()).christmas.card, false);
  assert.equal(await prompt.count(), 0);
  await shot('normal');
  await page.reload();
  await waitFor('christmas.enabled', false);
  await panel();
  await checkRegularMusic(true);
  await toggle('聖誕佈置');
  assert.equal(await page.getByRole('button', { name: '園區配樂' }).getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('[data-audio-toggle]').getAttribute('aria-pressed'), 'false');
  assert.equal(await field.inputValue(), wish);
  await field.fill('新年快樂');
  await btn('更新許願卡');
  await waitFor('christmas.card', true);
  await panel();
  assert.equal(await field.inputValue(), '新年快樂');
  await btn('取下卡片');
  await btn('關閉');
  await waitFor('christmas.card', false);
  if (!mobile) {
    await clock(1259);
    await waitFor('family.state', 'parked');
    assert.equal((await stats()).babySleeping, false);
    await clock(1260);
    await waitFor('family.state', 'pickup');
    const initial = await stats();
    assert(initial.family.mother && initial.babySleeping);
    await page.waitForFunction(
      () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).family.position[2] < -10,
    );
    const moved = await stats();
    assert.equal(moved.family.roll.length, 4);
    assert(moved.family.roll.every((n, i) => Math.abs(n - initial.family.roll[i]) > 1));
    await waitFor('family.state', 'home');
    assert((await stats()).family.sign);
    await clock(479);
    assert.equal((await stats()).family.state, 'home');
    await clock(480);
    await waitFor('family.state', 'return');
    assert((await stats()).family.mother);
    await waitFor('family.state', 'parked');
    assert.equal((await stats()).family.sign, false);
    for (const [minute, expected] of [
      [719, false],
      [720, true],
      [899, true],
      [900, false],
    ]) {
      await clock(minute);
      assert.equal((await stats()).babySleeping, expected);
    }
  }
  assert.deepEqual(errors, []);
  console.log(mobile ? 'mobile' : 'desktop', 'OK', state.draws, state.triangles);
  await page.close();
}
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    await check(browser, false);
    await check(browser, true);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
