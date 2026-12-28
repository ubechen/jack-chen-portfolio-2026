const fs = require('fs'),
  { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto(process.env.SITE || 'http://127.0.0.1:4186/jack-chen-portfolio-2026/campus-preview?measure');
    await p.waitForSelector('[data-render-mode=ready]');
    const canvas = p.locator('.campus canvas');
    await canvas.evaluate((c) => {
      const rec = new MediaRecorder(c.captureStream(30), {
          mimeType: 'video/webm;codecs=vp9',
          videoBitsPerSecond: 4900000,
        }),
        data = [];
      rec.ondataavailable = (e) => data.push(e.data);
      window.endRecording = () =>
        new Promise((done) => {
          rec.onstop = () => {
            const f = new FileReader();
            f.onloadend = () => done(f.result);
            f.readAsDataURL(new Blob(data));
          };
          rec.stop();
        });
      rec.start();
    });
    await p.waitForTimeout(1800);
    await p.getByRole('button', { name: '選專案', exact: true }).click();
    await p.locator('.cp-guide-list button').filter({ hasText: 'MoldMage' }).click();
    await p.waitForSelector('[data-near=moldmage]', { timeout: 15000 });
    await p.waitForTimeout(2700);
    const video = await p.evaluate(() => endRecording());
    fs.writeFileSync('previews.local/campus/guide.webm', Buffer.from(video.split(',')[1], 'base64'));
    console.log('video', video.length, await canvas.getAttribute('data-stats'));
  } finally {
    await browser.close();
  }
})();
