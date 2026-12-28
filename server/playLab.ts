import type { PreviewServer, ViteDevServer } from 'vite';
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  createReadStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, extname, join } from 'node:path';

// Only the standalone game build uses the garage. The portfolio's SSG build
// runs on a clean checkout, with no dependency on game sources or models.
type File = { path: string } | { body: string | Uint8Array };
const types: Record<string, string> = {
  '.js': 'text/javascript',
  '.html': 'text/html',
  '.json': 'application/json',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.glb': 'model/gltf-binary',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain',
};

async function gameFiles(root: string) {
  const dir = join(root, 'racing-cars.local');
  const read = (name: string) => readFileSync(join(dir, name), 'utf8');
  const files = new Map<string, File>();
  const asset = (name: string) => {
    if (!/^[\w./-]+$/.test(name) || name.includes('..') || name.startsWith('/') || !types[extname(name)])
      throw Error('Unexpected Play Lab asset: ' + name);
    const path = join(dir, name);
    if (!statSync(path).isFile()) throw Error('Missing Play Lab asset: ' + name);
    files.set(name, { path });
  };
  // Read the same roster, game-specific GLBs and courses as the showroom.
  const bundle = await build({
    stdin: {
      resolveDir: dir,
      contents: [
        'import { pairs, grades, inGame } from "./model-types.js"',
        'import { shortName } from "./race-trim.js"',
        'import { selectCourse, track, len } from "./circuit.js"',
        'import models from "./manifest.json"',
        'const cars = grades.flatMap(tier => pairs[tier].map(id => ({ id, tier, code: shortName({id}), name: models.find(m=>m.id===id).name })))',
        'function course(id, name, difficulty) {',
        '  selectCourse(id === "city" ? id : id === "outer", false)',
        '  const points = track.getSpacedPoints(180).map(({x,z}) => [Math.round(x*10),Math.round(z*10)])',
        '  return {id, name, difficulty, km: len / 100, points}',
        '}',
        'const courses = [course("exhibit", "展場賽道", "進階"), course("outer", "四彎外圈", "入門"), course("city", "城市景觀線", "自由探索")]',
        'export default {cars, courses, models: models.map(inGame)}',
      ].join('\n'),
    },
    loader: { '.webp': 'dataurl' },
    platform: 'node',
    bundle: true,
    format: 'esm',
    write: false,
  });
  const url = 'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64');
  const {
    default: { cars, courses, models },
  } = await import(/* @vite-ignore */ url);
  const ids = new Set<string>();
  // Both the portfolio and the in-game selector use the same versioned URL.
  const thumbnails: Record<string, string> = {};
  for (const car of cars) {
    ids.add(car.id);
    const image = 'lineup/' + car.code + '.webp';
    asset(image);
    const version = createHash('sha256').update(readFileSync(join(dir, image))).digest('hex').slice(0, 12);
    thumbnails[car.code] = car.thumbnail = image + '?v=' + version;
  }
  // Cross variants share a race mesh. loadCar also selects meshes by slot.
  if (ids.has('tw-taxi') || ids.has('tw-uber')) {
    asset('models/cross-garage.glb');
    asset('models/cross-rival.glb');
  }
  // The remaining four display-only vehicles are outside the racing roster.
  for (const id of ['mazda-rx7-fd', 'nissan-skyline-gt-r-r34', 'audi-tt-roadster', 'mazda-mx5-na'])
    ids.add(id);
  const credits: string[] = [];
  const playable: Record<string, unknown>[] = [];
  for (const id of ids) {
    const car = models.find((model: { id: string }) => model.id === id);
    if (!car || car.privateOnly || !['CC BY 4.0', 'CC BY-SA 4.0', 'CC BY-NC-SA 4.0'].includes(car.license))
      throw Error('Unavailable Play Lab car: ' + id);
    asset(car.file);
    const { name, file, bytes, paintIndex, performance, license } = car;
    const { ps, psPerTonne, kg, layout } = performance;
    playable.push({
      id,
      name,
      file,
      bytes,
      paintIndex,
      wheelNodeHints: car.wheelNodeHints,
      license,
      performance: { class: performance.class, ps, psPerTonne, kg, layout },
    });
    credits.push(
      [name, car.author, car.embeddedAuthor, car.source, license, car.licenseUrl, car.changes].filter(Boolean).join('\n'),
    );
  }
  for (const folder of ['case-assets', 'case-assets/campus', 'case-assets/exhibit']) {
    for (const name of readdirSync(join(dir, folder))) {
      if (/\.(jpg|webp|png)$/.test(name)) asset(folder + '/' + name);
    }
  }
  for (const name of [
    'race.css',
    'showroom.css',
    'explore-ended.html',
    'audio/music/slipstream.mp3',
    'audio/music/sky-lobby.mp3',
    'audio/engine/road-engines.wav',
    'audio/sfx/tire-screech-1.wav',
    'audio/sfx/crash-stop.mp3',
    'THREE-LICENSE.txt',
  ])
    asset(name);
  // Build from the current game and campus, without bundling the private garage,
  // reference audio database, engineering notes or unused download URLs.
  const outputDir = join(root, 'play-lab.local');
  const result = await build({
    entryPoints: {
      route: join(dir, 'route-source.js'),
      case: join(root, 'server/play-lab-case.js'),
      turntable: join(root, 'server/play-lab-turntable.js'),
    },
    absWorkingDir: root,
    outdir: outputDir,
    write: false,
    bundle: true,
    minify: true,
    alias: { 'original-world': join(root, 'src/campus/world.ts'), '@': join(root, 'src') },
    loader: { '.jpg': 'file', '.webp': 'file' },
    assetNames: 'case-assets/[name]',
    define: {
      'import.meta.env.BASE_URL': JSON.stringify('./case-assets/'),
      __SKY_THUMBNAILS__: JSON.stringify(thumbnails),
    },
    plugins: [
      {
        name: 'visitor-assets',
        setup(builder) {
          builder.onLoad({ filter: /\/racing-cars\.local\/manifest\.json$/ }, () => ({
            loader: 'json',
            contents: JSON.stringify(playable),
          }));
          builder.onLoad({ filter: /\/racing-cars\.local\/audio\/audio\.json$/ }, () => ({
            loader: 'json',
            contents: '{"cars":[]}',
          }));
          builder.onLoad({ filter: /\/racing-cars\.local\/model-review\.json$/ }, () => ({
            loader: 'json',
            contents: '{}',
          }));
        },
      },
    ],
  });
  for (const file of result.outputFiles)
    files.set(file.path.slice(outputDir.length + 1), { body: file.contents });
  const decoder = read('CREDITS.md').split('## MeshoptDecoder · MIT')[1].split('## ')[0].trim();
  files.set('credits.txt', {
    body: [
      'Jack’s Play Lab · 非商用展示',
      '模型與縮圖依場景調整比例、材質、車色、車牌與輪軸，部分模型經過壓縮。各車的調整版本與縮圖沿用下列各自的授權。',
      'Objaverse · Allen Institute for AI · https://huggingface.co/datasets/allenai/objaverse · https://opendatacommons.org/licenses/by/1-0/',
      'Chassis Lab · https://github.com/GeorgeAndreouGA/chassis-lab',
      '2021 Toyota Corolla Cross · Ddiaz Design · 原作者另致謝 GameModels Community Discord Server。車庫、玩家、對手三版及計程車與 Uber 縮圖均沿用 CC BY-NC-SA 4.0。製作內容含頂點明暗、車門與尾門動畫、車頂燈與座艙設備。',
      ...credits,
      '警徽 · https://commons.wikimedia.org/wiki/File:Republic_of_China_Police_Logo.svg · PD-ROC-exempt',
      'Original music · SKY RUSH · Slipstream (race) and D-major menu theme',
      'Sound effects · CC0 · https://creativecommons.org/publicdomain/zero/1.0/',
      'Vehicle recordings · t33kno · https://freesound.org/people/t33kno/sounds/369797/',
      'Vehicle recordings · lovretta · https://freesound.org/people/lovretta/sounds/141240/',
      'Vehicle recordings · ulose2piranha · https://freesound.org/people/ulose2piranha/sounds/273334/',
      'Vehicle recordings · editboy23 · https://freesound.org/people/editboy23/sounds/496171/',
      'Vehicle recordings · andrewfordham · https://freesound.org/people/andrewfordham/sounds/848361/',
      'Vehicle recordings · ra_gun · https://freesound.org/people/ra_gun/sounds/82267/',
      'Tires · Maximilian Feix / PlinkFX · https://github.com/Robj1925/free-sfx-library',
      'Impact · HoBoTrails · https://freesound.org/people/HoBoTrails/sounds/426021/',
      'MeshoptDecoder & MeshoptSimplifier (meshoptimizer)',
      decoder,
      read('THREE-LICENSE.txt'),
    ].join('\n\n'),
  });
  // Retain the original map for visitors running a cached lobby bundle.
  files.set('catalog.json', { body: JSON.stringify({ cars, courses, points: courses[0].points }) });
  files.set('turntable.html', { path: join(root, 'server/play-lab-turntable.html') });
  files.set('case.html', { path: join(root, 'server/play-lab-case.html') });
  // Keep the engineering garage and its review links out of the visitor experience.
  const body = read('route.html')
    .replace(
      '<a href="recommendations.md">設計與測試紀錄</a>',
      '<a href="credits.txt" target="_blank" rel="noopener">模型來源</a>',
    );
  files.set('entry.js', { path: join(root, 'server/play-lab-entry.js') });
  files.set('route.html', {
    body: body.replace('</html>', '<script type="module" src="entry.js?v=field6"></script></html>'),
  });
  files.set('index.html', { body });
  return files;
}

export function localPlayLab(server: ViteDevServer | PreviewServer) {
  const root = server.config.root;
  const directory = join(root, 'racing-cars.local');
  if (!existsSync(join(directory, 'route.js'))) return;
  let snapshot: Promise<Map<string, File>> | undefined;
  let revision = '';
  server.middlewares.use(server.config.base + 'play-lab/', async (req, res) => {
    const name = req.url?.split('?')[0].slice(1) || 'index.html';
    try {
      if (!snapshot || name === 'catalog.json' || name.endsWith('.html')) {
        const key =
          readdirSync(directory)
            .filter((file) => /\.(js|html|json|css)$/.test(file))
            .map((file) => statSync(join(directory, file)).mtimeMs)
            .join('/') +
          ['src/components/playlab/circuit-music.js', 'src/components/playlab/menuMusic.ts', 'src/campus/world.ts', 'src/campus/diecast.ts', 'server/play-lab-case.js', 'server/play-lab-turntable.js', 'server/play-lab-turntable.html']
            .map((file) => statSync(join(root, file)).mtimeMs)
            .join('/');
        if (key !== revision || !snapshot) snapshot = gameFiles(root);
        revision = key;
      }
      const file = (await snapshot).get(name);
      if (!file || !['GET', 'HEAD'].includes(req.method || '')) {
        res.writeHead(404).end();
        return;
      }
      res.setHeader('Content-Type', types[extname(name)]);
      res.setHeader('Cache-Control', 'no-cache');
      if (req.method === 'HEAD') res.end();
      else if ('body' in file) res.end(file.body);
      else
        createReadStream(file.path)
          .on('error', () => res.destroy())
          .pipe(res);
    } catch (error) {
      snapshot = undefined;
      server.config.logger.error(String(error).slice(0, 320));
      res.writeHead(503).end();
    }
  });
}

export async function exportGame(root: string) {
  const files = await gameFiles(root);
  const parent = join(root, 'play-lab.local');
  mkdirSync(parent, { recursive: true });
  const output = mkdtempSync(join(parent, 'release-'));
  for (const [name, file] of files) {
    const path = join(output, name);
    mkdirSync(dirname(path), { recursive: true });
    if ('body' in file) writeFileSync(path, file.body);
    else copyFileSync(file.path, path);
  }
  console.log(output);
}
