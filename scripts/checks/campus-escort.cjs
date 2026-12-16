const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of process.argv[2] === 'before' ? [false] : [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: 2,
        hasTouch: mobile,
        isMobile: mobile,
      });
      p.setDefaultTimeout(60000);
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const canvas = p.locator('.campus canvas');
      const stats = () => canvas.evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = (name) =>
        p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 92,
        });
      const click = (el) => (mobile ? el.tap() : el.click());
      const wait = (ms) => p.waitForTimeout(ms);
      const btn = (name) => click(p.getByRole('button', { name, exact: true }));
      const map = () => click(p.getByTitle('園區導覽', { exact: true }));
      const baseline = process.argv[2] === 'before';
      const station = async (id) => {
        await map();
        await click(p.locator('[data-station=' + id + ']'));
      };
      const near = (id) => p.waitForSelector('[data-near=' + id + ']', { timeout: 18000 });
      await station('amr-robot');
      await btn('略過移動');
      await near('amr-robot');
      await wait(400);
      const report = [];
      let facingSamples = 0;
      const distance = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      for (const id of [
        'ai-pc',
        'drone',
        'ai-pc',
        'amr-robot',
        ...(baseline
          ? []
          : ['moldmage', 'babyflow', 'moldmage', 'angleasy', 'esg-board-game', 'drone', 'cafe']),
      ]) {
        await map();
        await p.evaluate(() => {
          const el = document.querySelector('.campus canvas');
          window.track = [];
          function capture() {
            const { v, j, hostYaw, waiting } = JSON.parse(el.dataset.stats);
            const towards = Math.atan2(v[0] - j[0], v[1] - j[1]);
            const error = Math.acos(Math.cos(hostYaw - towards));
            const bubble = document.querySelector('.cp-talk');
            window.track.push({ v, j, error, waiting, at: performance.now(), talking: !bubble.hidden });
            window.captureId = requestAnimationFrame(capture);
          }
          capture();
        });
        await click(p.locator('[data-station=' + id + ']'));
        if (id === 'moldmage' && report.length === 4 && !baseline) {
          await p.waitForFunction(
            () => {
              const frame = window.track.at(-1);
              const distance = Math.hypot(frame.v[0] - frame.j[0], frame.v[1] - frame.j[1]);
              return frame.waiting && frame.error < 0.18 && distance < 3.48;
            },
            null,
            { timeout: 10000 },
          );
          await shot('waiting');
        }
        await near(id);
        await wait(id === 'babyflow' ? 1450 : 620);
        const track = await p.evaluate(() => {
          cancelAnimationFrame(window.captureId);
          return window.track;
        });
        const started = track.find((f) => f.waiting)?.at;
        const waiting = track.filter((f) => f.waiting && f.at - started > 350);
        assert.ok(!track.some((f) => f.waiting && f.talking), 'Spoke before arrival at ' + id);
        for (const frame of waiting) {
          assert.ok(frame.error < 0.51, id + ' waiting angle ' + frame.error);
          facingSamples++;
        }
        const a = track[0],
          z = track.at(-1);
        const len = (key) => track.slice(1).reduce((l, q, i) => l + distance(q[key], track[i][key]), 0);
        const min = Math.min(...track.map((q) => distance(q.v, q.j)));
        const j = len('j'),
          v = len('v'),
          dj = distance(a.j, z.j),
          dv = distance(a.v, z.v);
        const dir = Math.sign(z.v[0] - a.v[0]);
        const back = track.slice(1).reduce((l, q, i) => l + Math.max(0, dir * (track[i].j[0] - q.j[0])), 0);
        const entry = { id, j, dj, v, dv, min, back, end: z.j, at: z.v };
        console.log(
          mobile,
          id,
          JSON.stringify(entry, (k, v) => (typeof v === 'number' ? +v.toFixed(3) : v)),
        );
        report.push(entry);
        if (!baseline && report.length <= 2) await shot('follow-' + id);
      }
      if (!baseline) {
        for (const entry of report.slice(0, 4)) {
          assert.ok(
            entry.j < entry.dj + 0.05 && entry.v < entry.dv + 0.05 && entry.back < 0.015,
            JSON.stringify(entry),
          );
        }
        assert.ok(report.every(({ min, at, end }) => min >= 0.869 && distance(at, end) <= 2.2));
      }
      console.log('Facing visitor while waiting', mobile, facingSamples);
      if (!baseline) assert.ok(facingSamples > 10);
      assert.deepEqual(errors, []);
      await p.close();
      console.log('escort PASS', mobile);
    }
  } finally {
    await b.close();
  }
})();
