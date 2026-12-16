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
      p.setDefaultTimeout(60000);
      const errors = [];
      p.on('pageerror', (e) => {
        errors.push(e.message);
        console.log(e.message);
      });
      p.on('console', (m) => {
        if (m.type() === 'error' || m.text().includes('unavailable')) console.log(m.text().slice(0, 200));
      });
      await p.addInitScript((female) => {
        localStorage.setItem('campus-lighting', 'day');
        window.ridePetFrames = 0;
        window.ridePetSounds = 0;
        for (const proto of [OscillatorNode.prototype, AudioBufferSourceNode.prototype]) {
          const start = proto.start;
          proto.start = function (...args) {
            if (document.querySelector('[data-activity=ride]') && this.buffer?.duration > 0.18)
              window.ridePetSounds++;
            return start.apply(this, args);
          };
        }
        if (female)
          localStorage.setItem(
            'campus-visitor-v3',
            JSON.stringify({ style: 'female', palette: 'sage', name: '' }),
          );
      }, mobile);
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
      const open = () => p.locator('.cp-arrival').click();
      const travel = async (id, skip = true) => {
        await title('園區導覽');
        await p.locator('[data-station="' + id + '"]').click();
        if (skip) await btn('略過移動');
        await p.waitForSelector('[data-near="' + id + '"]');
        await wait(150);
      };
      const talk = p.locator('.cp-talk');
      const progress = (axis, limit, sign = 1) =>
        p.waitForFunction(
          ([axis, limit, sign]) => {
            const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
            return s.activity === 'ride' && sign * s.frame[axis] > limit * sign;
          },
          [axis, limit, sign],
        );
      const check = await p.evaluate(async (mobile) => {
        const [
          { makeActor },
          { roadBike },
          { cycleFit },
          { courses, cycleMotion },
          { barista, route, blocks, byId },
        ] = await Promise.all([
          import('/src/campus/actor.ts'),
          import('/src/components/exhibit/jack-props.ts'),
          import('/src/campus/rider.ts'),
          import('/src/campus/cycling.ts'),
          import('/src/campus/navigation.ts'),
        ]);
        const rig = makeActor(true, mobile),
          cycle = cycleMotion();
        const result = {
          dock: byId('bike').at,
          maxGap: 0,
          hits: [],
          lengths: [],
          back: route([8.9, 4.1], barista, [9.61, 5.63]),
          out: route(barista, [8.65, 5.63], [9.61, 5.63]),
        };
        for (const key of ['loop', 'cafe']) {
          const { seconds, length } = courses[key];
          result.lengths.push(length);
          for (let i = 0; i <= 2400; i++) {
            cycle.sample(key, (seconds * i) / 2400);
            rig.animate(1 / 30, 'ride', 0, cycle.roll * 0.72);
            rig.group.rotation.order = 'YXZ';
            rig.group.rotation.y = cycle.yaw;
            const pos = rig.group.position;
            const z = pos.z;
            pos.x = cycle.position.x + z * Math.sin(cycle.yaw);
            pos.z = cycle.position.z + z * Math.cos(cycle.yaw);
            rig.group.updateMatrixWorld(true);
            rig.joints.arms.forEach((arm, index) => {
              const grip = arm[2].getObjectByName('visitor-grip');
              if (!grip.visible) throw Error('missing grip');
              const point = cycle.position.clone();
              grip.getWorldPosition(point);
              const expected = point
                .clone()
                .set((index ? 1 : -1) * cycleFit.handX, roadBike.barY, roadBike.barZ)
                .multiplyScalar(cycleFit.scale)
                .applyAxisAngle(point.clone().set(0, 1, 0), cycle.yaw)
                .add(cycle.position);
              result.maxGap = Math.max(result.maxGap, expected.distanceTo(point));
            });
            for (const offset of [-0.9, 0, 0.9]) {
              const { x, z } = cycle.position.clone().addScaledVector(cycle.tangent, offset);
              const hit = blocks.find(
                ([a, b, w, h]) =>
                  !(a === byId('bike').target[0] && b === byId('bike').target[1]) &&
                  Math.abs(a - x) < w + 0.22 &&
                  Math.abs(b - z) < h + 0.22,
              );
              if (hit && result.hits.length < 4) result.hits.push({ key, i, x, z, hit });
            }
          }
        }
        rig.dispose();
        return result;
      }, mobile);
      console.log('cycle & café paths', mobile, JSON.stringify(check));
      assert.deepEqual(check.hits, []);
      await travel('moldmage');
      await travel('bike');
      await shot('bike-bay', 750);
      await p.mouse.move(mobile ? 151 : 596, 397);
      await p.mouse.wheel(0, mobile ? -150 : -295);
      await shot('bike-frame', 960);
      await p.mouse.down();
      await p.mouse.move(mobile ? 212 : 659, 371, { steps: 6 });
      await p.mouse.up();
      await shot('bike-side', 960);
      await open();
      assert.match(await p.locator('.cp-panel').innerText(), /很喜歡和朋友一起騎山路看美景。/);
      assert.match(await p.locator('.cp-panel').innerText(), /騎一圈約 1 分鐘/);
      await shot('bike-menu');
      // Time the click and the return to the rack in browser time, independent of the simulation clock.
      const startButton = p.getByRole('button', { name: '騎一圈', exact: true });
      await startButton.evaluate((button) => {
        button.addEventListener(
          'click',
          () => {
            const start = performance.now();
            const campus = document.querySelector('.campus');
            const times = [];
            let label;
            const observer = new MutationObserver(() => {
              const now = (performance.now() - start) / 1000;
              const current = campus.querySelector('.cp-tour small')?.textContent;
              if (current && current !== label) {
                times.push(now);
                label = current;
              }
              if (label && campus.dataset.activity !== 'ride' && campus.dataset.near === 'bike') {
                const ends = [...times.slice(1), now];
                window.lap = { seconds: now, captions: times.map((t, i) => ends[i] - t) };
                observer.disconnect();
              }
            });
            observer.observe(campus, {
              attributes: true,
              attributeFilter: ['data-activity', 'data-near'],
              subtree: true,
              childList: true,
              characterData: true,
            });
          },
          { once: true },
        );
      });
      if (mobile) await startButton.tap();
      else await startButton.click();
      await p.waitForSelector('[data-activity=ride]');
      await p.evaluate(() => {
        function sample() {
          const data = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
          if (data.activity === 'ride' && (data.pet || data.goodbye || document.querySelector('.cp-pet'))) {
            window.ridePetFrames++;
          }
          requestAnimationFrame(sample);
        }
        sample();
      });
      const notes = [];
      for (let i = 0; i < 16; i++) {
        await p.waitForFunction(
          (idx) => JSON.parse(document.querySelector('.campus canvas').dataset.stats).stopIndex === idx,
          i,
          { timeout: 17000 },
        );
        const note = p.locator('.cp-tour');
        await note.waitFor();
        notes.push(await note.innerText());
        const box = await note.boundingBox();
        const tool = await p.locator('.cp-tools').boundingBox();
        assert.ok(box.x + box.width <= tool.x || box.y >= tool.y + tool.height);
        await shot('guided-' + i, i === 0 ? 2200 : 1710);
        console.log('stop', i, notes.at(-1).split('\n')[0]);
      }
      assert.equal(new Set(notes).size, 16);
      assert.match(notes[2], /地面控制站/);
      assert.doesNotMatch(notes[2], /遙控器/);
      for (const label of [
        'Drone System',
        'Wifundity AMR',
        'AI PC',
        'MoldMage',
        'BabyFlow',
        'Angleasy',
        'Wi-Thrive',
        '拍貼機',
        '資訊台',
      ])
        assert.ok(notes.some((v) => v.includes(label)));
      await p.waitForSelector('[data-activity=ride]', { state: 'detached' });
      await p.locator('.cp-tour').waitFor({ state: 'detached' });
      assert.deepEqual((await stats()).v, check.dock);
      const { seconds, captions } = await p.evaluate(() => window.lap);
      console.log(
        'Measured lap (seconds)',
        mobile ? 'mobile' : 'desktop',
        seconds,
        'captions',
        captions.map((t) => t.toFixed(2)).join(', '),
      );
      assert.ok(seconds >= 59 && seconds <= 65, 'Expected about a minute from click to dismount');
      assert.equal(captions.length, 16);
      assert.ok(Math.min(...captions) > 2.4);
      assert.ok(check.lengths[1] > 16 && check.lengths[1] < check.lengths[0]);
      await open();
      await btn('騎去喝杯咖啡');
      await p.waitForSelector('[data-activity=ride]');
      await progress(2, -1.7);
      await shot('ride-avenue', 240);
      await progress(0, 6.5);
      await shot('ride-coffee', 60);
      await p.waitForSelector('[data-near=cafe]');
      const pets = await p.evaluate(() => [ridePetFrames, ridePetSounds]);
      console.log('Pet frames & calls during both rides', pets);
      assert.deepEqual(pets, [0, 0]);
      await shot('cafe-arrival', 850);
      await p.locator('.cp-drinks').waitFor();
      await shot('drinks');
      await btn('拿鐵');
      await p.waitForSelector('[data-activity=coffee]');
      await shot('offer', 800);
      await p.locator('.cp-talk[data-speaker="訪客"]').waitFor();
      assert.equal(await talk.innerText(), '謝謝！');
      await shot('received');
      await p.waitForSelector('[data-activity=sit]');
      await shot('back-counter', 1900);
      await p.waitForFunction(() => {
        const { j } = JSON.parse(document.querySelector('.campus canvas').dataset.stats);
        return j[0] === 10.65 && j[1] === 0.55;
      });
      await shot('at-counter');
      const seated = await stats();
      console.log('returned', mobile, seated.j, seated.mug, errors);
      assert.deepEqual(seated.j, [10.65, 0.55]);
      assert.deepEqual(errors, []);
      assert.ok(check.maxGap < 0.001);
      assert.deepEqual(check.hits, []);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
