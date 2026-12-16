const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({
      viewport: { width: 1312, height: 840 },
      deviceScaleFactor: 2,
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
        path: 'previews.local/campus/d-' + name + '.jpg',
        scale: 'css',
        quality: 92,
      });
    const click = (el) => el.click();
    const wait = (ms) => p.waitForTimeout(ms);
    const btn = (name) => click(p.getByRole('button', { name, exact: true }));
    const map = () => click(p.getByTitle('園區導覽', { exact: true }));
    const station = async (id) => {
      await map();
      await click(p.locator('[data-station=' + id + ']'));
    };
    const near = (id) => p.waitForSelector('[data-near=' + id + ']', { timeout: 18000 });
    await station('amr-robot');
    await btn('略過移動');
    await near('amr-robot');
    await wait(400);
    // A held movement key enters and leaves each proximity zone en route.
    for (const key of ['d', 'a']) {
      const forward = key === 'd';
      const goal = forward ? 'drone' : 'amr-robot';
      const limit = forward ? 11.42 : 3.8;
      const start = await stats();
      await p.evaluate(() => {
        const el = document.querySelector('.campus canvas');
        window.track = [];
        function sample() {
          const { v, j } = JSON.parse(el.dataset.stats);
          window.track.push({ v, j });
          window.token = requestAnimationFrame(sample);
        }
        sample();
      });
      await p.keyboard.down(key);
      await near('ai-pc');
      await near(goal);
      await p.waitForFunction(
        ([limit, forward]) => {
          const { v } = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          return forward ? v[0] >= limit : v[0] <= limit;
        },
        [limit, forward],
        { timeout: 8000 },
      );
      await p.keyboard.up(key);
      await wait(1200);
      const track = await p.evaluate(() => {
        cancelAnimationFrame(window.token);
        return window.track;
      });
      let reverse = 0,
        length = 0,
        closest = 10;
      for (const [i, { v, j }] of track.entries()) {
        const prev = track[i - 1]?.j || start.j;
        reverse += Math.max(0, (forward ? 1 : -1) * (prev[0] - j[0]));
        length += Math.hypot(j[0] - prev[0], j[1] - prev[1]);
        closest = Math.min(closest, Math.hypot(v[0] - j[0], v[1] - j[1]));
      }
      const { v, j } = await stats();
      await shot('walk-' + goal);
      console.log({ goal, reverse, length, closest, v, j });
      assert.ok(
        Math.abs(v[0] - j[0]) > 1.1 &&
          closest >= 0.869 &&
          reverse < 0.12 &&
          Math.hypot(v[0] - j[0], v[1] - j[1]) < 2.26,
      );
    }
    assert.deepEqual(errors, []);
    await p.close();
    console.log('keyboard walk PASS');
  } finally {
    await b.close();
  }
})();
