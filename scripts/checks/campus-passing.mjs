// Run with node --test scripts/checks/campus-passing.mjs. Use the real campus obstacles.
import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

test('Jack gives pedestrians a straight path at normal speed and at a sprint', async (t) => {
  const vite = await createServer({
    cacheDir: 'node_modules/.vite-passing-test',
    server: { middlewareMode: true, ws: false, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const nav = await vite.ssrLoadModule('/src/campus/navigation.ts');
  const dt = 1 / 30;
  let tested = 0;
  for (const speed of [3.52, 5.9]) {
    for (let x = -11; x <= 11; x += 1.5) {
      for (let z = -6; z <= 13; z += 1.5) {
        for (let i = 0; i < 8; i++) {
          const dir = (Math.PI * i) / 4;
          const at = (d) => [x + Math.sin(dir) * d, z + Math.cos(dir) * d];
          const start = at(0), end = at(5.5);
          if (!nav.walkable(start) || !nav.clear(start, end)) continue;
          const guest = { pos: start, dir, path: [end] };
          const jack = { pos: at(2.7), dir: 0, path: [] };
          for (let n = 0; n < 5 / dt && guest.path.length; n++) {
            const yielding = nav.yieldToVisitor(jack, guest.pos, end, dt, 1.42);
            nav.advancePath(guest, jack, dt, speed, false, yielding);
            guest.dir = guest.look;
            assert(nav.walkable(jack.pos, guest.pos), 'collision from ' + start + ' to ' + end);
            assert(guest.path.length <= 1, 'detour from ' + start + ' to ' + end);
          }
          assert(nav.distance(guest.pos, end) < 0.05, 'blocked from ' + start + ' to ' + end);
          tested++;
        }
      }
    }
  }
  assert(tested > 0);
  t.diagnostic(tested + ' unobstructed crossings');
});
