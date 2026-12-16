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
      await p.addInitScript(() => {
        localStorage.setItem('campus-lighting', 'day');
        window.chirps = 0;
        window.barks = 0;
        const startBuffer = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          if (this.buffer.duration > 0.18 && this.buffer.duration < 0.3) window.barks++;
          if (this.buffer.duration > 0.8 && this.buffer.duration < 0.9) window.chirps++;
          return startBuffer.apply(this, args);
        };
      });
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
      const talk = p.locator('.cp-talk');
      const sequence = await p.evaluate(async () => {
        const { companions } = await import('/src/campus/companions.ts');
        const { contact } = await import('/src/campus/world.ts');
        const samples = [];
        const src = performance
          .getEntriesByType('resource')
          .map((r) => r.name)
          .find((url) => /\/three\.js\?/.test(url));
        const { PerspectiveCamera } = await import(src || '/node_modules/three/build/three.module.js');
        const camera = new PerspectiveCamera(44, 1.5, 0.075, 92);
        camera.position.set(0, 4.9, 11);
        camera.lookAt(0, 0.88, 3.5);
        camera.updateMatrixWorld();

        for (const touch of [null, 'cat', 'dog']) {
          const sim = companions(contact(), () => {}, camera);
          const stays = [];
          let visit = null;
          const visitor = [0, 4];
          for (let i = 0; i < 6000; i++) {
            sim.update(1 / 30, i / 30, visitor, [-1.55, 6.2], 0, true);
            const data = sim.stats();
            if (
              sim.group.children.filter((child) => ['cat', 'dog'].includes(child.name) && child.visible)
                .length > 1
            )
              throw Error('two pets at once');
            if (data && !visit) {
              visit = { kind: data.kind, at: i / 30 };
              stays.push(visit);
            }
            if (data?.seekingJack && visit.guestLength == null) visit.guestLength = i / 30 - visit.at;
            if (data?.seekingJack && data.heart) visit.pettedByJack = true;
            if (data && touch && sim.offer(visitor) === touch) sim.pet(visitor);
            if (!data && visit) {
              visit.length = i / 30 - visit.at;
              visit = null;
            }
          }
          samples.push(stays);
        }
        // Leave free exploration just after petting the cat. Re-enter and
        // interrupt the puppy on its way in. Its greeting should be retried.
        const retry = companions(contact(), () => {}, camera);
        const visitor = [1, 11];
        let active = false,
          interrupted = false,
          puppy = 0;
        for (let i = 0; i < 1100; i++) {
          const t = i / 30;
          const available = !active || (t > 17 && !(interrupted && t < 25));
          retry.update(1 / 30, t, visitor, [-1, 9], 0, available);
          if (!active && retry.offer(visitor) === 'cat') {
            retry.pet(visitor);
            active = true;
            retry.reset();
          }
          if (retry.stats()?.kind === 'dog' && !interrupted) {
            interrupted = true;
            retry.reset();
          }
          if (retry.offer(visitor) === 'dog') {
            puppy = t;
            break;
          }
        }
        if (!active || !interrupted || !puppy || puppy > 31) throw Error('Lost puppy on return ' + puppy);
        return samples;
      });
      const [firstCat, firstDog] = sequence[1];
      assert.equal(firstCat.kind, 'cat');
      assert.equal(firstDog.kind, 'dog');
      const gap = firstDog.at - firstCat.at - firstCat.length;
      console.log('puppy after petted cat', gap);
      assert.ok(gap >= 3.99 && gap <= 4.08);
      assert.ok(sequence[0][1].at >= 38 && sequence[0][1].at < 44.1);
      for (let i = 0; i < 2; i++) {
        const kind = i === 0 ? 'cat' : 'dog';
        const [normal, reward, other] = [sequence[0], sequence[i + 1], sequence[2 - i]].map((s) =>
          s.filter((item) => item.kind === kind),
        );
        console.log(
          'frequency',
          kind,
          normal.length,
          reward.length,
          other.length,
          'duration',
          normal[0].length,
          reward[0].length,
        );
        assert.ok(normal[0].pettedByJack && !reward[0].pettedByJack);
        assert.ok(reward[0].length > normal[0].guestLength + 3);
        assert.ok(other[1].at - other[0].at >= 68);
        assert.ok(reward[1].at - reward[0].at < normal[1].at - normal[0].at);
        assert.ok(Math.abs(other[0].length - normal[0].length) < 1e-6);
      }
      const awake = p.getByRole('button', { name: '自己逛' });
      if (mobile) await awake.tap();
      else await awake.click();
      await p.mouse.wheel(0, -800);
      const waitPet = async (kind, stage) =>
        p.waitForFunction(
          ([kind, stage]) => {
            const s = JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet;
            return s && s.kind === kind && s.stage === stage;
          },
          [kind, stage],
        );
      await p.evaluate(() => {
        window.departures = { cat: [], dog: [] };
        function record() {
          const pet = JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet;
          if (pet?.stage === 'leave') window.departures[pet.kind].push(pet);
          requestAnimationFrame(record);
        }
        record();
      });
      for (const [kind, name] of [
        ['cat', '摸摸小貓'],
        ['dog', '摸摸小狗'],
      ]) {
        await waitPet(kind, 'greet');
        const action = p.getByRole('button', { name, exact: true });
        await action.waitFor();
        await shot(kind + '-invite', 390);
        if (mobile) await action.tap();
        else await action.click();
        await action.waitFor({ state: 'detached' });
        await p.waitForFunction(
          () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet?.heart,
        );
        await shot(kind + '-pet', 390);
        const state = (await stats()).pet;
        console.log(mobile, kind, state);
        assert.equal(state.trust, 1);
        assert.ok(state.next > 47 && state.next <= 52);
        await shot(kind + '-joy', 940);
        await wait(3520);
        assert.equal((await stats()).pet.kind, kind);
        assert.equal(await action.count(), 0);
        if (kind === 'cat') {
          await waitPet(kind, 'leave');
          await shot('run-out', 130);
          const { width, height } = p.viewportSize();
          await p.mouse.move(width * 0.63, height * 0.52);
          await p.mouse.down();
          await p.mouse.move(width * 0.35, height * 0.52, { steps: 8 });
          await p.mouse.up();
          assert.equal(await p.evaluate(() => window.barks), 0);
        } else {
          await title('園區導覽');
          await p.locator('[data-station="bike"]').click();
        }
        await p.waitForFunction(
          () => !JSON.parse(document.querySelector('.campus canvas').dataset.stats).pet,
        );
        const frames = await p.evaluate((k) => window.departures[k], kind);
        console.log('exit', kind, frames.length, frames[0]?.pos, frames.at(-1)?.pos, frames.at(-1)?.offFor);
        assert.ok(frames.length > 1 && frames.every((f) => f.scale === 1));
        assert.ok(frames.at(-1).toGarden);
      }
      assert.equal(await p.evaluate(() => window.chirps), 2);
      console.log('Two meows, two puppy calls', await p.evaluate(() => [window.chirps, window.barks]));
      assert.equal(await p.evaluate(() => window.barks), 2);
      assert.deepEqual(errors, []);
      console.log('pet interactions PASS', mobile);
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
