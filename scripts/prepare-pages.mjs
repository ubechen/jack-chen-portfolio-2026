import { copyFile, writeFile, readFile, rm, readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { prepareGame } from './search-game.mjs';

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
