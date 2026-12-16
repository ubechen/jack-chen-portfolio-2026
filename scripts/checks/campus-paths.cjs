// Run against the Vite preview. Exercise the same data and routing module used in the canvas.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    await p.goto('http://127.0.0.1:8096/campus-preview');
    await p.waitForSelector('[data-render-mode=ready]', { timeout: 60000 });
    const routes = await p.evaluate(async () => {
      const {
        places,
        route,
        walkable,
        distance,
        approachPoint,
        routeToJack,
        clear,
        guideRoute,
        guideSpot,
        isProject,
        advancePath,
      } = await import('/src/campus/navigation.ts');
      const spec = await fetch('/src/campus/campus.json').then((r) => r.json());
      const stops = [...places, { id: 'entry', at: spec.spawn.visitor }];
      const errors = [];
      for (const { id, at: a } of stops) {
        if (!walkable(a)) errors.push({ id, reason: 'blocked' });
        for (const { id: dest, at: b } of stops) {
          if (id === dest) continue;
          const meet = routeToJack(a, b);
          const d = distance(meet.at(-1) ?? a, b);
          if (d > 1.9 || meet.some((p, i) => !clear(meet[i - 1] ?? a, p, b)))
            errors.push({ id, dest, reason: 'Jack', meet, d });
          if (clear(a, b) && distance(a, b) > 1.9 && (meet.length !== 1 || Math.abs(d - 1.35) > 0.001))
            errors.push({ id, dest, reason: 'Jack direct' });
          const r = route(a, b);
          if (!r.length || distance(r.at(-1), b) > 0.001) errors.push({ id, dest, reason: 'missed target' });
          let prev = a;
          for (const q of r) {
            const n = Math.ceil(distance(prev, q) / 0.01);
            for (let i = 1; i <= n; i++) {
              if (!walkable(prev.map((x, j) => x + ((q[j] - x) * i) / n))) {
                errors.push({ id, dest, reason: 'collision' });
                break;
              }
            }
            prev = q;
          }
        }
      }
      for (const [src, dst] of [
        [
          [0, 11],
          [0, 16],
        ],
        [[0, 16], places.find((p) => p.id === 'angleasy').at],
        [
          [10, 4.1],
          [0, 16],
        ],
      ]) {
        const path = route(src, dst);
        if (!path.length || distance(path.at(-1), dst) > 0.001)
          errors.push({ dst, reason: 'exit inaccessible' });
      }
      if (walkable([0, 16.65]) || walkable([-3.46, 13.08]) || walkable([3.46, 13.08]))
        errors.push({ reason: 'escaped path' });
      for (const [src, dst, other] of [
        [spec.spawn.visitor, 'booth', spec.spawn.jack],
        [[10, 4.1], 'terrace', [8.9, 4.1]],
      ]) {
        const goal = approachPoint(
          places.find((p) => p.id === dst),
          src,
        );
        const path = route(src, goal, other);
        if (path.length !== 1 || distance(path[0], goal) > 0.001)
          errors.push({ dst, reason: 'detour', path });
      }
      // Simulate simultaneous movement with the same turn damping, walking speed
      // and collision checks as the render loop, including the BabyFlow release.
      const guided = places.filter((p) => isProject(p.id) || p.id === 'cafe');
      const len = (p, path) => path.reduce((s, q, i) => s + distance(path[i - 1] ?? p, q), 0);
      const face = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
      let pairs = 0,
        maxExtra = 0,
        closest = Infinity;
      for (const dt of [1 / 30, 1 / 60, 0.06]) {
        for (const { at: a, id: src, target } of guided) {
          for (const { at: b, id: dst } of guided) {
            if (src === dst) continue;
            const docks = [guideSpot(src, a, a)];
            if (src === 'esg-board-game') docks.push(guideSpot(src, a, [11.52, -5.35]));
            for (const start of docks) {
              const end = guideSpot(dst, b, a);
              const direct = guideRoute(start, end);
              const walker = (pos, path, dir) => ({ pos, path, dir, look: dir, moved: 0, total: 0 });
              const j = walker(start, direct.slice(), face(start, a)),
                v = walker(a, guideRoute(a, b, end), face(a, target));
              function step(p, q, speed) {
                if (p.path.length) {
                  const old = p.pos;
                  advancePath(p, q, dt, speed, true);
                  if (!clear(old, p.pos, q.pos)) throw Error('Collision ' + src + ' to ' + dst);
                  p.total += distance(old, p.pos);
                  closest = Math.min(closest, distance(q.pos, p.pos));
                }
                const r = p.look - p.dir;
                p.dir += Math.atan2(Math.sin(r), Math.cos(r)) * (1 - Math.exp(-dt * (p === j ? 14 : 9)));
              }
              for (let time = 0; time < 12 && (j.path.length || v.path.length); time += dt) {
                if (src !== 'babyflow' || time > 1.2) step(j, v, 6.7);
                step(v, j, 3.52);
              }
              pairs++;
              const dj = j.total - len(start, direct),
                dv = v.total - len(a, guideRoute(a, b));
              maxExtra = Math.max(maxExtra, dj);
              if (distance(j.pos, end) > 0.01 || distance(v.pos, b) > 0.01 || dj > 0.8 || dv > 1) {
                errors.push({ src, dst, dt, dj, dv, reason: 'escort detour or blocked' });
              }
            }
          }
        }
      }
      return { count: stops.length * (stops.length - 1), pairs, maxExtra, closest, errors };
    });
    console.log(routes.count, 'routes tested', routes.errors.slice(0, 3));
    console.log(
      routes.pairs,
      'paired walks',
      routes.maxExtra,
      'longest extra distance',
      routes.closest,
      'closest spacing',
    );
    assert.equal(routes.errors.length, 0);
  } finally {
    await b.close();
  }
})();
