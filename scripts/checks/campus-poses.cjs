const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    await p.goto('http://127.0.0.1:8096/src/campus/campus.json');
    const { photos, gaps, holdError } = await p.evaluate(async () => {
      const [{ world }, { makeActor }, { readingPhone }, { tableBreak }, T] = await Promise.all([
        import('/src/campus/world.ts'),
        import('/src/campus/actor.ts'),
        import('/src/campus/phone.ts'),
        import('/src/campus/rest.ts'),
        import('/node_modules/three/build/three.module.js'),
      ]);
      const scene = new T.Scene();
      const renderer = new T.WebGLRenderer({ antialias: true });
      renderer.setSize(840, 840, false);
      const sun = new T.DirectionalLight(0xfff0df, 2.13);
      sun.position.set(10, 19, 8);
      scene.background = new T.Color(0xabe0f5);
      const stage = world(),
        base = new T.Group();
      scene.add(stage.root, base, new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76), sun);
      // Vite appends a hot-update timestamp. Reuse the meal's cup registry.
      const cupsModule = performance
        .getEntriesByType('resource')
        .find((e) => e.name.includes('/src/campus/cups.ts'));
      const { serveCup } = await import(cupsModule.name);
      serveCup(stage.mug, '美式咖啡', 'hot');
      const camera = new T.PerspectiveCamera(34, 1, 0.025, 60);
      const photos = {},
        gaps = [];
      let holdError = 0;
      const shot = (label, from, target) => {
        camera.position.set(...from);
        camera.lookAt(...target);
        renderer.render(scene, camera);
        photos[label] = renderer.domElement.toDataURL('image/jpeg', 0.94);
      };
      // Sample the actual deformed trouser surface under the fingers, in world space.
      function clearance(rig, i) {
        base.updateMatrixWorld(true);
        const thigh = rig.joints.legs[i][0].children.find((o) => o.isSkinnedMesh);
        const hand = rig.joints.arms[i][2].getObjectByName('visitor-palm').children[0];
        const point = new T.Vector3(),
          ray = new T.Raycaster();
        ray.ray.direction.set(0, -1, 0);
        thigh.computeBoundingSphere();
        let gap = Infinity;
        for (let k = 0; k < hand.geometry.attributes.position.count; k += 5) {
          hand.getVertexPosition(k, point).applyMatrix4(hand.matrixWorld);
          ray.ray.origin.copy(point).y += 0.4;
          const hit = ray.intersectObject(thigh, false)[0];
          if (hit) gap = Math.min(gap, point.y - hit.point.y);
        }
        return gap;
      }
      for (const female of [false, true]) {
        const rig = makeActor(true, female),
          meal = tableBreak(stage);
        const name = female ? 'female' : 'male';
        base.position.set(-10.18, 0, 6.8);
        base.add(rig.group);
        stage.cupSetting.visible = stage.refreshments.visible = true;
        meal.serve(0, true, true);
        const sit = (t) => {
          rig.animate(1 / 30, 'sit', 0, 1);
          meal.update(t, rig, false);
        };
        sit(1.6);
        shot(name + '-rest', [-11.55, 2.16, 9.85], [-10.03, 0.949, 6.94]);
        shot(name + '-lap', [-10.66, 1.35, 7.97], [-10.18, 0.799, 7.01]);
        gaps.push([name, clearance(rig, 0), clearance(rig, 1)]);
        sit(3.1);
        sit(3.69);
        gaps.push([name + ' reach', clearance(rig, 0)]);
        meal.stop(rig);
        stage.refreshments.visible = false;
        const prop = readingPhone();
        const wrist = rig.joints.arms[0][2];
        const hand = wrist.getObjectByName('visitor-phone-hand');
        const palm = wrist.getObjectByName('visitor-palm');
        for (const seated of [true, false]) {
          if (!seated) base.position.set(0, 0, 7.6);
          const [x, , z] = base.position.toArray();
          for (let i = 0; i <= 100; i++) {
            const t = i / 100;
            rig.animate(
              0.0185,
              seated ? 'sit' : 'idle',
              0,
              seated ? 1 : 0,
              false,
              T.MathUtils.smoothstep(t, 0.51, 0.86),
            );
            prop.extend(rig, t, seated);
            if (i >= 20) {
              if (palm.visible || !hand.visible) throw Error('missing or duplicate hand');
              const phone = hand.getObjectByName('Visitor phone');
              const pos = new T.Vector3();
              holdError = Math.max(
                holdError,
                phone.getWorldPosition(pos).distanceTo(hand.getWorldPosition(new T.Vector3())),
              );
            }
            if (i === 23 || i === 46 || i === 88) {
              shot(
                name + '-' + (seated ? 'seat' : 'stand') + '-' + i,
                [x - 1.12, 1.89, z + 2.34],
                [x - 0.08, 1.301, z + 0.17],
              );
            }
            if (!seated && i === 88) {
              shot(name + '-grip', [x - 0.374, 1.53, z + 1.284], [x - 0.202, 1.507, z + 0.53]);
              shot(name + '-angle', [x - 1.1, 1.68, z + 1.244], [x - 0.18, 1.514, z + 0.46]);
            }
          }
          prop.hide();
          if (hand.visible || !palm.visible) throw Error('hand not restored');
        }
        base.remove(rig.group);
      }
      for (const [name, from] of [
        ['front', [7.55, 1.56, 11.41]],
        ['rear', [8.45, 1.5, 2.59]],
        ['side', [5.07, 1.75, 3.54]],
      ])
        shot('cabinet-' + name, from, [7.95, 1.18, 7]);
      return { photos, gaps, holdError };
    });
    for (const [id, data] of Object.entries(photos)) {
      fs.writeFileSync(
        'previews.local/campus/pose-' + id + '.jpg',
        Buffer.from(data.split(',')[1], 'base64'),
      );
    }
    console.log('clearance in metres', gaps, 'grip error', holdError);
    assert.ok(holdError < 0.0001);
    assert.ok(gaps.every((row) => row.slice(1).every((n) => n > -0.001 && n < 0.012)));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
