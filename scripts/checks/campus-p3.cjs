const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const folder = 'previews.local/p3/';
fs.mkdirSync(folder, { recursive: true });
const site = process.env.SITE || 'http://127.0.0.1:4201/';
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage();
    const requests = [],
      errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('request', (r) => {
      if (r.url().includes('/garage/')) requests.push(new URL(r.url()).pathname.split('/').pop());
    });
    await p.goto(new URL('/src/campus/campus.json', site).href);
    const roster = await p.evaluate(async () =>
      (await (await fetch('/play-lab/catalog.json')).json()).cars.map((c) => c.id),
    );
    for (const id of ['ferrari-f40', 'toyota-supra-mk4']) assert(roster.includes(id));
    await p.evaluate(async () => {
      const [{ world }, { skyRushGarage }, T, { walkable }] = await Promise.all([
        import('/src/campus/world.ts'),
        import('/src/campus/garage.ts'),
        import('/node_modules/three/build/three.module.js'),
        import('/src/campus/navigation.ts'),
      ]);
      const campus = world({ garage: true });
      const scene = new T.Scene(),
        renderer = new T.WebGLRenderer({ antialias: true });
      const sky = new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76),
        sun = new T.DirectionalLight(0xfff0df, 2.13);
      sun.position.set(10, 19, 8);
      scene.add(campus.root, sky, sun);
      scene.background = new T.Color(0xabe0f5);
      scene.fog = new T.Fog(scene.background, 16, 47);
      const cam = new T.PerspectiveCamera(44, 1, 0.05, 100);
      const garage = skyRushGarage(campus.root, (o) =>
        o.traverse((m) => {
          m.geometry?.dispose();
          m.material?.dispose();
        }),
      );
      window.regression = {
        scene,
        cam,
        garage,
        renderer,
        walkable,
        shot(from, at, w, h, night = false, fov = 44) {
          const obj = scene.getObjectByName('Sky Rush Garage');
          renderer.setSize(w, h, false);
          cam.fov = fov;
          cam.aspect = w / h;
          cam.updateProjectionMatrix();
          cam.position.set(...from);
          cam.lookAt(...at);
          sky.intensity = night ? 1.07 : 1.76;
          sun.intensity = night ? 0.65 : 2.13;
          sky.color.setHex(night ? 0xb9d1ff : 0xfffaff);
          sky.groundColor.setHex(night ? 0xba95ae : 0xffe7d1);
          sun.color.setHex(night ? 0xa1bbff : 0xfff0df);
          campus.nightLights.visible = night;
          campus.landscape.light(night, night ? 22 : 14);
          obj.visible = false;
          renderer.render(scene, cam);
          const { calls, triangles } = renderer.info.render;
          obj.visible = true;
          renderer.render(scene, cam);
          return {
            calls: renderer.info.render.calls - calls,
            triangles: renderer.info.render.triangles - triangles,
            image: renderer.domElement.toDataURL('image/jpeg', 0.93),
          };
        },
      };
    });
    async function level(x, t, name) {
      await p.waitForFunction(
        ([x, t, name]) => {
          const { garage } = window.regression;
          garage.update([x, 4.5], t);
          return garage.level === name;
        },
        [x, t, name],
      );
    }
    async function shot(name, ...args) {
      const { image, ...stats } = await p.evaluate((args) => window.regression.shot(...args), args);
      fs.writeFileSync(folder + name + '.jpg', Buffer.from(image.split(',')[1], 'base64'));
      console.log(name, stats);
      assert(stats.calls <= 7 && stats.triangles > 5000 && stats.triangles < 65000);
    }
    await level(0, 0, 'vista');
    await shot('west', [-1, 5.7, 8.6], [-18.8, 0.9, 4.5], 960, 540);
    assert.deepEqual(requests, ['vista.glb']);
    // Bringing only the camera close should load detail too.
    await p.waitForFunction(() => {
      const { garage, cam } = window.regression;
      garage.update([0, 4.5], 1, cam.position.set(-15, 2, 11));
      return garage.level === 'detail';
    });
    await level(-11, 1, 'detail');
    await shot('garage', [-10.8, 2.42, 4.7], [-18.8, 1, 4.5], 980, 560);
    await shot('evening', [-11.5, 2.07, 7.8], [-19, 1, 4.8], 940, 550, true);
    await shot('f40', [-14.4, 1.82, 10.97], [-18.85, 0.66, 5.38], 1320, 600, true, 21);
    await shot('f40-day', [-14.4, 1.82, 10.97], [-18.85, 0.66, 5.38], 1320, 600, false, 21);
    await shot('portrait', [-10, 2.6, 5.9], [-18.8, 1, 6.4], 390, 720);
    await level(-7, 2, 'detail');
    await level(0, 5, 'vista');
    await level(-12, 9, 'detail');
    assert.deepEqual(requests, ['vista.glb', 'detail.glb']);
    await level(0, 29, 'vista');
    async function cleanup() {
      assert(
        await p.evaluate(() => {
          const { scene, garage, walkable } = window.regression;
          const group = scene.getObjectByName('Sky Rush Garage');
          const count = group.getObjectsByProperty('name', 'ferrari-f40').length;
          garage.dispose();
          return count === 1 && !group.parent && !walkable([-16, 4.5]);
        }),
      );
    }
    // Return to the display with a failed detail request. Keep the complete low LOD.
    const detail = (url) => url.pathname.endsWith('/garage/detail.glb');
    await p.route(detail, (route) => route.abort());
    const blocked = p.waitForEvent('requestfailed', (r) => detail(new URL(r.url())));
    await level(-12, 30, 'vista');
    await blocked;
    await level(-12, 31, 'vista');
    assert.deepEqual(requests, ['vista.glb', 'detail.glb', 'detail.glb']);
    await cleanup();
    assert.deepEqual(errors, []);
    console.log('Garage checks passed');
  } finally {
    await b.close();
  }
})();
