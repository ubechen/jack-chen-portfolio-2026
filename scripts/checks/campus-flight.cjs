const { chromium } = require('playwright');
const assert = require('node:assert/strict');

// Test against actual generated city faces and transformed aircraft vertices.
// Swept bounds include wing tips, tail, and retractable landing gear.
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.route('**/flight-check.html', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<html></html>' }),
    );
    await page.goto(new URL('/flight-check.html', process.env.SITE || 'http://127.0.0.1:8096').href);
    const metrics = await page.evaluate(async () => {
      const { landscape } = await import('/src/campus/landscape.ts');
      const { runway } = await import('/src/campus/songshan.ts');
      let city;
      const { flight } = landscape({
        add(sky, mesh) {
          city = mesh;
        },
      });
      const { plane } = flight;
      const Box = city.geometry.boundingBox.constructor;
      const tips = city.children.find((o) => o.isPoints).geometry.getAttribute('position');
      const ratio = (tips.getY(4) + 9.6) / (tips.getY(0) + 9.6);
      const xyz = city.geometry.getAttribute('position');
      const obstacles = [];
      for (let i = 0; i < xyz.count; i += 4) {
        const face = new Box().setFromArray(xyz.array.subarray(i * 3, i * 3 + 12));
        // The runway and its painted markings are meant to touch the wheels.
        if (face.max.y > runway.y + 0.04 && face.max.z >= runway.z - 2 && face.min.z <= runway.z + 2)
          obstacles.push(face);
      }
      let previous,
        hit,
        minGround = Infinity,
        visible = 0,
        maxSpan = 0,
        crossing = Infinity,
        roll = false,
        retracted = false;
      for (let f = 0; f <= 42 * 60; f++) {
        flight.advance(36 + f / 60, false);
        if (!plane.visible) {
          previous = undefined;
          continue;
        }
        visible++;
        const box = new Box().setFromObject(plane, true);
        const swept = previous ? previous.union(box) : box;
        previous = box;
        maxSpan = Math.max(maxSpan, runway.z - swept.min.z, swept.max.z - runway.z);
        minGround = Math.min(minGround, box.min.y - runway.y);
        if (plane.position.x > 40 && plane.children[0].visible) roll = true;
        if (plane.position.x < 20 && !plane.children[0].visible) retracted = true;
        if (swept.min.x <= tips.getX(0) && swept.max.x >= tips.getX(0))
          crossing = Math.min(crossing, swept.min.y - tips.getY(0));
        if (!hit) {
          const obstacle = obstacles.find((o) => swept.intersectsBox(o));
          if (obstacle) hit = { time: f / 60, obstacle, swept: swept.clone() };
        }
      }
      flight.advance(0, true);
      const still = plane.position.clone();
      flight.advance(12, true);
      return {
        visible,
        ratio,
        obstacles: obstacles.length,
        maxSpan,
        minGround,
        crossing,
        roll,
        retracted,
        static: plane.position.equals(still),
        hit,
      };
    });
    console.log(metrics);
    assert.ok(metrics.visible >= 2340 && metrics.obstacles > 0 && metrics.maxSpan < 2);
    assert.ok(metrics.minGround >= -1e-5 && metrics.minGround < 0.001);
    assert.ok(metrics.crossing > 0 && Number.isFinite(metrics.crossing));
    assert.ok(metrics.roll && metrics.retracted && metrics.static);
    assert.equal(metrics.hit, undefined);
    assert.ok(Math.abs(metrics.ratio - 244.8 / 508) < 0.00001);
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
