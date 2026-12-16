const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const site = process.env.SITE || 'http://127.0.0.1:8096/campus-preview';
const media = [
  'https://youtu.be/qaK3KMxjp8I?si=CFIdCu7C0KhYEImh',
  'https://youtu.be/AsX7Y50k_e0?si=w1BRO1wms3ym6LMt',
  'https://www.facebook.com/angleasy.go',
];
const patents = ['11672443', '11857839', '11751719'].map(
  (id) => 'https://patents.google.com/patent/US' + id + 'B2/en',
);
async function checkLinks(root, hrefs) {
  for (const href of hrefs) {
    const a = root.locator('a[href="' + href + '"]');
    assert.equal(await a.count(), 1, href);
    assert.ok(await a.isVisible());
    assert.equal(await a.getAttribute('target'), '_blank');
    assert.match(await a.getAttribute('rel'), /noreferrer/);
  }
  assert.ok(await root.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
}
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const mobile of [false, true]) {
      const p = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1312, height: 840 },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: mobile ? 2 : 1,
      });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      const press = (l) => (mobile ? l.tap() : l.click());
      const shot = (name) =>
        p.screenshot({
          path: 'previews.local/campus/' + (mobile ? 'm-' : 'd-') + name + '.jpg',
          scale: 'css',
          quality: 93,
        });
      const checkAnchor = async (id) => {
        await p.locator(id).waitFor();
        await p.waitForTimeout(1650);
        const box = await p.locator(id).boundingBox();
        console.log(id, Math.round(box.y));
        assert.ok(box.y >= 60 && box.y < 360, 'Anchor out of view: ' + id);
      };
      await p.goto(site, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('[data-render-mode=ready]');
      await press(p.getByTitle('園區導覽', { exact: true }));
      await press(p.locator('[data-station=angleasy]'));
      await press(p.getByText('略過移動'));
      await p.waitForSelector('[data-near="angleasy"]');
      await press(p.locator('.cp-arrival'));
      const panel = p.locator('.cp-panel');
      await checkLinks(panel, media);
      assert.match(await panel.innerText(), /共同發明人/);
      await p.waitForTimeout(580);
      await shot('angle-campus');
      await press(panel.getByRole('link', { name: '影片與專利' }));
      await checkAnchor('#angleasy-resources');
      const resources = p.locator('#resources');
      await checkLinks(resources, [...media, ...patents.slice(0, 2), 'https://ubechen.github.io/angleasy/']);
      assert.equal(await resources.locator('article').count(), 2);
      await resources.locator('article img').last().scrollIntoViewIfNeeded();
      await p.waitForTimeout(780);
      console.log(
        'Thumbnail widths',
        await resources.locator('img').evaluateAll((imgs) => imgs.map((i) => i.naturalWidth)),
      );
      await p
        .locator('#angleasy-resources')
        .evaluate((el) =>
          window.scrollTo({
            top: window.scrollY + el.getBoundingClientRect().top - 100,
            behavior: 'instant',
          }),
        );
      await p.waitForTimeout(450);
      await shot('angle-resources');
      await press(resources.getByRole('link', { name: '查看履歷中的三項發明' }));
      await checkAnchor('#patents');
      await checkLinks(p.locator('#patents'), patents);
      assert.match(await p.locator('#patents').innerText(), /Co-inventor of 3 product invention families/);
      await shot('patents');
      await p.goto(site.replace('campus-preview', 'project/angleasy'), { waitUntil: 'domcontentloaded' });
      await press(p.locator('a[href="#resources"]'));
      await checkAnchor('#angleasy-resources');
      for (const [path, id] of [
        ['resume#patents', '#patents'],
        ['project/angleasy#resources', '#angleasy-resources'],
      ]) {
        await p.goto(site.replace('campus-preview', path), { waitUntil: 'domcontentloaded' });
        await checkAnchor(id);
      }
      if (site.includes(':8096/')) {
        const hits = await p.evaluate(async () => {
          const { answerQuestion, qaEntries } = await import('/src/components/exhibit/qaMatcher.ts');
          const questions = [
            ['Jack 有哪些專利？'],
            ['Angleasy臉書'],
            ['Angleasy 的影片呢？'],
            ['那這個有專利嗎？', 'origin'],
            ['履歷專利', 'angle-resources'],
            ['Angleasy的薪水'],
            ['Angleasy 的分工'],
          ];
          const exact = qaEntries.every((e) => answerQuestion(e.question).id === e.id);
          return [exact, ...questions.map((args) => answerQuestion(...args).id)];
        });
        console.log('Q&A', hits);
        assert.deepEqual(hits, [
          true,
          'patents',
          'angle-resources',
          'angle-resources',
          'angle-resources',
          'patents',
          'unknown',
          'angle-role',
        ]);
      }
      assert.deepEqual(errors, []);
      console.log(mobile ? 'mobile' : 'desktop', 'PASS');
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
