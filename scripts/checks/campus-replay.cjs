const fs = require('fs'),
  { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto(process.env.SITE || 'http://127.0.0.1:8096/campus-preview?measure');
    p.setDefaultTimeout(55000);
    await p.waitForSelector('[data-render-mode=ready]');
    const canvas = p.locator('.campus canvas');
    const record = () =>
      canvas.evaluate((c) => {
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
            rec.stream.getTracks().forEach((t) => t.stop());
          });
        rec.start();
      });
    const finish = async (name) => {
      const video = await p.evaluate(() => endRecording());
      fs.writeFileSync('previews.local/campus/' + name + '.webm', Buffer.from(video.split(',')[1], 'base64'));
      console.log('recorded', name, video.length);
    };
    const map = () => p.getByTitle('園區導覽', { exact: true }).click();
    const button = (name) => p.getByRole('button', { name, exact: true }).click();
    const station = async (id, skip = false) => {
      await map();
      await p.locator('[data-station=' + id + ']').click();
      if (skip) await button('略過移動');
      await p.waitForSelector('[data-near=' + id + ']');
      await p.waitForTimeout(580);
    };
    await station('amr-robot', true);
    await record();
    await p.waitForTimeout(680);
    await station('ai-pc');
    await station('drone');
    await p.waitForTimeout(730);
    await finish('escort');
    await map();
    await p.locator('.cp-map-home').click();
    await record();
    await button('走出拱門');
    await p.waitForFunction(() =>
      JSON.parse(document.querySelector('canvas').dataset.stats).goodbye?.every((a) => a.stage === 'wait'),
    );
    await p.waitForTimeout(550);
    await button('走回園區');
    await p.waitForFunction(() => !JSON.parse(document.querySelector('canvas').dataset.stats).goodbye);
    await p.waitForTimeout(400);
    await finish('wave');
  } finally {
    await browser.close();
  }
})();
