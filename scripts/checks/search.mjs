import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { checkSkyMetrics } from './sky-metrics.mjs';

const game = process.argv.includes('--game');
const read = file => readFileSync('dist/' + file, 'utf8');
const xml = new JSDOM(read('sitemap.xml'), { contentType: 'application/xml' }).window.document;
const urls = [...xml.querySelectorAll('loc')].map(el => el.textContent);
const root = urls[0];
assert(['https://ubechen.github.io/jack-chen-portfolio-2026/', 'https://taiyun.design/'].includes(root));
assert(read('robots.txt').includes('Sitemap: ' + root + 'sitemap.xml'));
assert(!/Disallow:\s*\//i.test(read('robots.txt')));
const projects = ['moldmage','angleasy','ai-pc','amr-robot','drone','esg-board-game'].map(name => 'project/' + name + '/');
const paths = ['', 'index-backup/', 'about/', 'resume/', 'studio/', 'workshop/', 'workshop/resources/',
  'workshop/services/', 'sky-rush/', ...projects, ...(game ? ['play-lab/'] : [])];
assert.deepEqual(urls, paths.map(path => root + path).sort(), 'Unexpected sitemap contents');
const docs = new Map();
const titles = new Set();
const descriptions = new Set();
const images = new Set();
const questions = new Set();
for (const path of paths) {
  const url = root + path;
  const doc = new JSDOM(read(path + 'index.html'), { url }).window.document;
  docs.set(url, doc);
  const one = selector => {
    const elements = doc.querySelectorAll(selector);
    assert.equal(elements.length, 1, url + ' ' + selector);
    return elements[0];
  };
  assert.equal(one('link[rel="canonical"]').href, url);
  assert.equal(one('meta[property="og:url"]').content, url);
  assert.match(one('meta[name="robots"]').content, /^index,/);
  const title = one('title').textContent;
  const desc = one('meta[name="description"]').content;
  assert(title && desc && !titles.has(title) && !descriptions.has(desc), 'Missing or duplicate copy at ' + url);
  titles.add(title);
  descriptions.add(desc);
  const image = one('meta[property="og:image"]').content;
  assert(image.startsWith(root) && existsSync('dist/' + image.slice(root.length)), image);
  assert(!images.has(image), 'Duplicate preview image: ' + image);
  images.add(image);
  for (const [prop, val] of Object.entries({ title, description: desc, image })) {
    assert.equal(one('meta[property="og:' + prop + '"]').content, val);
    assert.equal(one('meta[name="twitter:' + prop + '"]').content, val);
  }
  const data = JSON.parse(one('script[type="application/ld+json"]').textContent);
  if (path === 'play-lab/') {
    assert.equal(data['@type'], 'VideoGame');
    assert.equal(data.url, url);
    assert.equal(data['@id'], url + '#game');
    assert.equal(data.subjectOf.url, root + 'sky-rush/');
    assert.equal(one('#drivingHelp a[href="../sky-rush/"]').href, root + 'sky-rush/');
    assert.equal(data.author['@id'], root + '#jack-chen');
    assert.equal(data.isPartOf.url, root);
    assert(one('#drivingHelp .helpText').textContent.includes('手機'));
    assert.equal(one('#drivingHelp a[href="../"]').href, root);
    continue;
  }
  assert(one('h1').textContent.trim());
  if (path.startsWith('studio/') || path.startsWith('workshop/')) {
    const localStyles = [...doc.querySelectorAll('link[rel="stylesheet"]')].filter(link => link.href.startsWith(root));
    assert(localStyles.some(link => read(link.href.slice(root.length)).includes('.ws-page')), 'No static Studio styles: ' + path);
  }
  const nodes = data['@graph'];
  const person = nodes.find(node => node['@type'] === 'Person');
  const page = nodes.find(node => node.url === url && node['@type'] !== 'Person' && node['@type'] !== 'WebSite');
  assert.equal(person['@id'], root + '#jack-chen');
  assert.equal(page.author['@id'], person['@id']);
  assert.equal(person.mainEntityOfPage, root + 'about/');
  assert.equal(person.subjectOf.url, root + 'resume/');
  assert(person.knowsAbout.includes('使用者研究'));
  if (path === 'sky-rush/') {
    checkSkyMetrics(read(path + 'index.html'));
    const entity = nodes.find(node => node['@type'] === 'VideoGame');
    const video = nodes.find(node => node['@type'] === 'VideoObject');
    assert.equal(page.mainEntity['@id'], root + 'play-lab/#game');
    assert.equal(entity['@id'], page.mainEntity['@id']);
    assert.equal(entity.author['@id'], person['@id']);
    assert.equal(entity.trailer['@id'], video['@id']);
    assert.equal(page.video['@id'], video['@id']);
    assert.equal(video.about['@id'], entity['@id']);
    assert.equal(video.contentUrl, one('#film').src);
    assert.equal(video.thumbnailUrl, one('#film').poster);
    for (const media of [video.contentUrl, video.thumbnailUrl]) {
      assert(media.startsWith(url) && existsSync('dist/' + media.split('?')[0].slice(root.length)), media);
    }
    assert(Number.isFinite(Date.parse(video.uploadDate)) && /^PT\d+M\d+S$/.test(video.duration));
    assert.match(title, /免安裝.*3D.*賽車/);
    assert.match(desc, /16 款車/);
    const cards = [...doc.querySelectorAll('.fleet a')];
    assert.equal(cards.length, 16);
    const lineup = new Map(cards.map(card => {
      const target = new URL(card.href);
      assert.equal(target.origin + target.pathname, root + 'play-lab/');
      assert(target.searchParams.get('car') && card.querySelector('b').textContent);
      return [target.searchParams.get('car'), card.querySelector('b').textContent];
    }));
    assert.equal(lineup.size, cards.length);
    const routes = [...doc.querySelectorAll('#tracks article h3')].map(el => el.textContent);
    assert.deepEqual(routes, ['展場賽道', '四彎外圈', '城市景觀線']);
    for (const route of routes) assert(entity.featureList.includes(route));
    assert(doc.querySelectorAll('#faq details summary + p').length >= 4);
    assert(!doc.querySelector('script[src*="googletagmanager"]'), 'Unconditional tag on introduction');
    assert(one('script[src^="metrics.js"]').defer);
    // Validate the current lineup on request without blocking independent game releases.
    if (game && process.argv.includes('--catalog')) {
      const catalog = JSON.parse(read('play-lab/catalog.json'));
      const cars = new Map(catalog.cars.map(car => [car.code, car.name]));
      for (const [code, name] of lineup) assert.equal(cars.get(code), name, 'Check garage link ' + code);
      for (const name of routes) assert(catalog.courses.some(course => course.name === name), name);
    }
  }
  if (path === 'workshop/resources/') {
    assert.equal(page.mainEntity['@type'], 'LearningResource');
    assert.equal(page.mainEntity.encoding.contentUrl, one('a[download]').href);
  }
  if (projects.includes(path)) {
    assert.equal(page['@type'], 'Article');
    const notes = one('#product-decision');
    assert(notes.textContent.includes('陳泰運'));
    assert.equal(page.isPartOf.url, root + 'index-backup/');
    const prompts = notes.querySelectorAll('h2, details > summary');
    assert(prompts.length >= 3, 'Missing case questions on ' + url);
    for (const prompt of prompts) {
      assert(!questions.has(prompt.textContent), 'Repeated question on ' + url);
      questions.add(prompt.textContent);
      const answer = prompt.nextElementSibling;
      assert(answer?.matches('p') && answer.textContent.trim(), 'Missing answer on ' + url);
      if (prompt.matches('summary')) assert(answer.nextElementSibling?.matches('a[href^="#"]'));
    }
    const figures = doc.querySelectorAll('figure img[loading="lazy"]');
    assert(figures.length > 0, 'Missing case figures on ' + url);
    for (const img of figures) {
      assert(img.alt.trim() && img.width > 0 && img.height > 0, 'Check alt and dimensions: ' + img.src);
    }
    assert(!one('img[fetchpriority="high"]').hasAttribute('loading'), 'Deferred cover on ' + url);
  }
  if (path && path !== 'play-lab/') {
    assert.equal(nodes.find(node => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, url);
  }
}

const edges = new Map();
for (const [url, doc] of docs) {
  const links = new Set();
  edges.set(url, links);
  for (const el of doc.querySelectorAll('a[href], img[src]')) {
    const target = new URL(el.href || el.src, url);
    if (target.origin !== new URL(root).origin || target.href === 'https://ubechen.github.io/angleasy/') continue;
    const fragment = target.hash;
    target.hash = target.search = '';
    assert(target.href.startsWith(root), 'Link outside deployment base: ' + target.href);
    const file = decodeURIComponent(target.href.slice(root.length));
    if (!game && file.startsWith('play-lab/')) continue;
    if (/\.[^/]+$/.test(file)) {
      assert(existsSync('dist/' + file), url + ' → ' + file);
      continue;
    }
    const to = target.href.replace(/\/?$/, '/');
    links.add(to);
    assert(existsSync('dist/' + to.slice(root.length) + 'index.html'), url + ' → ' + to);
    if (fragment && docs.has(to) && !['#play-lab', '#collection'].includes(fragment)) {
      assert(docs.get(to).getElementById(decodeURIComponent(fragment.slice(1))), url + ' → ' + to + fragment);
    }
  }
}
for (const path of [...projects, 'index-backup/', 'studio/', 'resume/', 'about/', 'workshop/resources/', 'workshop/services/']) {
  assert(edges.get(root).has(root + path), 'No direct link: ' + path);
}
for (const from of [root, root + 'index-backup/']) {
  assert(edges.get(from).has(root + 'sky-rush/'), 'Missing game introduction on ' + from);
}
assert(edges.get(root + 'sky-rush/').has(root));
if (game) {
  assert(edges.get(root + 'sky-rush/').has(root + 'play-lab/'));
  assert(edges.get(root + 'play-lab/').has(root + 'index-backup/'));
}
const reachable = new Set([root]);
for (const url of reachable) for (const next of edges.get(url) || []) reachable.add(next);
for (const url of urls) assert(reachable.has(url), 'Orphan page: ' + url);

const omitted = ['404.html', 'admin/index.html', 'about-v1.html', 'index-v1.html', 'campus-preview.html',
  'archive/gallery-2026-v1.html', 'cinematic.html', 'exhibit-preview.html', 'workshop/services/contact.html'];
if (game && root === 'https://taiyun.design/') {
  const route = read('play-lab/route.js');
  assert(!route.includes('/jack-chen-portfolio-2026/'), 'Game still links to the preview site');
  assert(!route.includes('location.hostname==="ubechen.github.io"'), 'Game still checks the preview hostname');
}
if (game) omitted.push(...['case', 'route', 'turntable', 'explore-ended'].map(name => 'play-lab/' + name + '.html'));
for (const file of omitted) {
  const doc = new JSDOM(read(file)).window.document;
  assert(doc.querySelector('meta[name="robots"]')?.content.includes('noindex'), file);
}
assert(docs.get(root + 'resume/').querySelector('a[download][href$=".pdf"]'));
assert(docs.get(root + 'workshop/resources/').querySelector('a[download][href$=".pdf"]'));
console.log('Search checks passed:', urls.length, 'public pages,', omitted.length, 'excluded pages and both PDFs.');
