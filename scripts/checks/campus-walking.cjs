const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
const site = new URL(process.env.SITE || 'http://127.0.0.1:4201/');
site.searchParams.set('intro', '1');
require('node:fs').mkdirSync('previews.local/p0', { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  let p,
    errors = [];
  try {
    for (const mobile of [true, false]) {
      p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1190, height: 780 },
        hasTouch: mobile,
        isMobile: mobile,
        reducedMotion: mobile ? 'reduce' : 'no-preference',
      });
      const key = mobile ? 'm' : 'd',
        shot = (label) => p.screenshot({ path: 'previews.local/p0/' + key + label + '.jpg', quality: 88 });
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.error(e.message);
      });
      p.on('console', (e) => {
        if (e.type() === 'error' && !/Failed to load/.test(e.text())) console.error(e.text().slice(0, 260));
      });
      p.setDefaultTimeout(25000);
      await p.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(site.origin + '/')
          ? r.continue()
          : r.abort(),
      );
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
        localStorage.setItem(
          'campus-visitor-v3',
          JSON.stringify({ name: 'Mia', style: 'female', palette: 'sage' }),
        );
      });
      await p.goto(site.href, { waitUntil: 'domcontentloaded' });
      const click = (name) => p.getByRole('button', { name, exact: true }).first().click(),
        wait = (s) => p.locator(s).first().waitFor();
      await wait('.cp-welcome .hot');
      await shot('entry');
      assert.equal(await p.locator('.cp-welcome h1').innerText(), '嗨，我是 Jack！第一次來嗎？讓我帶你逛逛吧。');
      assert.equal(await p.locator('.cp-welcome h1 button').count(), 0);
      await click('帶我導覽');
      await wait('.cp-guide-note');
      const routes = p.locator('.cp-guide-list button');
      assert.deepEqual(await routes.locator('span').evaluateAll((spans) => spans.map(s => s.firstChild.textContent)),
        ['了解我的工作經驗', '看看產品怎麼設計', '一起玩遊戲、看收藏']);
      await click('自己選專案');
      assert.match(await routes.first().innerText(), /MoldMage[\s\S]*精選案例/);
      await click('推薦路線');
      await shot('routes');
      await p.locator('.cp-guide-list button').first().click();
      if (!mobile) {
        await wait('[data-going=moldmage]');
        await p.waitForTimeout(1100);
        await shot('walk');
      }
      await wait('[data-near=moldmage] .cp-walk');
      await shot('stop');
      console.log(key, 'reached');
      await click('下一站');
      if (!mobile) await click('略過移動');
      await wait('[data-near=ai-pc] .cp-walk');
      await click('下一站');
      if (!mobile) await click('略過移動');
      await wait('[data-near=studio] .cp-walk');
      await wait('.cp-walk a[href$="/resume"]');
      await click('結束導覽');
      await click('問問 Jack');
      await wait('.jack-chat');
      await click('設計與研究');
      await shot('chat');
      assert.match(await p.locator('.jc-route').innerText(), /Angleasy.*MoldMage/);
      await p.locator('[data-question-id=origin]').first().click();
      await wait('.jc-guest');
      await p.waitForTimeout(230);
      await shot('reply');
      await p.locator('.jack-chat-turn .jc-go').last().click();
      if (!mobile) {
        await wait('[data-going=angleasy]');
        await p.keyboard.press('w');
        await wait('.campus:not([data-going])');
        assert(!(await p.locator('.cp-walk').count()));
      } else await wait('[data-near=angleasy] .cp-walk');
      await click('問問 Jack');
      await wait('.jc-guest');
      await p.fill('#jack-question', 'MoldMage');
      await click('送出問題');
      await p.locator('.jc-guest').nth(1).waitFor();
      await click('關閉問問 Jack');
      await click('回入口');
      await wait('.cp-welcome');
      await click('選專案');
      assert.equal(await p.locator('.cp-guide-list button').count(), 7);
      await p.locator('.cp-guide-list button').last().click();
      if (!mobile) await click('略過移動');
      await wait('.cp-walk');
      await click('結束導覽');
      await click('回入口');
      await click('自己逛');
      await wait('.cp-invite');
      await shot('invite');
      await p.locator('.cp-invite button').first().click();
      await wait('.cp-guide-menu');
      await p.locator('.cp-guide-list button').filter({ hasText: '一起玩遊戲、看收藏' }).click();
      for (const id of ['media', 'collection', 'booth']) {
        if (!mobile) await click('略過移動');
        await wait('[data-near=' + id + '] .cp-walk');
        if (id !== 'booth') await click('下一站');
      }
      await click('結束導覽');
      await click('回入口');
      await p.getByTitle('園區導覽', { exact: true }).click();
      await p.locator('[data-station="moldmage"]').click();
      if (!mobile) await click('略過移動');
      await wait('[data-near=moldmage] .cp-invite');
      await click('介紹這件作品');
      await wait('[data-near=moldmage] .cp-walk');
      await shot('exhibit');
      console.log(key, 'PASS');
      await p.close();
    }
    assert.deepEqual(errors, []);
  } catch (e) {
    console.log(e.message, await p.locator('.campus').getAttribute('data-going'));
    await p.screenshot({ path: 'previews.local/p0/fail.jpg' });
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
