const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await b.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        deviceScaleFactor: 2,
        hasTouch: mobile,
        isMobile: mobile,
      });
      p.setDefaultTimeout(65000);
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 200));
      });
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (t) => p.waitForTimeout(t),
        btn = (name) => p.getByRole('button', { name, exact: true }).click(),
        title = (name) => p.getByTitle(name, { exact: true }).click();
      const shot = async (name, ms = 330) => {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      };
      const click = (loc) => (mobile ? loc.tap() : loc.click());
      const map = async (name) => {
        await click(p.getByTitle('園區導覽', { exact: true }));
        await p.locator('.cp-here span').waitFor();
        await p.evaluate(() => document.fonts.ready);
        await wait(130);
        const report = await p.evaluate(async () => {
          const c = document.querySelector('.campus canvas');
          const [x, , z] = JSON.parse(c.dataset.stats).frame;
          const { mapPoint } = await import('/src/campus/plan.ts');
          const marker = document.querySelector('.cp-here');
          const label = marker.querySelector('span').getBoundingClientRect(),
            map = marker.parentElement.getBoundingClientRect();
          const point = [parseFloat(marker.style.left), parseFloat(marker.style.top)];
          const overlap = Array.from(marker.parentElement.querySelectorAll('button'))
            .filter((b) => {
              const r = b.getBoundingClientRect();
              return (
                r.left < label.right && r.right > label.left && r.top < label.bottom && r.bottom > label.top
              );
            })
            .map((b) => b.textContent);
          return {
            x,
            z,
            point,
            expected: mapPoint(x, z),
            text: marker.innerText,
            inBounds:
              label.left >= map.left &&
              label.right <= map.right &&
              label.top >= map.top &&
              label.bottom <= map.bottom,
            overlap,
          };
        });
        console.log(mobile, name, report.x, report.z, report.point, report.overlap);
        await shot(name, 50);
        assert.ok(report.inBounds);
        assert.equal(report.text.trim(), 'You are here');
        assert.deepEqual(report.overlap, []);
        assert.ok(report.point.every((v, i) => Math.abs(v - report.expected[i]) < 0.04));
        return report;
      };
      const close = async () => {
        await p.keyboard.press('Escape');
        await wait(150);
      };
      const travel = async (id) => {
        await click(p.locator('[data-station="' + id + '"]'));
        await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(300);
      };
      const first = await map('map');
      const bikePin = await p.locator('[data-station=bike]').boundingBox();
      const esgPin = await p.locator('[data-station=esg-board-game]').boundingBox();
      const labPin = await p.locator('[data-station=moldmage]').boundingBox();
      assert.ok(bikePin.x + bikePin.width < esgPin.x && Math.abs(bikePin.y - esgPin.y) < 2);
      assert.ok(bikePin.y > labPin.y + labPin.height);
      assert.equal(await p.locator('[data-station=bike] span').innerText(), '腳踏車');
      assert.equal(await p.locator('[data-station=drone] i svg:first-child circle').count(), 4);
      await close();
      await btn('自己逛');
      await p.keyboard.down('w');
      await wait(810);
      await p.keyboard.up('w');
      const next = await map('map-walk');
      assert.ok(next.point[1] < first.point[1]);
      for (const id of [
        'babyflow',
        'moldmage',
        'amr-robot',
        'ai-pc',
        'drone',
        'esg-board-game',
        'angleasy',
        'studio',
        'media',
        'bike',
        'cafe',
        'terrace',
        'card',
        'booth',
        'bench',
      ]) {
        await travel(id);
        const mark = await map('map-' + id);
        if (id === 'bike') {
          assert.ok(Math.abs(mark.point[0] - 41) < 6 && Math.abs(mark.point[1] - 46) < 1);
          if (mobile) {
            await p.setViewportSize({ width: 320, height: 660 });
            await wait(420);
            await shot('map-narrow');
            const narrow = await p.evaluate(() => {
              const nodes = [
                ...document.querySelectorAll('.cp-map .cp-pin span, .cp-map .cp-pin i, .cp-here span'),
              ];
              const rects = nodes.map((n) => n.getBoundingClientRect());
              return nodes
                .filter(
                  (n, i) =>
                    n.scrollHeight > n.clientHeight + 1 ||
                    rects.some((b, j) => {
                      const a = rects[i];
                      return (
                        j !== i &&
                        a.left < b.right &&
                        a.right > b.left &&
                        a.top < b.bottom &&
                        a.bottom > b.top
                      );
                    }),
                )
                .map((n) => n.outerHTML.slice(0, 80));
            });
            console.log('narrow', narrow);
            assert.deepEqual(narrow, []);
            await p.setViewportSize({ width: 390, height: 844 });
            await wait(330);
          }
        }
      }
      await close();
      await p.locator('.cp-arrival').click();
      await p.waitForSelector('[data-activity=sit]');
      await wait(710);
      const seat = await map('map-seat');
      assert.ok(Math.abs(seat.z - 6.8) < 0.01);
      await p.locator('.cp-map-home').click();
      await btn('走出拱門');
      await p.getByRole('button', { name: '走回園區' }).waitFor();
      await wait(1750);
      const outside = await map('map-outside');
      assert.ok(outside.z > 13 && outside.point[1] > 94);
      await close();
      await title('回入口');
      await wait(950);
      if (!mobile) {
        const point = await p.locator('canvas').boundingBox();
        await p.mouse.click(point.width * 0.76, point.y + point.height * 0.43);
      } else {
        await btn('自己逛');
        await p.keyboard.down('w');
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] <= 9.86,
        );
        await p.keyboard.up('w');
        await p.keyboard.down('d');
        await p.waitForFunction(() => JSON.parse(document.querySelector('canvas').dataset.stats).v[0] >= 2.4);
        await p.keyboard.up('d');
        await wait(670);
        await p.touchscreen.tap(305, 395);
      }
      await p.waitForSelector('[data-near=directory]');
      await shot('kiosk', 920);
      await map('map-kiosk');
      assert.deepEqual(errors, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
