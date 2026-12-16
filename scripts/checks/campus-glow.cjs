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
      p.setDefaultTimeout(15000);
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 200));
      });
      await p.addInitScript(() => localStorage.setItem('campus-lighting', 'day'));
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?measure');
      await p.waitForSelector('[data-render-mode=ready]');
      const wait = (t) => p.waitForTimeout(t),
        btn = (name) => p.getByRole('button', { name, exact: true }).click(),
        title = (name) => p.getByTitle(name, { exact: true }).click();
      const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
      const shot = async (name, ms = 330) => {
        await wait(ms);
        await p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      };
      const open = () => p.locator('.cp-prompt button').click();
      const travel = async (id, skip = true) => {
        await title('園區導覽');
        await p.locator('[data-station="' + id + '"]').click();
        if (skip) await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(150);
      };
      // Exercise the full width of each station, including the hard collision
      // edge and offset viewing points such as BabyFlow and Drone.
      const samples = await p.evaluate(async () => {
        const { places, isProject, nearbyPlace, walkable, inReach } =
          await import('/src/campus/navigation.ts');
        const misses = [];
        let count = 0;
        for (const station of places.filter((p) => isProject(p.id))) {
          const [x, z] = station.target;
          for (const side of [-1, -0.5, 0, 0.5, 1]) {
            for (const depth of [z + 1.241, z + 1.62, station.at[1], station.at[1] + 0.52]) {
              const point = [x + (side * station.width) / 2, depth];
              if (!walkable(point)) continue;
              count++;
              if (!inReach(station, point) || nearbyPlace(point) !== station.id)
                misses.push([station.id, point, nearbyPlace(point)]);
            }
          }
        }
        const across = [];
        for (let x = -10.8; x <= -5.9; x += 0.05) {
          const id = nearbyPlace([x, -6.65]);
          if (across.at(-1) !== id) across.push(id);
        }
        return { count, misses, across };
      });
      console.log('proximity', mobile, samples);
      assert.ok(samples.count >= 100);
      assert.deepEqual(samples.misses, []);
      assert.deepEqual(samples.across, ['babyflow', 'moldmage']);

      const prompt = p.locator('.cp-prompt .cp-arrival');
      const check = async (id, night = false) => {
        await p.waitForFunction(
          ({ id, night }) => {
            const s = JSON.parse(document.querySelector('canvas').dataset.stats);
            return s.glow === id && s.night === night && s.spot > 0 === night;
          },
          { id, night },
        );
        assert.match(await prompt.innerText(), /開啟/);
      };
      for (const id of [
        'babyflow',
        'moldmage',
        'amr-robot',
        'ai-pc',
        'drone',
        'esg-board-game',
        'angleasy',
      ]) {
        await travel(id);
        await check(id);
        if (id === 'babyflow') {
          await p.waitForFunction(
            () => JSON.parse(document.querySelector('canvas').dataset.stats).baby === 1,
          );
          await shot('cradle');
          await title('日夜設定');
          await title('切換夜晚');
          await check(id, true);
          await shot('baby-night');
          await title('日夜設定');
          await title('切換白天');
        }
        if (id === 'moldmage') {
          assert.equal((await stats()).baby, 0);
          await shot('lit', 680);
          await title('日夜設定');
          await title('切換夜晚');
          await check(id, true);
          await shot('lit-night');
          await p.keyboard.down('w');
          await p.waitForFunction(
            () => JSON.parse(document.querySelector('canvas').dataset.stats).v[1] < -6.56,
          );
          await wait(300);
          await p.keyboard.up('w');
          await check(id, true);
          assert.match(await prompt.innerText(), /MoldMage/);
          await shot('moldmage-up-close', 520);
          const atFront = await stats();
          console.log('at front', atFront.v, 'Jack', atFront.j);
          await p.keyboard.down('d');
          await p.waitForFunction(
            () => JSON.parse(document.querySelector('canvas').dataset.stats).v[0] > -4.42,
          );
          await p.keyboard.up('d');
          await check(id, true);
          await shot('moldmage-edge', 430);
          console.log('close to right edge', (await stats()).v);
          await title('日夜設定');
          await title('切換白天');
          await p.keyboard.down('s');
          await p.waitForFunction(
            () => JSON.parse(document.querySelector('canvas').dataset.stats).glow === null,
          );
          await p.keyboard.up('s');
          assert.equal(await prompt.count(), 0);
          await p.keyboard.down('w');
          await check(id);
          await p.keyboard.up('w');
          if (mobile) await prompt.tap();
          else await prompt.click();
          await p.locator('.cp-panel').waitFor();
          await p.keyboard.press('Escape');
        }
      }
      await title('回入口');
      await wait(380);
      assert.equal((await stats()).glow, null);
      assert.deepEqual(errors, []);
      console.log('seven bases, manual key approach / exit, day & night passed', mobile);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
