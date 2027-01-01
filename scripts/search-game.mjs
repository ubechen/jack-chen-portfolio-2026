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

// Both pages describe one game. Keep its identity stable as the playable build changes.
export function skyRushGame(root) {
  const url = root + 'play-lab/';
  return {
    '@type': 'VideoGame', '@id': url + '#game', url,
    name: 'SKY RUSH 極速天際', alternateName: ['Sky Rush', '極速天際'],
    description: '免安裝的 3D 網頁賽車遊戲。用電腦鍵盤或手機橫向觸控，挑選 16 款車，改裝配色，在展場賽道和四彎外圈競速，或沿城市景觀線自由探索與拍照。',
    image: url + 'case-assets/sky-rush-cover.jpg',
    genre: 'Racing', gamePlatform: 'Web browser', operatingSystem: 'Web',
    applicationCategory: 'GameApplication', inLanguage: 'zh-Hant-TW',
    featureList: ['16 款車輛', '車輛改裝', '展場賽道', '四彎外圈', '城市景觀線', '自由探索', '攝影模式'],
    isPartOf: { '@type': 'WebSite', '@id': root + '#website', url: root, name: 'Jack’s Product Campus' },
    author: { '@type': 'Person', '@id': root + '#jack-chen', name: '陳泰運', alternateName: 'Jack Chen', url: root + 'about/' },
    subjectOf: { '@type': 'WebPage', '@id': root + 'sky-rush/#page', url: root + 'sky-rush/' },
  };
}

export async function prepareGame(root) {
  await useProductionLinks(root);
  const game = { '@context': 'https://schema.org', ...skyRushGame(root) };
  const { url: canonical, image, description: text } = game;
  const title = '極速天際 SKY RUSH｜直接玩 3D 網頁賽車遊戲｜Jack Chen 陳泰運';
  await access('dist/play-lab/case-assets/sky-rush-cover.jpg');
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
          '<p><strong>極速天際 SKY RUSH</strong> 是 Jack Chen 陳泰運的 3D 網頁賽車。想練習過彎，先試四彎外圈。想挑戰連續彎和爬坡，可以選展場賽道。</p>' +
          '<p>電腦按住 ↑ 加速，用 ← → 轉向，↓ 煞車。手機橫拿後，左手控制方向，右手按油門。想拍照，可以選自由探索的城市景觀線。</p>' +
          '<p><a href="../sky-rush/" target="_top">看車款與路線介紹</a> · <a href="../" target="_top">回 3D 園區</a> · <a href="../index-backup/#projects" target="_top">看 Jack 的產品案例</a></p>');
      }
    }
    await writeFile(file, html);
  }
  return canonical;
}
