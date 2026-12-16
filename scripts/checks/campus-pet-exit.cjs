// Exercise the production pet update without waiting between visits.
// Track each pet as it comes out of a planted bed and returns under cover.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:8096/src/campus/campus.json');
    const result = await page.evaluate(async () => {
      const { companions } = await import('/src/campus/companions.ts');
      const { contact } = await import('/src/campus/world.ts');
      const { walkable, distance, hedges } = await import('/src/campus/navigation.ts');
      const { PerspectiveCamera } = await import('/node_modules/three/build/three.module.js');
      const tests = [];
      for (const [aspect, fps] of [
        [390 / 844, 30],
        [1312 / 840, 60],
        [2.25, 20],
      ]) {
        for (const [visitor, jack] of [
          [
            [1, 11],
            [-1, 9],
          ],
          [
            [-6.2, -4.65],
            [-4.7, -4.45],
          ],
          [
            [0, 4],
            [-1.35, 4],
          ],
        ]) {
          const cam = new PerspectiveCamera(45, aspect, 0.075, 92);
          const pet = companions(contact(), () => {}, cam);
          let last,
            tracked = 0,
            travelled = 0,
            completed = 0;
          for (let i = 0; i < fps * 90 && completed < 2; i++) {
            const focus = last?.pos || visitor;
            if (tracked < fps * 3.2) {
              const yaw = (tracked / fps) * 0.65;
              const r = tracked / fps > 1.5 ? 8 : 4;
              cam.position.set(focus[0] + r * Math.sin(yaw), 3.6, focus[1] + r * Math.cos(yaw));
              cam.lookAt(focus[0], 0.49, focus[1]);
              cam.updateMatrixWorld();
            }
            pet.update(1 / fps, i / fps, visitor, jack, 0, true);
            const data = pet.stats();
            if (data && data.scale !== 1) throw Error('Scaled up through the floor');
            if (data && !last && !hedges.some((h) => distance(data.pos, h.home) < 4.06 / fps + 0.01))
              throw Error('Spawned outside the shrubs');
            if (data?.stage === 'leave') {
              if (!last || pet.group.scale.x !== 1) throw Error('Unexpected change of scale');
              const step = distance(last.pos, data.pos);
              if (step > 4.06 / fps) throw Error('Teleport');
              if (
                !walkable(data.pos) &&
                !(
                  data.toGarden &&
                  hedges.some(
                    (h) =>
                      distance(h.home, data.pos) + distance(h.edge, data.pos) <
                      distance(h.home, h.edge) + 0.025,
                  )
                )
              )
                throw Error('Ran through furniture ' + data.pos);
              travelled += step;
              tracked++;
            }
            if (!data && last) {
              if (!last.toGarden || travelled < 1 || !hedges.some((h) => distance(last.pos, h.home) < 0.021))
                throw Error('Disappeared without garden cover ' + JSON.stringify(last));
              tests.push([last.kind, aspect, visitor, tracked / fps, travelled]);
              completed++;
              travelled = tracked = 0;
            }
            last = data;
          }
          if (completed !== 2)
            throw Error('Missing departure ' + aspect + ' ' + visitor + ' ' + JSON.stringify(last));
        }
      }
      return tests;
    });
    assert.equal(result.length, 18);
    console.log(
      result.length,
      'exits passed including camera tracking and zoom',
      result.map((row) => Math.round(row[3] * 10) / 10),
    );
  } finally {
    await browser.close();
  }
})();
