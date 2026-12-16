const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        timezoneId: 'Asia/Taipei',
        deviceScaleFactor: mobile ? 2 : 1,
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.setDefaultTimeout(26000);
      await p.addInitScript(() => {
        localStorage.removeItem('campus-lighting');
        window.chirps = 0;
        window.barks = 0;
        const startBuffer = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (this.buffer.duration > 0.18 && this.buffer.duration < 0.3) window.barks++;
          if (this.buffer.duration > 0.8 && this.buffer.duration < 0.9) window.chirps++;
          return startBuffer.apply(this, args);
        };
      });
      await p.clock.setFixedTime(new Date('2026-12-14T00:15:00+08:00'));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, t = 280) => {
        await p.waitForTimeout(t);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-bed-' + name + '.jpg',
          quality: 94,
          scale: 'css',
        });
      };
      const snapshot = async (label) => {
        const { v, pet, atBed, sleeping, hour, dream, goodbye, draws } = await stats();
        console.log(mobile, label, JSON.stringify({ v, pet, atBed, sleeping, hour, dream, goodbye, draws }));
      };
      const waitMinute = (m) =>
        p.waitForFunction(
          (m) =>
            Math.abs(JSON.parse(document.querySelector('.campus canvas').dataset.stats).hour * 60 - m) <
            0.001,
          m,
        );
      const clock = async (m) => {
        await title('日夜設定');
        const slider = p.getByRole('slider');
        await slider.evaluate((el, m) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(m));
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }, m);
        await waitMinute(m);
        await p.keyboard.press('Escape');
      };
      await clock(21 * 60 + 59);
      assert.equal((await stats()).sleeping, false);
      await title('日夜設定');
      await btn('深夜');
      await waitMinute(1320);
      await shot('menu');
      assert.equal((await stats()).sleeping, true);
      for (const [id, name, pet] of [
        ['dog', 'Eric 的狗屋', '摸摸小狗'],
        ['cat', 'Mi-chan 的貓床', '摸摸小貓'],
      ]) {
        if (id === 'cat') await title('日夜設定');
        await tap(p.getByRole('menuitem', { name }));
        await p.waitForTimeout(390);
        await snapshot(id + ' walking');
        if (!mobile && (await p.getByRole('button', { name: '略過移動' }).isVisible())) await btn('略過移動');
        await p.waitForFunction(
          (id) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).atBed === id,
          id,
          { timeout: 12500 },
        );
        await shot(id, 920);
        await snapshot('bed');
        await p.getByText(/睡著了，早上 6 點起床/).waitFor();
        await btn(pet);
        await p.waitForFunction(
          (id) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).dream === id,
          id,
          { timeout: 6500 },
        );
        await shot(id + '-heart', 725);
        const s = await stats();
        assert.ok(s.sleeping && !s.pet && !s.goodbye);
        await snapshot('heart');
        await p.waitForFunction(
          () => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).dream,
        );
        await p.getByRole('button', { name: pet }).waitFor();
        await clock(1440);
        assert.equal((await stats()).sleeping, true);
      }
      // Both permanent map pins lead to the same interactive close-ups as the clock.
      const map = async (name) => {
        await title('園區導覽');
        await p.locator('.cp-here span').waitFor();
        await p.evaluate(() => document.fonts.ready);
        await shot('map-' + name);
        const issues = await p.locator('.cp-map').evaluate((map) => {
          const bounds = map.getBoundingClientRect();
          const nodes = [...map.querySelectorAll('button, .cp-here span')];
          const rects = nodes.map((el) => el.getBoundingClientRect());
          return nodes
            .filter((el, i) => {
              const r = rects[i];
              return (
                r.left < bounds.left ||
                r.top < bounds.top ||
                r.right > bounds.right ||
                r.bottom > bounds.bottom ||
                rects.some(
                  (b, j) =>
                    i !== j && b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top,
                )
              );
            })
            .map((el) => el.textContent);
        });
        assert.deepEqual(issues, []);
      };
      for (const [id, label, desktop, phone] of [
        ['dog', 'Eric', [750, 515], [218, 500]],
        ['cat', 'Mi-chan', [594, 498], [163, 495]],
      ]) {
        await map('to-' + id);
        const button = p.locator('[data-station="' + id + '"]');
        assert.equal(await button.innerText(), label);
        await tap(button);
        await btn('略過移動');
        await p.waitForFunction(
          (key) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).atBed === key,
          id,
        );
        await p.getByText(label + ' 睡著了，早上 6 點起床陪你玩。').waitFor();
        await p.waitForTimeout(760);
        if (mobile) await p.touchscreen.tap(...phone);
        else await p.mouse.click(...desktop);
        await p.waitForFunction(
          (key) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).dream === key,
          id,
          { timeout: 3400 },
        );
        await snapshot('pet in scene');
        await p.waitForFunction(
          () => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).dream,
        );
      }
      await map('cat');
      await tap(p.locator('.cp-map-home'));
      await btn('走出拱門');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).farewell === 'waving',
      );
      await shot('quiet', 1300);
      await snapshot('farewell');
      assert.equal((await stats()).goodbye, undefined);
      await btn('走回園區');
      await p.locator('.cp-talk').filter({ hasText: '歡迎回來' }).waitFor();
      await clock(359);
      assert.equal((await stats()).sleeping, true);
      const voices = await p.evaluate(() => [window.chirps, window.barks]);
      console.log('overnight voices', voices);
      assert.deepEqual(voices, [0, 0]);
      await clock(360);
      assert.equal((await stats()).sleeping, false);
      await title('日夜設定');
      await btn('正午');
      await waitMinute(720);
      await p.keyboard.press('Escape');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet?.stage === 'greet',
      );
      await snapshot('morning');
      await shot('morning', 340);
      await clock(1380);
      assert.equal((await stats()).pet, undefined);
      assert.equal(await p.locator('.cp-pet').count(), 0);
      await clock(720);
      await map('entry');
      await tap(p.locator('[data-station=dog]'));
      await btn('略過移動');
      await p.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).atBed === 'dog',
      );
      assert.equal(await p.getByText(/睡著了，早上 6 點起床/).count(), 0);
      await shot('empty');
      for (const id of ['bike', 'moldmage', 'amr-robot']) {
        await title('園區導覽');
        await tap(p.locator('[data-station=' + id + ']'));
        await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await shot(id, 790);
      }
      console.log('PASS', mobile);
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
