// Bake the real navigation UI and a posed souvenir into small, static materials.
const { chromium } = require('playwright'),
  fs = require('node:fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await b.newPage({ viewport: { width: 1360, height: 1024 }, deviceScaleFactor: 1 });
    await page.goto(process.env.CAMPUS_DEV || 'http://127.0.0.1:8096/campus-preview');
    await page.waitForSelector('[data-render-mode=ready]', { timeout: 60000 });
    await page.getByTitle('園區導覽', { exact: true }).click();
    await page.addStyleTag({
      content:
        '.cp-panel.cp-directory{width:1110px;max-width:none;max-height:none}.cp-panel .cp-map{width:1024px;height:640px;border-radius:0}.cp-panel .cp-pin i{width:62px;height:62px;border-radius:20px}.cp-panel .cp-pin svg{width:38px;height:38px}.cp-map button.cp-pin,.cp-map button.cp-map-home,.cp-map button.cp-map-overlook{font-size:21px}.cp-panel .cp-map-tree{width:64px;height:64px}',
    });
    // The live location is drawn at runtime, never baked into the sign.
    await page.addStyleTag({ content: '.cp-here{display:none!important}' });
    await page.evaluate(() => document.fonts.ready);
    const map = await page.locator('.cp-map').screenshot({ type: 'png' });
    fs.writeFileSync('public/campus/directory.png', map);
    if (process.argv.includes('--map-only')) return;
    const work = await page.evaluate(async () =>
      (await import('/scripts/campus/studio-photo.ts')).workspace(),
    );
    const data = await page.evaluate(async () =>
      (await import('/scripts/campus/studio-photo.ts')).photograph(),
    );
    fs.writeFileSync('public/campus/studio.webp', Buffer.from(work.split(',')[1], 'base64'));
    fs.writeFileSync('public/campus/booth.webp', Buffer.from(data.split(',')[1], 'base64'));
  } finally {
    await b.close();
  }
})();
