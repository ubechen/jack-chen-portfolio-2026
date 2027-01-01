import { copyFile, writeFile, readFile, rm, readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { prepareGame, skyRushGame } from './search-game.mjs';

const out = 'dist';
const withGame = process.argv.includes('--game');

// Read the actual SSR head. Only explicitly indexable HTML belongs in the sitemap.
// Ignore admin, game HTML and any directory copies from an earlier pass.
async function collect(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'admin' || entry.name === 'play-lab') continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await collect(file));
    else if (entry.name.endsWith('.html') && (dir === out || entry.name !== 'index.html')) files.push(file);
  }
  return files;
}

const urls = new Set();
let root;
for (const file of await collect(out)) {
  const html = await readFile(file, 'utf8');
  const { window } = new JSDOM(html.slice(0, html.indexOf('</head>') + 7));
  const head = window.document.head;
  const canonical = head.querySelector('link[rel="canonical"]')?.href;
  const robots = head.querySelector('meta[name="robots"]')?.content;
  window.close();
  if (!robots) throw Error('Missing robots policy in ' + file);
  if (!robots.includes('noindex')) {
    if (!canonical || urls.has(canonical)) throw Error('Missing or duplicate canonical in ' + file);
    if (file === 'dist/index.html') root = canonical;
    urls.add(canonical);
  }
  if (file !== 'dist/index.html' && file !== 'dist/404.html') {
    const directory = file.slice(0, -5);
    await mkdir(directory, { recursive: true });
    await copyFile(file, path.join(directory, 'index.html'));
  }
}
if (!root || !root.endsWith('/') || [...urls].some(url => !url.startsWith(root))) {
  throw Error('Inconsistent site URLs');
}
// The standalone introduction lives in public/ so it can load without the campus bundle.
// Read the source on both build passes to keep canonical and social tags idempotent.
const introURL = root + 'sky-rush/';
const image = introURL + 'assets/cover.jpg';
const intro = await readFile('public/sky-rush/index.html', 'utf8');
const { window: introWindow } = new JSDOM(intro);
const head = introWindow.document.head;
const title = head.querySelector('title').textContent;
const description = head.querySelector('meta[name="description"]').content;
const home = new JSDOM(await readFile('dist/index.html', 'utf8'));
const author = JSON.parse(home.window.document.querySelector('script[type="application/ld+json"]').textContent)
  ['@graph'].find(node => node['@type'] === 'Person');
home.window.close();
const game = skyRushGame(root);
const film = introWindow.document.querySelector('#film');
const trailer = {
  '@type': 'VideoObject', '@id': introURL + '#trailer',
  name: film.getAttribute('aria-label'),
  description: '從模型車收藏到 3D 網頁賽車，看看 SKY RUSH 的車庫、改裝、賽道和自由探索畫面。',
  thumbnailUrl: new URL(film.getAttribute('poster'), introURL).href,
  contentUrl: new URL(film.getAttribute('src'), introURL).href,
  uploadDate: '2027-01-01T00:45:12+08:00', duration: 'PT1M31S',
  inLanguage: 'zh-Hant-TW', author: { '@id': author['@id'] }, about: { '@id': game['@id'] },
};
introWindow.close();
const data = {
  '@context': 'https://schema.org',
  '@graph': [
    author,
    { '@type': 'WebPage', '@id': introURL + '#page', url: introURL,
      name: title, description, image, inLanguage: 'zh-Hant-TW',
      author: { '@id': author['@id'] }, isPartOf: game.isPartOf,
      mainEntity: { '@id': game['@id'] }, video: { '@id': trailer['@id'] } },
    { ...game, author: { '@id': author['@id'] }, trailer: { '@id': trailer['@id'] } },
    trailer,
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Jack Chen', item: root },
      { '@type': 'ListItem', position: 2, name: 'SKY RUSH 極速天際', item: introURL },
    ] },
  ],
};
const tags = [
  '<link rel="canonical" href="' + introURL + '">',
  '<meta property="og:type" content="website">',
  '<meta property="og:url" content="' + introURL + '">',
  '<meta property="og:locale" content="zh_TW">',
  '<meta property="og:site_name" content="Jack’s Product Campus">',
  '<meta property="og:image:alt" content="SKY RUSH 極速天際 3D 網頁賽車遊戲">',
  '<meta name="twitter:card" content="summary_large_image">',
  ...Object.entries({title, description, image}).flatMap(([name, value]) => {
    const escaped = value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
    return ['<meta property="og:' + name + '" content="' + escaped + '">',
      '<meta name="twitter:' + name + '" content="' + escaped + '">'];
  }),
  '<script type="application/ld+json">' + JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>',
];
await writeFile('dist/sky-rush/index.html', intro.replace('</head>', () => tags.join('\n') + '\n</head>'));
urls.add(introURL);
if (withGame) urls.add(await prepareGame(root));

const entries = [...urls].sort().map(url => '  <url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>');
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries, '</urlset>', '',
].join('\n'));
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + root + 'sitemap.xml\n');
await copyFile('src/lib/community-config.json', 'dist/admin/config.json');
await writeFile('dist/.nojekyll', '');
if (new URL(root).hostname === 'ubechen.github.io') await rm('dist/CNAME', { force: true });
console.log('Sitemap:', urls.size, 'URLs under', root);
