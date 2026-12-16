// Capture the seasonal and standard loading stills from the live, initial 5:2 projection.
// Run with the Vite preview open, after changing the layout of the campus.
const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const stills = {};
  try {
    for (const light of ['day', 'night', 'day-christmas', 'night-christmas']) {
      const p = await browser.newPage({
        viewport: { width: 2000, height: 878 },
        reducedMotion: 'no-preference',
      });
      p.on('pageerror', console.error);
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
            if (fn.name === 'frame' && document.querySelector('.campus canvas[data-opening]')) return;
            fn(time);
          });
      }, light);
      await p.goto((process.env.SITE || 'http://127.0.0.1:8096/campus-preview') + '?intro&measure');
      await p.waitForSelector('.campus[data-render-mode=ready] canvas[data-opening=wide]');
      await p.addStyleTag({ content: '.campus > :not(canvas){visibility:hidden}' });
      const canvas = p.locator('.campus canvas');
      const bytes = await canvas.screenshot({ type: 'png' });
      stills[light] = await p.evaluate(async (png) => {
        const img = new Image();
        img.src = 'data:image/png;base64,' + png;
        await img.decode();
        if (img.width !== 2000 || img.height !== 800) throw Error('Unexpected canvas dimensions');
        const surface = document.createElement('canvas');
        surface.width = img.width;
        surface.height = img.height;
        surface.getContext('2d').drawImage(img, 0, 0);
        return surface.toDataURL('image/webp', 0.86).split(',')[1];
      }, bytes.toString('base64'));
      await p.close();
    }
  } finally {
    await browser.close();
  }
  for (const [light, encoded] of Object.entries(stills))
    fs.writeFileSync('public/campus/arrival-' + light + '.webp', Buffer.from(encoded, 'base64'));
})();
