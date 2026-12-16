const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    await p.goto(new URL('/src/campus/campus.json', process.env.SITE || 'http://127.0.0.1:8096/').href);
    const results = await p.evaluate(async () => {
      const { courses, cycleMotion, rideNotes } = await import('/src/campus/cycling.ts');
      const { planters, tree } = await import('/src/campus/navigation.ts');
      const { cycleFit } = await import('/src/campus/rider.ts');
      const { buildRideBike, roadBike } = await import('/src/components/exhibit/jack-props.ts');
      const bike = buildRideBike(cycleFit.saddleY, { bottleCage: false });
      const half =
        (Math.max(bike.frontWheel.position.z, -bike.rearWheel.position.z) + roadBike.wheelRadius) *
        cycleFit.scale;
      const motion = cycleMotion();
      const pots = [...planters.map(([x, z, size]) => [x, z, size * 0.405]), [...tree, 1.68]];
      // Sweep the whole tyre-to-tyre segment, leaving room for handlebars and feet.
      const checks = Object.keys(courses).map((id) => {
        let min = Infinity,
          closest;
        for (let i = 0; i <= Math.ceil(courses[id].seconds * 60); i++) {
          motion.sample(id, i / 60);
          const { x, z } = motion.position,
            { x: dx, z: dz } = motion.tangent;
          for (const [a, b, r] of pots) {
            const t = Math.max(-half, Math.min(half, (a - x) * dx + (b - z) * dz));
            const gap = Math.hypot(x + t * dx - a, z + t * dz - b) - r;
            if (gap < min) {
              min = gap;
              closest = [a, b, i / 60];
            }
          }
        }
        return { id, min, closest };
      });
      return { checks, drone: rideNotes.find((n) => n.exhibit === 'drone').text };
    });
    console.log(JSON.stringify(results));
    assert.match(results.drone, /地面控制站/);
    assert.doesNotMatch(results.drone, /遙控器/);
    for (const check of results.checks) assert.ok(check.min > 0.26, JSON.stringify(check));
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
