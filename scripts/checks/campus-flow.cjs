const { chromium } = require('playwright'),
  fs = require('fs'),
  assert = require('node:assert/strict');
const url = process.env.SITE || 'http://127.0.0.1:4186/jack-chen-portfolio-2026/campus-preview';
const out = 'previews.local/campus/';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--use-fake-device-for-media-stream'] });
  const errors = [],
    report = {};
  try {
    for (const mobile of [true, false]) {
      const page = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
        deviceScaleFactor: 2,
        hasTouch: mobile,
        isMobile: mobile,
      });
      page.on('pageerror', (e) => {
        errors.push(e.message);
        console.error(e.message);
      });
      page.on('console', (m) => {
        if (m.type() === 'warning' && m.text().includes('unavailable')) errors.push(m.text());
      });
      page.setDefaultTimeout(12500);
      const btn = (name) => page.getByRole('button', { name, exact: true }).click();
      const wait = (t) => page.waitForTimeout(t),
        title = (text) => page.getByTitle(text, { exact: true }).click();
      const key = (k) => page.keyboard.press(k),
        close = async () => {
          await wait(140);
          await key('Escape');
          await page.locator('[role=dialog]').waitFor({ state: 'detached' });
        },
        ready = () => page.waitForSelector('[data-render-mode=ready]');
      const snap = async (name, t = 420) => {
        await wait(t);
        await page.screenshot({
          path: out + (mobile ? 'm-' : 'd-') + name + '.jpg',
          quality: 94,
          scale: 'css',
        });
      };
      const canvas = page.locator('.campus canvas');
      const stats = () => canvas.evaluate((el) => JSON.parse(el.dataset.stats));
      const near = (id) => page.waitForSelector('[data-near="' + id + '"]');
      const goMoldMage = async () => {
        await title('園區導覽');
        await page.locator('[data-station="moldmage"]').click();
      };
      const travel = async (name, id, skip = true) => {
        await title('園區導覽');
        await btn(name);
        if (skip) await btn('略過移動');
        await near(id);
        await wait(180);
      };
      const hit = () => page.locator('.cp-prompt button').click();
      const home = async () => {
        await title('回入口');
        await wait(700);
      };
      await page.goto(url + (mobile ? '/' : '') + '?measure');
      await ready();
      await page.reload();
      await ready();
      await snap('entry', 1020);
      assert.equal(await page.locator('[href*="/archive/"]').count(), 0);
      const result = (report[mobile ? 'mobile' : 'desktop'] = { entry: await stats() });
      console.log('entry', mobile, result.entry);
      await btn('全站選單');
      await snap('menu');
      const menu = page.locator('.exhibit-site-links');
      assert.ok((await menu.locator('a').count()) >= 12);
      await close();
      await title('櫃檯資訊與交換名片');
      const download = page.waitForEvent('download');
      await btn('下載名片 PNG');
      const file = await download;
      await file.saveAs(out + 'card.png');
      assert.equal(file.suggestedFilename(), 'Jack-Chen-business-card.png');
      const bytes = fs.readFileSync(out + 'card.png');
      assert.equal(bytes.subarray(1, 4).toString(), 'PNG');
      assert.equal(bytes.readUInt32BE(16), 2100);
      await close();
      await title('角色裝扮與檢視');
      await btn('女生');
      await page.getByLabel('訪客暱稱').fill('Alex');
      await title('整套配色 · 鼠尾草綠');
      assert.equal(await page.locator('[title^="背包 ·"]').count(), 0);
      await snap('wardrobe');
      await btn('Jack');
      await snap('front');
      await btn('側面');
      await snap('side');
      await btn('背面');
      await snap('back');
      await btn('近景');
      await snap('close');
      await btn('訪客');
      await btn('近景');
      await snap('visitor');
      await btn('背面');
      await snap('pack');
      await btn('Jack');
      if (mobile) await btn('動作');
      await btn('揮手');
      await snap('wave', 920);
      await btn('走路');
      await btn('360°');
      await snap('walk', 1220);
      await btn('回園區');
      await title('園區導覽');
      await snap('map');
      await btn('入口');
      await snap('arch', 500);
      await home();
      await title('園區導覽');
      await close();
      await btn('自己逛');
      await snap('free', 1100);
      let before = await stats();
      if (mobile) {
        const cdp = await page.context().newCDPSession(page);
        const touch = (type, points) =>
          cdp.send('Input.dispatchTouchEvent', {
            type,
            touchPoints: points.map(([id, x, y]) => ({ id, x, y })),
          });
        await touch('touchStart', [[1, 150, 400]]);
        await touch('touchMove', [[1, 233, 401]]);
        await touch('touchEnd', []);
        await touch('touchStart', [
          [1, 140, 410],
          [2, 250, 410],
        ]);
        await touch('touchMove', [
          [1, 102, 410],
          [2, 285, 410],
        ]);
        await touch('touchEnd', []);
      } else {
        await page.mouse.move(470, 390);
        await page.mouse.down({ button: 'middle' });
        await page.mouse.move(572, 392, { steps: 5 });
        await page.mouse.up({ button: 'middle' });
        await wait(250);
        assert.notDeepEqual((await stats()).pan, before.pan);
        assert.equal((await stats()).yaw, before.yaw);
        await page.mouse.move(580, 440);
        await page.mouse.down();
        await page.mouse.move(685, 440, { steps: 8 });
        await page.mouse.up();
        await page.mouse.wheel(0, -200);
      }
      await wait(550);
      const dragged = await stats();
      assert.deepEqual(dragged.v, before.v);
      assert.notEqual(dragged.yaw, before.yaw);
      assert.ok(dragged.zoom < 1);
      if (mobile) await page.touchscreen.tap(110, 445);
      else await page.mouse.click(575, 446);
      await wait(910);
      assert.notDeepEqual((await stats()).v, before.v);
      await home();
      await goMoldMage();
      await wait(700);
      await page.keyboard.down('w');
      await wait(800);
      await page.keyboard.up('w');
      await wait(180);
      assert.equal(await page.locator('main').getAttribute('data-going'), null);
      const still = (await stats()).v;
      assert.notDeepEqual(still, before.v);
      await btn('問問 Jack');
      await page.locator('.jack-chat input').pressSequentially('wwww');
      await wait(220);
      assert.deepEqual((await stats()).v, still);
      await close();
      await home();
      await goMoldMage();
      if (mobile) await btn('略過移動');
      await near('moldmage');
      await snap('lab', 1050);
      before = await stats();
      result.lab = before;
      console.log('lab', mobile, before);
      await key('e');
      await page.locator('.cp-panel').waitFor();
      for (const name of ['追蹤客戶', '減少行政作業', '整理報價圖面']) {
        await btn(name);
        assert.match(await page.locator('.cp-panel').innerText(), /相同兩張圖/);
      }
      await snap('decision');
      await page.getByRole('link', { name: mobile ? '直接看案例' : '看完整案例' }).click();
      await page.waitForURL('**/project/moldmage');
      await wait(500);
      await page.goBack();
      await ready();
      await near('moldmage');
      await wait(500);
      const restored = await stats();
      for (const k of ['v', 'j', 'yaw', 'zoom']) assert.deepEqual(restored[k], before[k]);
      assert.match(await page.locator('.cp-play').innerText(), /1 ?\/ ?7/);
      await travel('腳踏車', 'bike');
      await hit();
      assert.match(await page.locator('.cp-panel').innerText(), /很喜歡和朋友一起騎山路看美景。/);
      await btn('騎一圈');
      await snap('ride', 1800);
      await btn('結束騎乘');
      await travel('長椅', 'bench');
      await hit();
      await p.waitForSelector('[data-activity=sit]');
      await snap('sit');
      await btn('站起來');
      await travel('Drone System', 'drone');
      await title('關閉音效');
      await title('開啟音效');
      await title('日夜設定');
      await title('切換夜晚');
      await snap('night', 780);
      await title('日夜設定');
      await title('切換白天');
      await home();
      await travel('咖啡庭院', 'cafe', false);
      await snap('cafe', 900);
      await hit();
      await btn('美式咖啡');
      await page.waitForSelector('[data-activity=coffee]');
      await page.getByText('請你喝咖啡！').waitFor();
      await snap('serve', 710);
      await travel('拍貼機', 'booth');
      await hit();
      await page.getByRole('checkbox', { name: 'BabyFlow' }).check();
      await snap('stamps');
      await page.context().grantPermissions([]);
      await btn('同意並開啟前鏡頭');
      await page.getByRole('alert').filter({ hasText: '未開啟相機' }).waitFor();
      await btn('虛擬人物合照');
      await page.getByRole('link', { name: '下載紀念卡' }).waitFor();
      await snap('postcard');
      const capture = page.waitForEvent('download');
      await page.getByRole('link', { name: '下載紀念卡' }).click();
      const png = await capture;
      assert.equal(
        png.suggestedFilename(),
        "Jack's-Product-Campus-Postcard_" +
          (await page.evaluate(() => new Date().toLocaleDateString('sv-SE').replaceAll('-', ''))) +
          '.png',
      );
      await png.saveAs(out + (mobile ? 'm' : 'd') + '-postcard.png');
      const card = fs.readFileSync(out + (mobile ? 'm' : 'd') + '-postcard.png');
      assert.equal(card.subarray(1, 4).toString(), 'PNG');
      assert.equal(card.readUInt32BE(16), 1600);
      assert.equal(card.readUInt32BE(20), 1160);
      await close();
      await title('關閉音效');
      if (!mobile) {
        for (const [name, id] of [
          ['Wifundity AMR', 'amr-robot'],
          ['AI PC', 'ai-pc'],
          ['Drone System', 'drone'],
          ['Wi-Thrive', 'esg-board-game'],
          ['Angleasy', 'angleasy'],
          ['BabyFlow', 'babyflow'],
        ]) {
          await travel(name, id);
          await snap(id, 600);
          const { v, j } = await stats();
          assert.ok(Math.hypot(v[0] - j[0], v[1] - j[1]) < 2.1, id);
          await hit();
          await page.locator('.cp-saved').waitFor();
          await close();
        }
        assert.match(await page.locator('.cp-play').innerText(), /7 ?\/ ?7/);
        console.log(await page.locator('.cp-play').ariaSnapshot());
        await btn('找 Jack');
        if (await page.getByText('略過移動').isVisible()) await btn('略過移動');
        await near('jack');
        await hit();
        await page.getByText('使用者研究與需求取捨').waitFor();
        await close();
        await travel('工作室', 'studio');
        await hit();
        assert.doesNotMatch(await page.locator('.cp-panel').innerText(), /MoldMage/);
        await close();
        await home();
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await goMoldMage();
        await near('moldmage');
      }
      await page.close();
      console.log('passed', mobile);
    }
    const p = await browser.newPage();
    await p.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
    });
    await p.goto(url);
    await p.waitForSelector('[data-render-mode=static]');
    await p.getByRole('button', { name: '全站選單' }).click();
    assert.ok((await p.locator('.exhibit-site-links a').count()) >= 12);
    await p.keyboard.press('Escape');
    await p.locator('.cp-bar a').click();
    await p.waitForURL('**/resume');
    await p.goto(url.replace(/campus-preview$/, 'archive/gallery-2026-v1'));
    assert.ok(
      !(await p.evaluate(() =>
        performance.getEntriesByType('resource').some((r) => r.name.includes('jack.glb')),
      )),
    );
    assert.deepEqual(errors, []);
    fs.writeFileSync(out + 'flow.json', JSON.stringify(report, null, 2));
    console.log('PASS');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
