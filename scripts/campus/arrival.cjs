// Capture the seasonal and standard loading stills from the live, initial 5:2 projection.
// After a scene change, run with the current dev server: SITE=http://127.0.0.1:8080/ node scripts/campus/arrival.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
const width = 3000, height = width * 2 / 5;
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const stills = {};
  try {
    for (const light of ['day', 'night', 'day-christmas', 'night-christmas']) {
      const p = await browser.newPage({
        viewport: { width, height: height + 78 },
        reducedMotion: 'no-preference',
      });
      const errors = [];
      p.on('pageerror', (error) => errors.push(error.message));
      await p.route('**/*', (route) =>
        new URL(route.request().url()).origin === new URL(site).origin ? route.continue() : route.abort(),
      );
      await p.addInitScript((l) => {
        localStorage.setItem('campus-lighting', l.split('-')[0]);
        localStorage.setItem(
          'campus-christmas-v1',
          JSON.stringify({
            enabled: l.includes('christmas'),
            month: new Date().getMonth(),
            year: new Date().getFullYear(),
          }),
        );
        localStorage.setItem('campus-sound', 'off');
        const raf = requestAnimationFrame.bind(window);
        window.requestAnimationFrame = (fn) =>
          raf((time) => {
            // Hold the first rendered view even when production minifies the frame callback.
            if (document.querySelector('.campus canvas[data-opening]')) return;
            fn(time);
          });
      }, light);
      await p.goto(site + '?intro&measure');
      await p.waitForSelector('.campus[data-render-mode=ready] canvas[data-opening=wide]');
      await p.addStyleTag({ content: '.campus > :not(canvas){visibility:hidden}' });
      const canvas = p.locator('.campus canvas');
      const stats = JSON.parse(await canvas.getAttribute('data-stats'));
      if (stats.intro !== 0 || errors.length) throw Error('Invalid opening frame: ' + errors.join(', '));
      const bytes = await canvas.screenshot({ type: 'png' });
      stills[light] = await p.evaluate(async ({ png, width, height }) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + png;
        await img.decode();
        if (img.width !== width || img.height !== height) throw Error('Unexpected canvas dimensions');
        const surface = document.createElement('canvas');
        surface.width = img.width;
        surface.height = img.height;
        surface.getContext('2d').drawImage(img, 0, 0);
        return surface.toDataURL('image/webp', 0.89).split(',')[1];
      }, { png: bytes.toString('base64'), width, height });
      console.log(light, width, height);
      await p.close();
    }
  } finally {
    await browser.close();
  }
  for (const [light, encoded] of Object.entries(stills))
    fs.writeFileSync('public/campus/arrival-' + light + '.webp', Buffer.from(encoded, 'base64'));
})();
