const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 850 },
        isMobile: mobile,
        hasTouch: mobile,
      });
      const errors = [];
      p.on('pageerror', (e) => {
        console.log(e.message);
        errors.push(e.message);
      });
      p.setDefaultTimeout(18000);
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click()),
        btn = (name) => tap(p.getByRole('button', { name, exact: true })),
        title = (name) => tap(p.getByTitle(name, { exact: true }));
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name) => {
        await p.waitForTimeout(410);
        return p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm' : 'd') + '-aerial-' + name + '.jpg',
          quality: 93,
          scale: 'css',
        });
      };
      await btn('自己逛');
      await p.waitForTimeout(1400);
      const before = await stats();
      await title('園區導覽');
      await shot('directory');
      await btn('切換視角');
      let prev;
      for (const [i, name] of [
        '全園俯視',
        '拱門入口',
        'AI 實驗室',
        '產品展區',
        '工作室',
        '咖啡庭院',
      ].entries()) {
        if (i) await btn(name);
        const id = await p.locator('.campus').getAttribute('data-viewpoint');
        assert.equal(await p.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true');
        const pixels = await shot(id);
        assert.ok(pixels.length > 15000 && (!prev || !pixels.equals(prev)));
        prev = pixels;
        const fits = await p
          .locator('.cp-aerial')
          .evaluate(
            (el) =>
              el.scrollWidth <= el.clientWidth &&
              el.scrollHeight <= el.clientHeight &&
              [...el.querySelectorAll('button')].every(
                (b) => b.scrollWidth <= b.clientWidth && b.offsetHeight >= 44,
              ),
          );
        assert.ok(fits, name);
      }
      if (mobile) {
        await p.setViewportSize({ width: 844, height: 390 });
        await shot('landscape');
        await p.setViewportSize({ width: 390, height: 844 });
      }
      await btn('回到地圖');
      await p.locator('.cp-map').waitFor();
      await btn('切換視角');
      await btn('回到人物');
      await shot('resumed');
      const after = await stats();
      assert.deepEqual(before.v, after.v);
      assert.ok(
        before.eye.every((v, i) => Math.abs(v - after.eye[i]) < 0.04),
        'restored camera',
      );
      await title('日夜設定');
      await p.locator('#cp-time-of-day').fill('0');
      await p.keyboard.press('Escape');
      await p.waitForTimeout(440);
      await title('園區導覽');
      await btn('切換視角');
      await shot('midnight');
      await btn('拱門入口');
      await shot('gate-night');
      await p.keyboard.press('Escape');
      await p.locator('.cp-aerial').waitFor({ state: 'detached' });
      assert.deepEqual(errors, []);
      console.log('viewpoints', mobile, before.v, after.v);
      await p.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
