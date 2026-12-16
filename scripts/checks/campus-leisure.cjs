// Accelerated simulation using the real character rig, meshes & paths, not a wall-clock timer.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    p.on('pageerror', (e) => console.error(e.message));
    await p.goto('http://127.0.0.1:8096/src/campus/campus.json');
    const { frames, observed, problems } = await p.evaluate(async () => {
      const [
        { world, contact },
        { leisureTime },
        { actor },
        { companions },
        { advancePath, walkable, hedges, distance, blocks },
        T,
      ] = await Promise.all([
        import('/src/campus/world.ts'),
        import('/src/campus/leisure.ts'),
        import('/src/campus/actor.ts'),
        import('/src/campus/companions.ts'),
        import('/src/campus/navigation.ts'),
        import('/node_modules/three/build/three.module.js'),
      ]);
      const cam = new T.PerspectiveCamera(47, 1.4, 0.06, 90),
        stage = world(),
        rig = await actor(),
        pets = companions(contact(), () => {}, cam);
      const scene = new T.Scene(),
        renderer = new T.WebGLRenderer({ antialias: true });
      renderer.setSize(700, 500, false);
      const base = new T.Group(),
        host = { base, rig, pos: [-1, 9], look: 0, dir: 0, path: [], moved: 0 },
        v = { pos: [1, 11], path: [] };
      base.add(rig.group, contact());
      const sun = new T.DirectionalLight(0xfff0df, 2.13);
      sun.position.set(10, 19, 8);
      scene.background = new T.Color(0xabe0f5);
      scene.add(stage.root, pets.group, base, new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76), sun);
      const leisure = leisureTime(host, stage, pets),
        observed = {},
        frames = {},
        problems = [];
      for (const { edge } of hedges) if (!walkable(edge)) problems.push(['bed', edge]);
      let elapsed = 0;
      for (let i = 0; i < 22 && Object.keys(frames).length < 7; i++) {
        const dt = 1 / 30;
        leisure.start(v.pos);
        let name = leisure.current,
          duration = 0;
        for (let j = 0; j < 1400; j++) {
          elapsed += dt;
          host.moved = 0;
          if (host.path.length) advancePath(host, v, dt, 2.58);
          leisure.update(dt);
          host.dir += Math.atan2(Math.sin(host.look - host.dir), Math.cos(host.look - host.dir)) * 0.27;
          const [x, z] = host.pos;
          base.position.set(x, 0, z);
          base.rotation.y = host.dir;
          const [pose, phase] = leisure.pose() || [host.moved ? 'walk' : 'idle', 0];
          rig.animate(dt, pose, host.moved, phase);
          leisure.after();
          const pet = leisure.petVisit();
          pets.update(dt, elapsed, pet ? host.pos : v.pos, pet ? v.pos : host.pos, 0, true);
          if (pet) pets.pose(rig, base);
          if (!Number.isFinite(rig.group.position.y)) throw Error('invalid rig');
          if (!leisure.current) {
            if (!walkable(host.pos)) problems.push(['invalid endpoint', name, host.pos]);
            if (!pets.busy || j > 1350) break;
            continue;
          }
          const a = (duration = leisure.age);
          if (name === 'stroller' && a > 2.4 && a < 21.9) {
            const { x, z } = stage.pram.position;
            const bump = blocks.find(
              ([u, w, r, d]) => Math.abs(x - u) < r + 0.22 && Math.abs(z - w) < d + 0.22,
            );
            if (bump && problems.length < 8) problems.push(['stroller', a, x, z, bump]);
          }
          if (
            !frames[name] &&
            (pet
              ? pets.stats()?.heart
              : a > { bike: 3.5, stroller: 11.25, coffee: 1.42, collection: 2.3, phone: 3 }[name])
          ) {
            cam.position.set(
              x + (name === 'collection' ? -2.25 : 2.19),
              2.23,
              z + (name === 'phone' ? 3 : 2.13),
            );
            cam.lookAt(x, 1, z);
            if (name === 'stroller' || name === 'bike') {
              cam.position.set(x + 3.5, 2.46, z + 2.05);
              cam.lookAt(x, 0.978, z + 0.46);
            }
            if (name === 'phone') {
              cam.position.set(x + 0.43, 1.88, z + 3);
              cam.lookAt(x, 0.92, z);
            }
            if (name === 'stroller') {
              cam.position.set(x - 1.65, 2.22, z + 3.62);
              cam.lookAt(x - 0.32, 1, z);
            }
            if (name === 'coffee' || pet) {
              cam.position.set(x + 2.2, 2.34, z + 2.28);
              cam.lookAt(x, 0.91, z);
            }
            renderer.render(scene, cam);
            frames[name] = renderer.domElement.toDataURL('image/jpeg', 0.92);
          }
        }
        if (name) observed[name] = duration;
        leisure.stop();
      }
      return { frames, observed, problems };
    });
    console.log(observed, problems);
    for (const [id, image] of Object.entries(frames))
      fs.writeFileSync(
        'previews.local/campus/moment-' + id + '.jpg',
        Buffer.from(image.split(',')[1], 'base64'),
      );
    assert.deepEqual(Object.keys(frames).sort(), [
      'bike',
      'cat',
      'coffee',
      'collection',
      'dog',
      'phone',
      'stroller',
    ]);
    assert.deepEqual(problems, []);
  } finally {
    await b.close();
  }
})();
