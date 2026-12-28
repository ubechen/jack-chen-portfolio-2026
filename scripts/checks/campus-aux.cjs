const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--use-fake-device-for-media-stream'] });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.setDefaultTimeout(20000);
    await p.addInitScript(() => {
      window.contexts = [];
      window.AudioContext = class extends AudioContext {
        constructor() {
          super();
          window.contexts.push(this);
        }
      };
      Object.defineProperty(document, 'hidden', {
        configurable: true,
        get() {
          return !!window.fakeHide;
        },
      });
    });
    await p.goto(process.env.SITE || 'http://127.0.0.1:4186/jack-chen-portfolio-2026/campus-preview?measure');
    await p.waitForSelector('[data-render-mode=ready]');
    const click = (t) => p.getByTitle(t, { exact: true }).click(),
      btn = (t) => p.getByRole('button', { name: t, exact: true }).click(),
      wait = (t) => p.waitForTimeout(t);
    async function check(expected) {
      await wait(180);
      const states = await p.evaluate(() => window.contexts.map((c) => c.state));
      console.log(states);
      assert.deepEqual(states, expected);
    }
    const initial = await p.evaluate(() => window.contexts.map((c) => c.state));
    assert.equal(initial.length, 1);
    assert.ok(['suspended', 'running'].includes(initial[0]));
    assert.equal(await p.locator('[href*="/archive/"]').count(), 0);
    await p.keyboard.press('Shift');
    await check(['running']);
    for (const h of [true, false]) {
      await p.evaluate((h) => {
        window.fakeHide = h;
        document.dispatchEvent(new Event('visibilitychange'));
      }, h);
      await check([h ? 'suspended' : 'running']);
    }
    await click('關閉音效');
    await check(['suspended']);
    await click('開啟音效');
    await check(['running']);
    await btn('選專案');
    await p.locator('.cp-guide-list button').filter({ hasText: 'MoldMage' }).click();
    await p.waitForSelector('[data-going=moldmage]');
    await click('園區導覽');
    await btn('工作室');
    await click('園區導覽');
    await btn('拍貼機');
    await btn('略過移動');
    await p.waitForSelector('[data-near=booth]');
    await wait(540);
    await p.context().grantPermissions(['camera']);
    await p.keyboard.press('e');
    await btn('AI 實驗室');
    await btn('同意並開啟前鏡頭');
    await btn('拍照');
    await p.locator('a[download]').waitFor();
    await p.screenshot({ path: 'previews.local/campus/d-camera.jpg', quality: 90 });
    assert.equal(await p.locator('video').evaluate((v) => v.srcObject), null);
    await btn('重新製作');
    await btn('咖啡庭院');
    await btn('虛擬人物合照');
    await p.locator('a[download]').waitFor();
    await p.screenshot({ path: 'previews.local/campus/d-pair.jpg', quality: 90 });
    console.log('camera mock success');
    await p.keyboard.press('Escape');
    await p.locator('.cp-bar a').click();
    await p.waitForURL('**/resume');
    await wait(600);
    await check(['closed']);
    await p.goBack();
    await p.waitForSelector('[data-render-mode=ready]');
    await p.keyboard.press('Shift');
    await check(['closed', 'running']);
    console.log('audio and route PASS');
    const home = p.url().replace(/campus-preview\/?(?:\?.*)?$/, '');
    await p.goto(home);
    await p.waitForSelector('[data-render-mode=ready]');
    for (const width of [320,768,1440]) {
      await p.setViewportSize({width, height: width===320?667:900});
      await click('園區導覽');
      const issues=await p.locator('.cp-pin').evaluateAll(elements=>elements.filter(e=>{
        const rect=e.getBoundingClientRect();
        const top=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
        return !e.contains(top) || rect.left<0 || rect.right>innerWidth;
      }).map(e=>e.innerText));
      assert.deepEqual(issues,[]);
      await p.keyboard.press('Escape');
      await p.locator('[role=dialog]').waitFor({state:'detached'});
    }
    console.log('homepage and 3 map sizes PASS');
  } finally {
    await b.close();
  }
})();
