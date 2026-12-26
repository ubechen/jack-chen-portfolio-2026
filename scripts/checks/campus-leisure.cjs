// Accelerated simulation using the real character rig, meshes & paths, not a wall-clock timer.
const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage();
    p.on('pageerror', (e) => console.error(e.message));
    await p.goto(new URL('/src/campus/campus.json', process.env.SITE || 'http://127.0.0.1:4201/').href);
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
      let seed = 794;
      Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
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
      const { christmas } = await import('/src/campus/christmas.ts');
      const festival = christmas(stage);
      festival.apply({enabled:true, music:false, wish:''});
      festival.update(1,false);
      let elapsed = 0;
      for (let i = 0; i < 44 && Object.keys(frames).length < 18; i++) {
        const dt = 1 / 30;
        // Reproduce the interval between host activities. Pets need this
        // time to complete their own independent garden visits.
        if (i) for (let k = 0; k < 285; k++) pets.update(dt, (elapsed += dt), v.pos, host.pos, 0, true);
        leisure.start(v.pos, true, i === 0);
        if (!leisure.current) {
          for (let k = 0; k < 300; k++) pets.update(dt, (elapsed += dt), v.pos, host.pos, 0, true);
          continue;
        }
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
          pets.update(
            dt,
            elapsed,
            pet ? host.pos : v.pos,
            pet ? v.pos : host.pos,
            0,
            pet || !leisure.current,
          );
          if (pet) pets.pose(rig, base);
          if (!Number.isFinite(rig.group.position.y)) throw Error('invalid rig');
          if (!leisure.current) {
            if (!walkable(host.pos)) problems.push(['invalid endpoint', name, host.pos]);
            if (!pets.activeVisit || j > 1350) break;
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
              : a >
                {
                  bike: 3.5,
                  stroller: 11.25,
                  coffee: 1.42,
                  collection: 2.3,
                  phone: 3,
                  feed: 5.4,
                  book: 6.75,
                  laptop: 3,
                  meal: 3.44,
                  tree: 3,
                  arcade: 3.5,
                  browse: 3,
                  call: 3,
                  hose: 3,
                  vacuum: 3,
                  photo: 3.5,
                }[name])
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
            if (
              [
                'laptop',
                'book',
                'meal',
                'tree',
                'arcade',
                'photo',
                'call',
                'hose',
                'vacuum',
                'feed',
              ].includes(name)
            ) {
              const b = base.position;
              cam.position.copy(
                base.localToWorld(
                  new T.Vector3(
                    name === 'call' ? 1.8 : 2.07,
                    2.13,
                    ['arcade', 'tree', 'hose'].includes(name) ? -1.62 : 1.28,
                  ),
                ),
              );
              cam.lookAt(b.x, 1.09 + b.y, b.z + 0.19);
              if (name === 'feed') {
                cam.position.set(0.18, 1.9, -6.46);
                cam.lookAt(b.x, 1.17, b.z);
              }
              if (name === 'tree') {
                cam.position.set(6.68,2.05,5.63);
                cam.lookAt(2.95,2,1.25);
              }
              if (name === 'vacuum') {
                cam.position.set(x + 2.93, 2.28, z + 2.32);
                cam.lookAt(x + 0.49, 0.89, z + 0.68);
              }
            }
            if (name === 'feed') {
              const held = base.worldToLocal(stage.infant.localToWorld(new T.Vector3(0, 0.79, 0.037)));
              if (held.distanceTo(new T.Vector3(-0.024, 1.026, 0.361)) > 0.02)
                problems.push(['passenger', held.toArray()]);
            }
            renderer.render(scene, cam);
            frames[name] = renderer.domElement.toDataURL('image/jpeg', 0.92);
          }
        }
        if (name) observed[name] = duration;
        leisure.stop();
        if (stage.infant.position.length() > 1e-6 || !stage.pacifier.visible || !stage.straps.visible)
          problems.push(['seat reset', name]);
      }
      festival.apply({enabled:false, music:false, wish:''});
      for(let i=0;i<22;i++){
        leisure.start(v.pos,false);
        if(['tree','feed','stroller'].includes(leisure.current))problems.push(['unavailable',leisure.current]);
        leisure.stop();
      }
      const { strollerTour, strollNotes } = await import('/src/campus/stroll.ts');
      const { planters, byId } = await import('/src/campus/navigation.ts');
      const { courses } = await import('/src/campus/cycling.ts');
      const { feedingSchedule } = await import('/src/campus/feeding.ts');
      const { makeActor } = await import('/src/campus/actor.ts');
      const schedule = feedingSchedule();
      for (const slot of [540, 690, 990]) {
        schedule.clock(slot / 60, 'today');
        schedule.clock((slot + 9) / 60, 'today');
        if (!schedule.due) problems.push(['not deferred', slot]);
        schedule.served();
        schedule.clock((slot - 1) / 60, 'today');
        schedule.clock(slot / 60, 'today');
        if (schedule.due) problems.push(['replay', slot]);
      }
      schedule.clock(9, 'tomorrow');
      if (!schedule.due) problems.push(['next day']);
      schedule.clock(12, 'tomorrow');
      if (schedule.due) problems.push(['nap']);
      const tour = strollerTour(stage.pram);
      if (
        strollNotes.some((n, i) => i && n.at <= strollNotes[i - 1].at) ||
        strollNotes.at(-1).at >= courses.loop.seconds
      )
        problems.push(['narration']);
      for (const female of [true, false]) {
        const visitor = makeActor(true, female);
        const walker = new T.Group();
        walker.add(visitor.group);
        const dest = byId('bike').at;
        const wrist = new T.Vector3(),
          handle = new T.Vector3();
        let error = 0,
          speed = 0;
        for (let j = 0; j <= courses.loop.seconds * 60; j++) {
          walker.position.set(dest[0], 0, dest[1]);
          walker.rotation.y = -3;
          const stride = tour.sample(j / 60, walker);
          speed = Math.max(speed, stride * 60);
          visitor.animate(1 / 60, 'walk', stride, 0);
          tour.hold(visitor);
          stage.roll();
          if (j > 270 && j < (courses.loop.seconds - 4.5) * 60) {
            for (const s of [-1, 1]) {
              handle.set(s * 0.16, 1.111, -0.465);
              stage.pram.localToWorld(handle);
              wrist.set(0, -0.067, 0);
              visitor.joints.arms[s > 0 ? 1 : 0][2].localToWorld(wrist);
              error = Math.max(error, wrist.distanceTo(handle));
            }
          }
          for (const o of [walker, ...stage.wheels]) {
            const { x, z } = o.getWorldPosition(wrist);
            for (const [a, b, w, d] of [...blocks, ...planters]) {
              if (a === -1.76 && b === -9.1) continue;
              const gap = d
                ? Math.hypot(Math.max(0, Math.abs(x - a) - w), Math.max(0, Math.abs(z - b) - d))
                : Math.hypot(x - a, z - b) - w;
              if (gap < (o === walker ? 0.265 : 0.072) && problems.length < 8)
                problems.push(['clearance', j, x, z, a, b]);
            }
          }
        }
        if (!Number.isFinite(error) || error > 0.04 || speed > 3.3)
          problems.push(['grip or speed', female, error, speed]);
        tour.park();
        visitor.dispose();
      }
      return { frames, observed, problems };
    });
    console.log(observed, problems);
    fs.mkdirSync('previews.local/p2/', { recursive: true });
    for (const [id, image] of Object.entries(frames))
      fs.writeFileSync('previews.local/p2/moment-' + id + '.jpg', Buffer.from(image.split(',')[1], 'base64'));
    assert.deepEqual(
      Object.keys(frames).sort(),
      [
        'bike',
        'cat',
        'coffee',
        'collection',
        'dog',
        'phone',
        'stroller',
        'feed',
        'book',
        'laptop',
        'meal',
        'tree',
        'arcade',
        'browse',
        'call',
        'hose',
        'vacuum',
        'photo',
      ].sort(),
    );
    assert.deepEqual(problems, []);
  } finally {
    await b.close();
  }
})();
