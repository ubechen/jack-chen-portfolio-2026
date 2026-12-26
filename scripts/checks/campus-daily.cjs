const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const url = new URL(process.env.SITE || 'http://127.0.0.1:4201/');
url.search = '?measure&intro';
const out = 'previews.local/p1/';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: [
      '--enable-unsafe-swiftshader',
      '--use-fake-device-for-media-stream',
      '--use-fake-ui-for-media-stream',
    ],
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
  p.setDefaultTimeout(30000);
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
      localStorage.setItem('campus-minute', '10');
      localStorage.setItem('campus-sound', 'off');
      window.streams = [];
      const capture = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async (opts) => {
        if (window.refuse) throw Error('denied');
        const s = await capture(opts);
        window.streams.push(s);
        return s;
      };
    });
    await p.clock.setFixedTime(new Date('2026-12-24T11:30:59+08:00'));
    await p.goto(url.href, { waitUntil: 'domcontentloaded' });
    await btn('自己逛');
    await until((s) => s.routines.cat.phase === 'sleep' && s.routines.dog.phase === 'sleep');
    assert.equal((await stats()).flightVisible, false);
    assert.equal((await stats()).deskTime, '11:30');
    await go('studio');
    await shot('clock-night');
    await p.clock.setFixedTime(new Date('2026-12-24T11:31:00+08:00'));
    await until((s) => s.deskTime === '11:31');
    await hour(720);
    await until((s) => s.flightVisible);
    assert.equal((await stats()).deskTime, '11:31');
    await shot('clock-day');
    await until((s) => s.routines.dog.phase === 'away');
    console.log('clock, quiet hours, initial sleep PASS');
    await go('dog');
    await hour(1320);
    await until((s) => s.routines.dog.phase === 'return');
    await until((s) => s.routines.dog.phase === 'turn');
    await shot('turn');
    await until((s) => s.routines.dog.phase === 'sleep');
    await shot('dog');
    await btn('摸摸小狗');
    await until((s) => s.dream === 'dog');
    await shot('heart');
    await hour(1440);
    await go('cat');
    await until((s) => s.routines.cat.phase === 'sleep');
    await shot('cat');
    await hour(360);
    await until((s) => s.routines.cat.phase === 'stretch');
    await p.waitForTimeout(640);
    await shot('stretch');
    await until((s) => s.routines.cat.phase === 'out');
    await hour(1321);
    await hour(720);
    await until((s) => s.routines.cat.phase === 'away' && s.routines.dog.phase === 'away');
    console.log('pet transitions and drag PASS');
    await btn('回入口');
    await btn('自己逛');
    await title('訪客自拍');
    await p.locator('.cp-selfie').waitFor();
    await shot('selfie');
    assert.equal(await p.evaluate(() => window.streams.length), 0);
    const photo = p.locator('.cp-selfie');
    const original = await photo.getAttribute('src');
    await btn('加入我的照片');
    await p.locator('input[type=file]').setInputFiles('public/campus/faces/female-sage.webp');
    await p.locator('.cp-portrait canvas').waitFor();
    await shot('crop');
    await btn('套用頭像');
    await p.locator('a[download]').waitFor();
    assert.notEqual(await photo.getAttribute('src'), original);
    await shot('portrait');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('a[download]').click()]);
    const bytes = fs.readFileSync(await dl.path());
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [960, 1200]);
    await btn('重拍');
    await btn('移除');
    await btn('加入我的照片');
    await btn('開啟前鏡頭');
    await btn('拍攝');
    await btn('套用頭像');
    assert.equal(await p.evaluate(() => window.streams.at(-1).active), false);
    await btn('更換我的照片');
    await btn('開啟前鏡頭');
    await p.getByText('拍攝', { exact: true }).waitFor();
    await p.keyboard.press('Escape');
    await p.waitForFunction(() => window.streams.every((s) => !s.active));
    await p.evaluate(() => (window.refuse = true));
    await title('訪客自拍');
    await btn('加入我的照片');
    await btn('開啟前鏡頭');
    await p.getByText(/無法開啟相機/).waitFor();
    await btn('取消');
    await p.locator('a[download]').waitFor();
    assert.deepEqual(errors, []);
    console.log('file, camera, cleanup, denied, download PASS');
  } catch (e) {
    console.error(e.message);
    await shot('fail');
    console.log(
      await stats()
        .then((s) => [s.hour, s.routines, s.deskTime, s.flightVisible])
        .catch(() => []),
    );
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
