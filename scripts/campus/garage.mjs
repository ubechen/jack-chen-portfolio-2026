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
  { id: 'ferrari-f40', paint: '#e52721', glass: [10, 11, 25], length: 4.22 },
  { id: 'toyota-supra-mk4', paint: '#f4f2eb', glass: [14], length: 4.17 },
];
const credits = [
  'Sky Rush Garage · Campus display models',
  'Scaled, repainted, merged and simplified for two viewing distances. F40 wheels, liners, grille and exhaust tips rebuilt.',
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
  const parts = [],
    wheels = [];
  const f40 = car.id === 'ferrari-f40';
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const slot = parser.associations.get(o.material).materials;
    const name = o.material.name;
    if (
      /Cockpit|Mechanics|Pedali|Sheft|Tappetini|Interior|Seat|Dial|Engine|gauges|Display|Strelki/i.test(name)
    )
      return;
    if (f40 && /Rrims|GridD|F40_Brake|F40_Skin|F40_Estra/.test(name)) return;
    const glass = config.glass.includes(slot);
    const color =
      slot === car.paintIndex
        ? new T.Color(config.paint)
        : glass
          ? new T.Color('#325271')
          : o.material.color.clone();
    if (/Plastic|Rubber|Carbon/.test(name)) color.set('#20212a');
    if (/Rrims|Chrome|Aluminium/.test(name)) color.set('#b9c5d0');
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    g.translate(-origin.x, -origin.y, -origin.z).scale(scale, scale, scale);
    if (f40) {
      if (slot === 27) {
        g.computeBoundingBox();
        wheels.push(g.boundingBox);
        return;
      }
      if (name === 'F40_Chrome') color.set('#191d25');
      if (name === 'F40_Logos') color.set('#ffc62e');
      if (name === 'F40_Vehiclelight') color.set('#ff8a22');
    }
    let idx = Uint32Array.from(g.index.array);
    if (f40 && name === 'F40_Logos') {
      // Preserve the two enamel shields without the tiny fasteners on the glass.
      const p = g.attributes.position;
      idx = idx.filter((_, i) => {
        const j = idx[i - (i % 3)];
        return Math.abs(p.getX(j)) > 0.85 && p.getY(j) > 0.56 && p.getY(j) < 0.7 && p.getZ(j) > 0.7;
      });
    }
    if (o.matrixWorld.determinant() < 0)
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    const shell = slot === car.paintIndex;
    const tyres = name === 'Rubber';
    const glazing = (glass && name !== 'F40_Glass.001') || name === 'F40_Headlights';
    // The front intake inserts close the openings in the painted bumper.
    const grille = name === 'F40_Grid' || name === 'Grille';
    const rim = /Aluminium/.test(name);
    // The Supra uses the same glass material for windows and head/tail lamps.
    if (car.id === 'toyota-supra-mk4' && glass) {
      g.computeBoundingBox();
      const z = g.boundingBox.getCenter(new T.Vector3()).z;
      if (Math.abs(z) > 1.6) color.set(z > 0 ? '#b6ccdd' : '#ad1b20');
    }
    if (name === 'F40_Headlights' || name === 'F40_Window.001') color.set('#c2d4e2');
    if (tyres) color.set('#171a22');
    const trim =
      f40 && /^(F40_Chrome|F40_Glass\.001|super_brakelight|super_signal_L|super_reverselight)$/.test(name);
    const fixed = f40 && ['F40_Logos', 'F40_Chrome.001', 'F40_Vehiclelight'].includes(name);
    const fine = /GridD|Chrome|Brake|Badge/.test(name) || name === 'null';
    parts.push({ g, idx, color, shell, tyres, glazing, grille, rim, fine, trim, fixed });
  });
  if (f40 && wheels.length !== 4) throw Error('Expected four F40 tyres');
  cars.push({ id: car.id, parts, wheels });
}
// A shared simplification ratio collapses the bonnet, windows and arches
// independently. Keep the painted panels intact up close. In the distant
// model, pin their borders and consider normals when simplifying curves.
function triangles(part, close) {
  const { g, idx, shell, glazing, tyres, rim, fine } = part;
  if (part.fixed) return idx;
  if (part.trim) {
    // Keep thin glass surrounds aligned with the roof even at garden distance.
    const precise = close || idx.length < 4000;
    return simplify.simplify(
      idx,
      g.attributes.position.array,
      3,
      Math.floor((idx.length * (precise ? 0.34 : 0.18)) / 3) * 3,
      precise ? 0.0015 : 0.003,
    )[0];
  }
  if (glazing || part.grille || (close && shell)) return idx;
  if (shell || tyres || rim) {
    const ratio = shell ? 0.24 : tyres ? (idx.length < 3000 ? 0.45 : 0.034) : close ? 0.19 : 0.045;
    const weight = shell ? 0.04 : 0.012;
    return simplify.simplifyWithAttributes(
      idx,
      g.attributes.position.array,
      3,
      g.attributes.normal.array,
      3,
      [weight, weight, weight],
      null,
      Math.floor((idx.length * ratio) / 3) * 3,
      shell ? 0.003 : close ? 0.013 : 0.033,
      shell ? ['LockBorder'] : [],
    )[0];
  }
  return simplify.simplify(
    idx,
    g.attributes.position.array,
    3,
    Math.floor((idx.length * (close ? 0.07 : 0.012)) / 3) * 3,
    fine ? 0.049 : close ? 0.01 : 0.06,
    ['Prune'],
  )[0];
}

// Generate circular sections instead of decimating the dense tread and rim
// together. Radii and track come from each source tyre, including the wider rear.
function f40Details(tyres, close) {
  const parts = [];
  function add(g, color) {
    parts.push({
      g,
      color: new T.Color(color),
      idx: g.index?.array ?? Uint32Array.from({ length: g.attributes.position.count }, (_, i) => i),
      fixed: true,
    });
  }
  for (const box of tyres) {
    const center = box.getCenter(new T.Vector3());
    const side = Math.sign(center.x);
    const width = box.max.x - box.min.x;
    const radius = (box.max.y - box.min.y) / 2;
    const segments = close ? 48 : 28;
    // Section coordinates are radius and outward offset from the tyre face.
    function ring(profile, color, count = segments) {
      const shape = profile.map(([r, depth]) => new T.Vector2(r, depth + width / 2));
      const g = new T.LatheGeometry(shape, count);
      g.rotateZ((-side * Math.PI) / 2).translate(...center.toArray());
      add(g, color);
    }
    ring(
      [
        [0, -width],
        [radius - 0.022, -width],
        [radius, -width + 0.028],
        [radius, -0.032],
        [radius - 0.006, -0.013],
        [radius - 0.021, -0.003],
        [0.26, 0],
        [0.221, -0.006],
      ],
      '#22252d',
    );
    // Turned outer lip, shadowed barrel, brake disc and a deep five-spoke face.
    ring(
      [
        [0.227, -0.009],
        [0.224, 0.003],
        [0.21, 0.003],
        [0.201, -0.01],
        [0.189, -0.045],
      ],
      '#e3e8ef',
    );
    ring(
      [
        [0.19, -0.044],
        [0.19, -0.085],
        [0, -0.085],
      ],
      '#222632',
      close ? 32 : 20,
    );
    ring(
      [
        [0.159, -0.08],
        [0.159, -0.074],
        [0, -0.074],
      ],
      '#626c77',
      close ? 32 : 20,
    );
    const shape = new T.Shape();
    shape.moveTo(-0.04, 0.02);
    shape.lineTo(-0.024, 0.172);
    shape.lineTo(-0.032, 0.197);
    shape.lineTo(0.032, 0.197);
    shape.lineTo(0.024, 0.172);
    shape.lineTo(0.04, 0.02);
    shape.closePath();
    const spoke = new T.ExtrudeGeometry(shape, {
      depth: 0.02,
      bevelEnabled: close,
      bevelSize: 0.004,
      bevelThickness: 0.005,
      bevelSegments: 1,
    });
    for (let i = 0; i < 5; i++) {
      const theta = (i * Math.PI * 2) / 5;
      add(
        spoke
          .clone()
          .translate(0, 0, width / 2 - 0.053)
          .rotateY((side * Math.PI) / 2)
          .rotateX(theta)
          .translate(...center.toArray()),
        '#dce2ed',
      );
    }
    const n = close ? 20 : 12;
    ring(
      [
        [0.075, -0.05],
        [0.066, -0.024],
        [0.049, -0.018],
        [0, -0.018],
      ],
      '#bbc6d6',
      n,
    );
    ring(
      [
        [0.041, -0.019],
        [0.038, -0.01],
        [0, -0.01],
      ],
      '#232936',
      n,
    );
    ring(
      [
        [0.026, -0.011],
        [0.026, -0.008],
        [0, -0.008],
      ],
      '#ffb620',
      n,
    );
    if (close) {
      // Recessed bolt heads around the wheel centre.
      for (let i = 0; i < 5; i++) {
        const theta = (i * Math.PI * 2) / 5;
        add(
          new T.CircleGeometry(0.0075, 8)
            .rotateY((side * Math.PI) / 2)
            .translate(
              center.x + side * (width / 2 - 0.017),
              center.y + 0.052 * Math.cos(theta),
              center.z + 0.052 * Math.sin(theta),
            ),
          '#303440',
        );
      }
      add(
        new T.BoxGeometry(0.017, 0.111, 0.048).translate(
          center.x + side * (width / 2 - 0.063),
          center.y,
          center.z + (center.z > 0 ? -0.132 : 0.132),
        ),
        '#d7251d',
      );
    }
  }

  // Opaque liners behind the arch openings and the louvres over the engine.
  const dark = '#161a22';
  add(new T.BoxGeometry(1.24, 0.38, 3.37).translate(0, 0.334, -0.19), dark);
  add(new T.BoxGeometry(1.42, 0.17, 1.33).translate(0, 0.634, -1.31), dark);
  add(new T.BoxGeometry(1.12, 0.06, 1.05).rotateX(-0.22).translate(0, 0.803, -1.28), dark);
  for (const x of [-0.088, 0, 0.088]) {
    const tip = new T.CylinderGeometry(0.041, 0.041, 0.144, close ? 24 : 16, 1, true);
    add(tip.rotateX(Math.PI / 2).translate(x, 0.309, -2.03), '#c2cad5');
    add(new T.CircleGeometry(0.038, close ? 24 : 16).rotateY(Math.PI).translate(x, 0.309, -2.103), dark);
  }
  // Replace the thousands of perforations in the rear grille with a curved inset.
  const grille = new T.PlaneGeometry(1.6, 0.224, 14, 1);
  const points = grille.attributes.position;
  for (let i = 0; i < points.count; i++) points.setZ(i, 2.046 - 0.085 * points.getX(i) ** 2);
  grille.computeVertexNormals();
  add(grille.rotateY(Math.PI).translate(0, 0.615, 0), dark);
  return parts;
}

for (const lod of ['vista', 'detail']) {
  const group = new T.Group();
  const material = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.32,
    metalness: 0.12,
    side: T.DoubleSide,
  });
  for (const { id, parts, wheels } of cars) {
    const extra = wheels.length ? f40Details(wheels, lod === 'detail') : [];
    const pos = [],
      normal = [],
      color = [],
      index = [];
    for (const part of [...parts, ...extra]) {
      const { g } = part;
      const faces = triangles(part, lod === 'detail');
      const ids = new Map();
      const v = new T.Vector3();
      for (const i of faces) {
        if (!ids.has(i)) {
          ids.set(i, pos.length / 3);
          v.fromBufferAttribute(g.attributes.position, i);
          pos.push(v.x, v.y, v.z);
          const shade = part.glazing
            ? 0.46 + 0.54 * T.MathUtils.smoothstep(v.y, 0.56, 1.1)
            : 0.6 + 0.4 * T.MathUtils.smoothstep(v.y, 0.05, 0.72);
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
