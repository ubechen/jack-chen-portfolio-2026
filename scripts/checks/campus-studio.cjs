const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: true,
    });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.setDefaultTimeout(12000);
    await p.addInitScript(() =>
      localStorage.setItem(
        'campus-visitor-v2',
        JSON.stringify({ style: 'female', name: 'Jo', coat: '#829f85', pack: '#7e5067' }),
      ),
    );
    const click = (name) => p.getByRole('button', { name, exact: true }).tap();
    const read = (name) => p.getByRole('button', { name, exact: true }).getAttribute('aria-pressed');
    const save = async (name) => {
      await p.waitForTimeout(340);
      await p.screenshot({ path: 'previews.local/campus/' + name + '.jpg', scale: 'css', quality: 93 });
    };
    const start = async () => {
      await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview');
      await p.waitForSelector('[data-render-mode=ready]');
      await click('角色檢視');
    };
    await start();
    assert.equal(await read('女生'), 'true');
    assert.equal(await read('鼠尾草綠'), 'true');
    assert.equal(await p.getByLabel('訪客暱稱').inputValue(), 'Jo');
    assert.equal(await p.locator('[title^="背包"]').count(), 0);
    await p.getByLabel('訪客暱稱').fill('Rin');
    await click('磚紅');
    await click('男生');
    await save('d-male-brick');
    await click('背面');
    await save('d-pack-brick');
    await click('海軍藍');
    await save('d-pack-navy');
    await p.reload();
    await p.waitForSelector('[data-render-mode=ready]');
    await click('角色檢視');
    assert.equal(await p.getByLabel('訪客暱稱').inputValue(), 'Rin');
    assert.equal(await read('海軍藍'), 'true');
    assert.equal(await read('男生'), 'true');
    await click('女生');
    await click('360°');
    await p.mouse.move(650, 360);
    await p.mouse.down();
    await p.mouse.move(770, 360, { steps: 4 });
    await p.mouse.up();
    assert.equal(await read('360°'), 'false');
    await click('正面');
    const check = async (tag) => {
      const issues = await p.locator('.cp-studio').evaluate((root) => {
        return [...root.querySelectorAll('input,button')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (!r.width) return false;
            if (
              r.width < 44 ||
              r.height < 44 ||
              r.left < -0.1 ||
              r.right > innerWidth + 0.1 ||
              r.top < 0 ||
              r.bottom > innerHeight + 0.1
            )
              return true;
            return !el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
          })
          .map((el) => el.innerText || el.getAttribute('aria-label'));
      });
      console.log(tag, issues);
      if (issues.length) errors.push(tag + ': ' + issues.join(' '));
    };
    for (const [width, height] of [
      [1280, 720],
      [1024, 768],
      [951, 660],
      [768, 1024],
      [320, 568],
      [375, 667],
      [390, 844],
      [844, 390],
      [667, 375],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(140);
      await check(width + ' guest');
      if ([1280, 320, 667, 768].includes(width)) await save('studio-' + width);
      if (await p.locator('.cp-switch').isVisible()) {
        await click('動作');
        await check(width + ' motion');
        await click('穿搭');
      }
      await click('Jack');
      await check(width + ' Jack');
      await click('樂');
      if (width === 390) await save('m-joy');
      await click('訪客');
    }
    await click('回園區');
    await p.waitForSelector('.cp-studio', { state: 'detached' });
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
