const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage({ viewport: { width: 1312, height: 840 } });
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.setDefaultTimeout(45000);
    await p.addInitScript(() => {
      localStorage.setItem('campus-lighting', 'day');
      window.petSounds = [];
      for (const proto of [OscillatorNode.prototype, AudioBufferSourceNode.prototype]) {
        const start = proto.start;
        proto.start = function (...args) {
          if (this.buffer?.duration > 0.18) window.petSounds.push(this.buffer.duration > 0.8 ? 'cat' : 'dog');
          return start.apply(this, args);
        };
      }
      localStorage.setItem(
        'campus-visitor-v3',
        JSON.stringify({ name: 'Henry', palette: 'cream', style: 'male' }),
      );
    });
    await p.goto('http://127.0.0.1:8096/campus-preview?measure');
    await p.waitForSelector('[data-render-mode=ready]');
    const stats = () => p.locator('.campus canvas').evaluate((c) => JSON.parse(c.dataset.stats));
    const go = async (id) => {
      await p.getByTitle('園區導覽', { exact: true }).click();
      await p.locator('[data-station="' + id + '"]').click();
      await p.getByText('略過移動').click();
      await p.waitForSelector('[data-near="' + id + '"]');
      await p.waitForTimeout(660);
    };
    const shot = (id) =>
      p.screenshot({ path: 'previews.local/campus/d-' + id + '.jpg', quality: 93, scale: 'css' });
    await p.getByText('自己逛').click();
    await p.waitForFunction(
      () => JSON.parse(document.querySelector('.campus canvas').dataset.stats).leisureAge > 0.22,
    );
    console.log('Free mode, Jack started', (await stats()).leisure);
    await go('ai-pc');
    assert.ok(!(await stats()).leisure);
    assert.equal(await p.locator('.cp-talk').getAttribute('data-speaker'), 'Jack');
    await go('bike');
    await p.mouse.click(416, 381);
    await p.waitForTimeout(350);
    console.log('stroller', await p.locator('.cp-talk').innerText());
    assert.match(await p.locator('.cp-talk').innerText(), /女兒/);
    await shot('family');
    await go('terrace');
    await p.mouse.click(365, 411);
    await p.waitForTimeout(350);
    assert.match(await p.locator('.cp-talk').innerText(), /收藏/);
    await shot('diecast');
    await go('cafe');
    await p.evaluate(() => {
      window.petSounds = [];
    });
    await p.locator('.cp-arrival').click();
    await p.getByText('熱飲').click();
    await p.getByRole('button', { name: '鮮奶茶' }).click();
    await p.waitForSelector('[data-activity=sit]');
    assert.equal((await stats()).temperature, 'hot');
    await p.waitForFunction(
      () => document.querySelector('.cp-talk').textContent.includes('餅乾好好吃'),
      null,
      { timeout: 115000 },
    );
    const s = await stats();
    assert.equal(s.meal.left, 0);
    assert.equal(s.meal.cookies, 0);
    assert.equal(await p.locator('.cp-talk').getAttribute('data-speaker'), 'Henry');
    await p.waitForTimeout(510);
    await shot('delicious');
    await p.getByTitle('訪客自拍').click();
    await p.locator('.cp-selfie').waitFor();
    await shot('after-tea');
    await p.getByRole('button', { name: '回園區', exact: true }).click();
    await p.waitForSelector('[data-activity=sit]');
    const petSounds = await p.evaluate(() => window.petSounds);
    console.log('End of break', s.meal, 'pet sounds while dining', petSounds);
    assert.deepEqual(petSounds, []);
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
