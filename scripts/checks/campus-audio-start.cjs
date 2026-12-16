const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';

async function verify(browser, action) {
  const mobile = action === 'touch';
  const p = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1180, height: 760 },
    isMobile: mobile,
    hasTouch: mobile,
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(23000);
  await p.addInitScript(
    (waitForInput) => {
      // Some headless builds always allow autoplay. Hold the actual audio
      // clock until a trusted gesture to also cover the restricted case.
      let blocked = waitForInput;
      for (const event of ['keydown', 'pointerdown', 'pointerup', 'touchend', 'click']) {
        window.addEventListener(
          event,
          (e) => {
            if (e.isTrusted && !(waitForInput === 'touch' && event === 'pointerdown')) blocked = false;
          },
          true,
        );
      }
      // Tap the real Web Audio output, without changing speaker volume or routing.
      window.probe = { notes: 0, peak: 0, contexts: [] };
      window.AudioContext = class extends AudioContext {
        constructor() {
          super();
          if (blocked) void this.suspend();
          probe.contexts.push(this);
          this.tap = this.createAnalyser();
          this.tap.fftSize = 2048;
          const data = new Float32Array(this.tap.fftSize);
          setInterval(() => {
            this.tap.getFloatTimeDomainData(data);
            probe.peak = Math.max(probe.peak, ...data);
          }, 30);
        }
        resume() {
          if (blocked) return Promise.reject(new DOMException('Waiting for input', 'NotAllowedError'));
          return super.resume();
        }
        createOscillator() {
          const osc = super.createOscillator();
          const start = osc.start;
          osc.start = function (...args) {
            if (osc.type === 'sine' && osc.frequency.value > 120 && osc.frequency.value < 590) probe.notes++;
            return start.apply(this, args);
          };
          return osc;
        }
      };
      const connect = GainNode.prototype.connect;
      GainNode.prototype.connect = function (node, ...args) {
        if (node === this.context.destination && this.context.tap) connect.call(this, this.context.tap);
        return connect.call(this, node, ...args);
      };
    },
    action === 'auto' ? false : action,
  );
  const toggle = p.locator('[data-audio-toggle]');
  const status = () =>
    p.evaluate(() => ({
      contexts: probe.contexts.map((c) => c.state),
      notes: probe.notes,
      peak: +probe.peak.toFixed(5),
      title: document.querySelector('[data-audio-toggle]').title,
    }));
  await p.goto(site, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('[data-render-mode=ready]');
  await p.waitForTimeout(720);
  const before = await status();
  console.log(action, 'before', JSON.stringify(before));
  const welcome = p.getByRole('button', { name: '自己逛', exact: true });
  if (action === 'auto') {
    assert.ok(before.peak > 0.001);
  } else {
    assert.equal(before.peak, 0);
    if (action === 'touch') await welcome.tap();
    if (action === 'mouse') await welcome.click();
    if (action === 'keyboard') await p.keyboard.press('ArrowRight');
    if (action === 'toggle') await toggle.click();
  }
  await p.waitForFunction(() => probe.peak > 0.001 && probe.notes >= 3, null, { timeout: 3000 });
  const playing = await status();
  console.log(action, 'playing', JSON.stringify(playing));
  assert.deepEqual(playing.contexts, ['running']);
  assert.equal(playing.title, '關閉音效');
  await toggle.click();
  await p.waitForFunction(() => probe.contexts[0].state === 'suspended');
  const off = await status();
  await p.keyboard.press('ArrowLeft');
  await p.waitForTimeout(670);
  assert.equal((await status()).notes, off.notes);
  if (action === 'auto') {
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForSelector('[data-render-mode=ready]');
    await p.keyboard.press('ArrowUp');
    await p.waitForTimeout(540);
    assert.equal((await status()).peak, 0);
    assert.equal((await status()).title, '開啟音效');
    await toggle.click();
    await p.waitForFunction(() => probe.peak > 0.001);
  }
  assert.deepEqual(errors, []);
  await p.close();
  console.log(action, 'PASS');
}

(async () => {
  for (const policy of ['no-user-gesture-required', 'document-user-activation-required']) {
    const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=' + policy] });
    try {
      for (const action of policy.startsWith('no-') ? ['auto'] : ['mouse', 'touch', 'keyboard', 'toggle']) {
        await verify(browser, action);
      }
    } finally {
      await browser.close();
    }
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
