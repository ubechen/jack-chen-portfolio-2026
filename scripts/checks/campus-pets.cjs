const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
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
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 200));
      });
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        window.chirps = 0;
        window.barks = 0;
        const startBuffer = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (this.buffer.duration > 0.18 && this.buffer.duration < 0.3) window.barks++;
          if (this.buffer.duration > 0.8 && this.buffer.duration < 0.9) window.chirps++;
          return startBuffer.apply(this, args);
        };
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (t) => p.waitForTimeout(t),
        btn = (name) => p.getByRole('button', { name, exact: true }).click(),
        title = (name) => p.getByTitle(name, { exact: true }).click();
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, ms = 330) => {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      };
      const open = () => p.locator('.cp-prompt button').click();
      const travel = async (id, skip = true) => {
        await title('園區導覽');
        await p.locator('[data-station="' + id + '"]').click();
        if (skip) await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(150);
      };
      const talk = p.locator('.cp-talk');
      const awake = p.getByRole('button', { name: '自己逛' });
      if (mobile) await awake.tap();
      else await awake.click();
      assert.equal(await p.locator('.cp-play .cp-row button').count(), 3);
      if (mobile) {
        await p.touchscreen.tap(194, 375);
        await wait(780);
        const v = (await stats()).v;
        assert.ok(Math.hypot(v[0] - 1, v[1] - 11) > 0.5);
      } else {
        await p.keyboard.press('Space');
        await wait(180);
        assert.ok((await stats()).jumping);
        await p.keyboard.down('Shift');
        await p.keyboard.down('w');
        await wait(620);
        await p.keyboard.up('w');
        await p.keyboard.up('Shift');
        assert.ok((await stats()).v[1] < 9);
      }
      await shot('walk');
      await p.mouse.wheel(0, -720);
      const stage = async (kind, stage) =>
        p.waitForFunction(
          ([kind, stage]) => {
            const pet = JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet;
            return pet && pet.kind === kind && pet.stage === stage;
          },
          [kind, stage],
        );
      const record = async () => {
        if (mobile) return;
        await p.locator('.campus canvas').evaluate((c) => {
          const stream = c.captureStream(30);
          const rec = new MediaRecorder(stream, {
            mimeType: 'video/webm;codecs=vp9',
            videoBitsPerSecond: 4000000,
          });
          const chunks = [];
          rec.ondataavailable = (e) => chunks.push(e.data);
          window.finishClip = () =>
            new Promise((resolve) => {
              rec.onstop = () => {
                stream.getTracks().forEach((t) => t.stop());
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.readAsDataURL(new Blob(chunks, { type: 'video/webm' }));
              };
              rec.stop();
            });
          rec.start();
        });
      };
      for (const kind of ['cat', 'dog']) {
        await stage(kind, 'greet');
        await shot(kind, 540);
        console.log(mobile, kind, (await stats()).pet, await p.evaluate(() => window.chirps));
        assert.equal(await p.evaluate(() => window.chirps), 2);
        // The sound toggle is off for the dog in this scenario.
        assert.equal(await p.evaluate(() => window.barks), 0);
        if (kind === 'cat') {
          await shot('rub', 1550);
          await record();
          await p.keyboard.down('w');
          await stage(kind, 'follow');
          await wait(680);
          await p.keyboard.up('w');
          await shot('follow');
          await stage(kind, 'leave');
          await title('關閉音效');
        } else {
          await stage(kind, 'follow');
          await record();
          await stage(kind, 'leave');
          await shot('depart', 220);
        }
        await p.waitForFunction(
          () => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet,
        );
        if (!mobile) {
          await wait(450);
          const encoded = await p.evaluate(() => window.finishClip());
          require('node:fs').writeFileSync(
            'previews.local/campus/' + kind + '-exit.webm',
            Buffer.from(encoded.split(',')[1], 'base64'),
          );
        }
      }
      await p.waitForFunction(() => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet);
      assert.deepEqual(errors, []);
      console.log(mobile, 'controls, pet sequence, quiet mode PASS');
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
