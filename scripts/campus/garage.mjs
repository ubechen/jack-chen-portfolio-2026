// Run manually at the portfolio root against a checked out local game.
// Only two display derivatives are needed by the campus at runtime.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { MeshoptSimplifier as simplify } from 'meshoptimizer';
import { build } from 'esbuild';
const roster = await build({
  stdin: {
    contents: "export { pairs } from './racing-cars.local/model-types.js'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
});
const { pairs } = await import(
  'data:text/javascript;base64,' + Buffer.from(roster.outputFiles[0].contents).toString('base64')
);

const source = 'racing-cars.local/';
const manifest = JSON.parse(readFileSync(source + 'manifest.json'));
const destination = 'public/campus/garage/';
mkdirSync(destination, { recursive: true });
const display = [
  { id: 'ferrari-f40', paint: '#d12423', glass: [10, 25, 26], length: 4.22 },
  { id: 'toyota-supra-mk4', paint: '#f4f2eb', glass: [14], length: 4.17 },
];
const credits = [
  'Sky Rush Garage · Campus display models',
  'Scaled, repainted, merged and simplified for two viewing distances.',
];
// The Three exporter reads a Blob via the browser FileReader API.
globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
await simplify.ready;
simplify.useExperimentalFeatures = true;
const cars = [];
for (const config of display) {
  const car = manifest.find((m) => m.id === config.id);
  if (!Object.values(pairs).flat().includes(car.id) || car.privateOnly || car.license !== 'CC BY 4.0')
    throw Error('Check roster and attribution for ' + config.id);
  credits.push(
    [car.name, car.embeddedAuthor || car.author, car.source, car.license, car.licenseUrl].join('\n'),
  );
  const file = readFileSync(source + car.file);
  const { scene, parser } = await new GLTFLoader().parseAsync(
    file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength),
    '',
  );
  const bounds = new T.Box3().setFromObject(scene, true);
  const origin = bounds.getCenter(new T.Vector3());
  origin.y = bounds.min.y;
  const scale = config.length / (bounds.max.z - bounds.min.z);
  const parts = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const slot = parser.associations.get(o.material).materials;
    const name = o.material.name;
    if (
      /Cockpit|Mechanics|Pedali|Sheft|Tappetini|Interior|Seat|Dial|Engine|gauges|Display|Strelki/i.test(name)
    )
      return;
    const glass = config.glass.includes(slot);
    const color =
      slot === car.paintIndex
        ? new T.Color(config.paint)
        : glass
          ? new T.Color('#234061')
          : o.material.color.clone();
    if (/Plastic|Rubber|Carbon/.test(name)) color.set('#20212a');
    if (/Rrims|Chrome|Aluminium/.test(name)) color.set('#b9c5d0');
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    g.translate(-origin.x, -origin.y, -origin.z).scale(scale, scale, scale);
    const idx = Uint32Array.from(g.index.array);
    if (o.matrixWorld.determinant() < 0)
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    parts.push({ g, idx, color });
  });
  cars.push({ id: car.id, parts });
}
for (const [lod, ratio, error] of [
  ['vista', 0.014, 0.066],
  ['detail', 0.112, 0.006],
]) {
  const group = new T.Group();
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.13 });
  for (const { id, parts } of cars) {
    const pos = [],
      normal = [],
      color = [],
      index = [];
    for (const part of parts) {
      const { g, idx } = part;
      const [faces] = simplify.simplify(
        idx,
        g.attributes.position.array,
        3,
        Math.floor((idx.length * ratio) / 3) * 3,
        error,
        ['Prune'],
      );
      const ids = new Map();
      const v = new T.Vector3();
      for (const i of faces) {
        if (!ids.has(i)) {
          ids.set(i, pos.length / 3);
          v.fromBufferAttribute(g.attributes.position, i);
          pos.push(v.x, v.y, v.z);
          const shade = 0.6 + 0.4 * T.MathUtils.smoothstep(v.y, 0.05, 0.72);
          color.push(...part.color.toArray().map((c) => Math.round(c * shade * 255)));
          v.fromBufferAttribute(g.attributes.normal, i).normalize();
          normal.push(...v.toArray().map((c) => Math.round(c * 127)));
        }
        index.push(ids.get(i));
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new T.Int8BufferAttribute(normal, 3, true));
    g.setAttribute('color', new T.Uint8BufferAttribute(color, 3, true));
    g.setIndex(index);
    const model = new T.Mesh(g, material);
    model.name = id;
    group.add(model);
    console.log(lod, id, index.length / 3, 'triangles', pos.length / 3, 'vertices');
  }
  group.userData.attribution = credits.join('\n\n');
  const glb = await new GLTFExporter().parseAsync(group, { binary: true });
  writeFileSync(destination + lod + '.glb', new Uint8Array(glb));
  console.log(glb.byteLength, 'bytes');
}
writeFileSync(destination + 'credits.txt', credits.join('\n\n') + '\n');
