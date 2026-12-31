import { access, readFile, writeFile } from 'node:fs/promises';

// The game ships independently. Adapt only the exported copy for the host
// serving this build, including the existing HTTPS check for opt-in metrics.
async function useProductionLinks(root) {
  if (root !== 'https://taiyun.design/') return;
  const file = 'dist/play-lab/route.js';
  const source = await readFile(file, 'utf8');
  const production = source
    .replaceAll('https://ubechen.github.io/jack-chen-portfolio-2026/', root)
    .replaceAll('/jack-chen-portfolio-2026/play-lab/', '/play-lab/')
    .replace(/location\.hostname\s*===\s*(["'])ubechen\.github\.io\1/g, 'location.hostname==="taiyun.design"');
  if (production !== source) await writeFile(file, production);
}

export async function prepareGame(root) {
  await useProductionLinks(root);
  const canonical = root + 'play-lab/';
  const title = '極速天際 SKY RUSH｜3D 網頁賽車遊戲｜Jack Chen 陳泰運';
  const text = '直接在瀏覽器玩 3D 賽車，免安裝。選車挑戰展場賽道或四彎外圈，也能自由探索 Jack 的產品園區。支援電腦鍵盤和手機橫向觸控。';
  const image = canonical + 'case-assets/sky-rush-cover.jpg';
  await access('dist/play-lab/case-assets/sky-rush-cover.jpg');
  const game = {
    '@context': 'https://schema.org', '@type': 'VideoGame', name: '極速天際 SKY RUSH',
    url: canonical, description: text, image,
    gamePlatform: 'Web browser', genre: 'Racing', inLanguage: 'zh-Hant',
    alternateName: 'Sky Rush', isPartOf: { '@type': 'WebSite', '@id': root + '#website', url: root, name: 'Jack’s Product Campus' },
    operatingSystem: 'Web', applicationCategory: 'GameApplication',
    author: { '@type': 'Person', '@id': root + '#jack-chen', name: '陳泰運', alternateName: 'Jack Chen', url: root + 'about/' },
  };
  const meta = [
    '<title>' + title + '</title>',
    '<link rel="canonical" href="' + canonical + '">',
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta name="description" content="' + text + '">',
    '<meta name="author" content="Jack Chen 陳泰運">',
    '<meta property="og:locale" content="zh_TW">',
    '<meta property="og:site_name" content="Jack’s Product Campus">',
    '<meta property="og:type" content="website">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + text + '">',
    '<meta property="og:image" content="' + image + '">',
    '<meta property="og:image:alt" content="極速天際 SKY RUSH 賽車遊戲">',
    '<meta property="og:url" content="' + canonical + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + title + '">',
    '<meta name="twitter:description" content="' + text + '">',
    '<meta name="twitter:image" content="' + image + '">',
    '<script type="application/ld+json">' + JSON.stringify(game) + '</script>',
  ].join('\n');

  for (const name of ['index', 'route', 'turntable', 'case', 'explore-ended']) {
    const file = 'dist/play-lab/' + name + '.html';
    let html = await readFile(file, 'utf8');
    if (html.includes('<!-- campus-search -->')) continue;
    html = html.replaceAll('href="credits.txt"', 'href="../sky-rush/credits.html"');
    const titleTag = /<title>[^<]*<\/title>/i;
    if (!titleTag.test(html)) throw Error('Missing game title in ' + file);
    html = html.replace(titleTag, original => '<!-- campus-search -->' + (name === 'index'
      ? meta
      : original + '<meta name="robots" content="noindex,follow">'));
    if (name === 'index' || name === 'case') {
      const isGame = name === 'index';
      const heading = isGame ? '極速天際 SKY RUSH' : '模型車櫃';
      const intro = isGame ? text : '近看 Jack 收藏的模型車，從正面和斜側欣賞車身細節。';
      const notice = '<noscript><style>body> :not(noscript){display:none!important}body{overflow:auto!important}</style>' +
        '<section style="max-width:38rem;padding:2rem;margin:auto;background:white;color:#152f4b">' +
        '<h1>' + heading + '</h1><p>' + intro + '</p><p>請啟用 JavaScript 以開啟 3D 互動。</p>' +
        '<a href="../">回 Jack 的產品園區</a> · <a href="../index-backup/#projects">閱讀全部作品</a></section></noscript>';
      html = html.replace(/<body[^>]*>/i, tag => tag + notice);
      if (isGame) {
        const help = '<div class="helpText">';
        if (!html.includes(help)) throw Error('SKY RUSH help markup changed. Check the game integration.');
        html = html.replace(help, help +
          '<p><strong>極速天際 SKY RUSH</strong> 是 Jack Chen 陳泰運的 3D 網頁賽車。第一次玩，建議選展場賽道的簡單模式。想練習過彎，可以試試四彎外圈。</p>' +
          '<p>電腦按住 ↑ 加速，用 ← → 轉向，↓ 煞車。手機橫拿後，左手控制方向，右手按油門。想慢慢看展，可以選自由探索。</p>' +
          '<p><a href="../" target="_top">回 3D 園區</a> · <a href="../index-backup/#projects" target="_top">看 Jack 的產品案例</a></p>');
      }
    }
    await writeFile(file, html);
  }
  return canonical;
}
