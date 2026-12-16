// Sweep the actual GLB skin over the animated front rail in both directions.
const fs = require('node:fs'),
  assert = require('node:assert/strict'),
  { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage();
    p.on('pageerror', (e) => console.error(e.message));
    await p.goto('http://127.0.0.1:8096/src/campus/campus.json');
    const result = await p.evaluate(async () => {
      const { actor } = await import('/src/campus/actor.ts');
      const { world } = await import('/src/campus/world.ts');
      const { cradle } = await import('/src/campus/cradle.ts');
      const { bedside } = await import('/src/campus/navigation.ts');
      const src = performance
        .getEntriesByType('resource')
        .map((r) => r.name)
        .find((url) => url.includes('/three.js?'));
      const T = await import(src || '/node_modules/three/build/three.module.js');
      const rig = await actor();
      const imagesLoaded = new Promise((resolve) => {
        T.DefaultLoadingManager.onLoad = resolve;
      });
      const campus = world();
      await Promise.race([imagesLoaded, new Promise((resolve) => setTimeout(resolve, 2500))]);
      const scene = new T.Scene(),
        base = new T.Group();
      scene.background = new T.Color(0xfff3db);
      const light = new T.DirectionalLight(0xfff2df, 2.2);
      light.position.set(4, 6, 1);
      scene.add(new T.HemisphereLight(0xfff8f0, 0xffdfd7, 1.94), light, base, campus.targets.get('babyflow'));
      base.add(rig.group);
      const care = cradle(campus, rig);
      const renderer = new T.WebGLRenderer({ antialias: true });
      renderer.setSize(900, 680);
      const cam = new T.OrthographicCamera(-1.04, 1.04, 0.786, -0.786, 0.1, 20);
      cam.position.set(bedside[0] - 5, 4.52, -4.5);
      cam.lookAt(bedside[0], 1.294, -7.26);
      const v = new T.Vector3(),
        bounds = new T.Box3(),
        m = new T.Matrix4(),
        c = new T.Matrix4();
      const parts = [],
        images = {};
      rig.group.traverse((o) => {
        if (!o.isSkinnedMesh) return;
        const attr = o.geometry.attributes.skinIndex;
        const selected = [];
        for (let i = 0; i < attr.count; i++) {
          const joint = o.skeleton.bones[attr.getX(i)]?.name;
          if (/wrist|elbow|shoulder/.test(joint)) selected.push([i, joint]);
        }
        if (selected.length) parts.push([o, selected]);
      });
      const clearances = {},
        worst = {},
        start = campus.baby.position.clone();
      let frames = 0;
      for (const present of [true, false]) {
        const count = present ? 189 : 141;
        for (let step = 1; step <= count; step++) {
          const dt = (present ? 3.15 : 1.4) / count;
          rig.animate(dt, 'idle', 0, 0);
          base.position.set(bedside[0], 0, bedside[1]);
          base.rotation.y = 0.62;
          care.update(dt, frames++ * dt, present, false);
          scene.updateMatrixWorld(true);
          bounds.setFromObject(campus.rail, true);
          function check(name) {
            if (
              v.z < bounds.min.z - 0.005 ||
              v.z > bounds.max.z + 0.005 ||
              v.x < bounds.min.x ||
              v.x > bounds.max.x
            )
              return;
            const gap = v.y - bounds.max.y;
            if (gap < (clearances[name] ?? Infinity)) {
              clearances[name] = gap;
              worst[name] = [care.progress, present, v.y, bounds.max.y];
            }
          }
          for (const [obj, vertices] of parts) {
            for (const [i, joint] of vertices) {
              obj.getVertexPosition(i, v).applyMatrix4(obj.matrixWorld);
              check(joint);
            }
          }
          campus.baby.traverse((o) => {
            if (!o.isInstancedMesh) return;
            for (let n = 0; n < o.count; n++) {
              o.getMatrixAt(n, m);
              c.multiplyMatrices(o.matrixWorld, m);
              const attr = o.geometry.attributes.position;
              for (let i = 0; i < attr.count; i++) {
                v.fromBufferAttribute(attr, i).applyMatrix4(c);
                check('swaddle');
              }
            }
          });
          if (present && [57, 74, 84, 96, 121, 137, 186].includes(step)) {
            renderer.render(scene, cam);
            images[step] = renderer.domElement.toDataURL('image/jpeg', 0.93);
          }
        }
      }
      return { clearances, worst, frames, images, back: campus.baby.position.distanceTo(start) };
    });
    const { images, ...report } = result;
    console.log(report);
    for (const [n, src] of Object.entries(images)) {
      fs.writeFileSync(
        'previews.local/campus/d-rail-' + n + '.jpg',
        Buffer.from(src.split(',')[1], 'base64'),
      );
    }
    assert.ok(result.back < 0.001);
    for (const joint of ['left_wrist', 'right_wrist', 'swaddle'])
      assert.ok(result.clearances[joint] > 0.02, joint);
    assert.ok(Object.values(result.clearances).every((c) => c > 0.012));
  } finally {
    await browser.close();
  }
})();
