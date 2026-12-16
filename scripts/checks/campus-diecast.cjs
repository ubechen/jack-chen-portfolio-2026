const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { writeFileSync } = require('node:fs');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
const dir = 'previews.local/campus/';
const prefix = process.argv[2] === 'before' ? 'original' : 'diecast';
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    await p.goto(new URL('/src/campus/campus.json', site).href);
    const result = await p.evaluate(async (before) => {
      const [{ world }, T] = await Promise.all([
        import('/src/campus/world.ts'),
        import('/node_modules/three/build/three.module.js'),
      ]);
      const stage = world(),
        cabinet = stage.cabinet;
      const scene = new T.Scene();
      const renderer = new T.WebGLRenderer({ antialias: true });
      const sun = new T.DirectionalLight(0xfff0df, 2.13);
      sun.position.set(10, 19, 8);
      scene.background = new T.Color(0xabe0f5);
      scene.add(stage.root, new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76), sun);
      const camera = new T.PerspectiveCamera(34, 1, 0.015, 70);
      const photos = {};
      function view(from, at) {
        camera.position.set(7.95 + from[0], from[1], 7 + from[2]);
        camera.lookAt(7.95 + at[0], at[1], 7 + at[2]);
        renderer.render(scene, camera);
        return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
      }
      function shot(key, from, at, w = 1080, h = 1080) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const stat = view(from, at);
        photos[key] = renderer.domElement.toDataURL('image/jpeg', 0.963);
        return stat;
      }
      const mid = [0, 1.18, 0];
      const total = shot('front', [0, 1.44, 4.29], mid, 1260, 1620);
      cabinet.visible = false;
      const hidden = view([0, 1.44, 4.29], mid);
      cabinet.visible = true;
      const geometry = { draws: total.calls - hidden.calls, triangles: total.triangles - hidden.triangles };
      shot('back', [0, 1.32, -4.26], mid, 1260, 1620);
      shot('side', [-2.47, 1.92, 3.76], mid);
      if (!before) {
        for (let i = 0; i < 6; i++) {
          const y = 0.34 * (5 - i) + 0.337;
          shot('row' + i, [0, y + 0.03, 0.944], [0, y, -0.09], 1500, 481);
        }
        shot('reverse', [1.38, 1.46, -1.86], [0, 1.33, -0.11], 1260, 806);
        sun.color.set(0xc0dfff);
        sun.intensity = 0.68;
        scene.children[1].intensity = 0.89;
        shot('evening', [-0.86, 1.31, 3.95], mid);
      }
      return { photos, geometry };
    }, prefix === 'original');
    for (const [id, value] of Object.entries(result.photos))
      writeFileSync(dir + prefix + '-' + id + '.jpg', Buffer.from(value.split(',')[1], 'base64'));
    console.log('Cabinet', result.geometry);
    if (prefix === 'diecast') {
      assert.ok(result.geometry.draws > 0 && result.geometry.draws <= 8);
      assert.ok(result.geometry.triangles > 0 && result.geometry.triangles < 25040);
    }
    await p.close();
    if (process.argv[2] === 'detail') return;
    for (const mobile of [false, true]) {
      const page = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: mobile ? 2 : 1,
        hasTouch: mobile,
        isMobile: mobile,
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        localStorage.setItem('campus-sound', 'off');
      });
      await page.goto(site + '?measure');
      await page.waitForSelector('[data-render-mode=ready]');
      const tap = (el) => (mobile ? el.tap() : el.click());
      await tap(page.getByTitle('園區導覽', { exact: true }));
      await tap(page.locator('[data-station=terrace]'));
      await tap(page.getByRole('button', { name: '略過移動', exact: true }));
      await page.waitForSelector('[data-near=terrace]');
      await page.waitForTimeout(750);
      const screenshot = async (id) =>
        page.screenshot({
          path: dir + prefix + '-' + (mobile ? 'm-' : 'd-') + id + '.jpg',
          scale: 'css',
          quality: 95,
        });
      await screenshot('terrace');
      const stats = await page.locator('.campus canvas').evaluate((c) => {
        const { draws, triangles, quality } = JSON.parse(c.dataset.stats);
        return { draws, triangles, quality };
      });
      console.log('Terrace', mobile, stats);
      if (!mobile) {
        await page.mouse.click(365, 411);
        await page.waitForTimeout(400);
        assert.match(await page.locator('.cp-talk').innerText(), /收藏/);
        await screenshot('greeting');
      }
      await tap(page.locator('.cp-arrival'));
      await page.waitForSelector('[data-activity=sit]');
      await page.waitForFunction(
        () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).mug === 'table',
      );
      await page.waitForTimeout(1200);
      await screenshot('rest');
      await tap(page.getByRole('button', { name: '站起來', exact: true }));
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
