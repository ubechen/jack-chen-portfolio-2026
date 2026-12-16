// Run against the local preview in an isolated Chrome context, with ?measure.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const site = (process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure';
async function check(browser, mobile) {
  const p = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: mobile ? 2 : 1,
    reducedMotion: 'no-preference',
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(45000);
  await p.addInitScript(() => {
    localStorage.setItem('campus-lighting', 'day');
    localStorage.setItem('campus-sound', 'off');
    const point = new URLSearchParams(location.search).get('tree');
    if (point)
      sessionStorage.setItem(
        'campus-visit-v1',
        JSON.stringify({
          v: point.split(',').map(Number),
          j: [-1, 9],
          vd: 0,
          jd: 0,
          yaw: 0,
          tilt: 0.43,
          zoom: 1,
        }),
      );
    const d = new Date();
    localStorage.setItem(
      'campus-christmas-v1',
      JSON.stringify({ enabled: true, year: d.getFullYear(), month: d.getMonth() }),
    );
  });
  const tap = (el) => (mobile ? el.tap() : el.click()),
    btn = (name) => tap(p.getByRole('button', { name, exact: true })),
    title = (name) => tap(p.getByTitle(name, { exact: true }));
  const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
  const shot = async (name, t = 0) => {
    if (t) await p.waitForTimeout(t);
    await p.screenshot({
      path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-view-' + name + '.jpg',
      quality: 94,
      scale: 'css',
    });
  };
  await p.goto(site);
  await p.waitForSelector('[data-render-mode=ready]');
  await btn('自己逛');
  const phase = (s) =>
    p.waitForFunction(
      (s) => JSON.parse(document.querySelector('.campus canvas').dataset.stats || '{}').bird?.phase === s,
      s,
    );
  await phase('landing');
  await phase('perched');
  const start = (await stats()).bird;
  assert.equal(start.y, 0);
  await phase('walking');
  await shot('bird', 1130);
  await phase('looking');
  const end = (await stats()).bird;
  assert(Math.hypot(start.x - end.x, start.z - end.z) > 1.2);
  await phase('departing');
  await p.waitForFunction(
    () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).bird.y > 1,
  );
  await phase('away');
  console.log(mobile ? 'mobile' : 'desktop', 'bird landed, walked and departed');
  await title('園區導覽');
  await tap(p.locator('[data-station=overlook]'));
  await btn('略過移動');
  await p.getByRole('button', { name: '回看拱門' }).waitFor();
  await shot('city', 1100);
  assert.deepEqual((await stats()).rooftopLights, [0, 0, 0, 0, 0]);
  if (!mobile) {
    await p.mouse.move(700, 510);
    await p.mouse.wheel(0, -510);
    await shot('zoom', 950);
    await p.mouse.down();
    await p.mouse.move(700, 428, { steps: 5 });
    await p.mouse.up();
    await shot('bridge', 720);
  }
  await title('日夜設定');
  await p.locator('#cp-time-of-day').fill('1260');
  await p.keyboard.press('Escape');
  await shot('night', 900);
  const lights = (await stats()).rooftopLights;
  assert.equal(lights.length, 5);
  assert(lights.some((x) => x > 0));
  if (!mobile) {
    // Approach from four sides on foot. The interaction also works after
    // reloading a saved visit without a target or camera-facing requirement.
    for (const [x, z, key, back] of [
      [0.36, 2.12, 'd', 'a'],
      [3, 3.64, 'w', 's'],
      [3, -1.64, 's', 'w'],
      [5.64, 1, 'a', 'd'],
    ]) {
      await p.goto(site + '&tree=' + x + ',' + z);
      await p.waitForSelector('[data-render-mode=ready]');
      const button = p.locator('.cp-arrival').filter({ hasText: '聖誕許願樹' });
      await button.waitFor();
      await p.keyboard.down(key);
      await p.waitForTimeout(520);
      await p.keyboard.up(key);
      await button.waitFor();
      await p.keyboard.down(back);
      await button.waitFor({ state: 'hidden', timeout: 9000 });
      await p.keyboard.up(back);
      await p.keyboard.down(key);
      await button.waitFor({ timeout: 9000 });
      await p.keyboard.up(key);
      console.log('tree approach', key, (await stats()).v);
    }
  }
  assert.deepEqual(errors, []);
  await p.close();
}
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) await check(b, mobile);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
