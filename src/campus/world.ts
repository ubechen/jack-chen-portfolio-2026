import * as T from 'three';
import { petHome } from './petHome';
import { landscape } from './landscape';
import { carCollection } from './diecast';
import { mapPoint } from './plan';
import { wayfinding } from './wayfinding';
import { stroller } from './stroller';
import { cycleFit } from './rider';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchSolids } from './geometry';
import { buildSmallExhibit } from '../components/exhibit/models';
import {
  buildBoardGameCluster,
  buildLaptopCluster,
  buildRobotCluster,
} from '../components/exhibit/product-clusters';
import { buildBabyflow, buildHangingDrone, buildMoldProp } from '../components/exhibit/props';
import { buildCoffeeCup, buildRideBike, roadBike } from '../components/exhibit/jack-props';
import { exhibits } from '../components/exhibit/data';
import {
  places,
  hedges,
  stools,
  stoolZ,
  tree,
  frontGarden,
  homes,
  labBeds,
  pathLamps,
  planters,
  slope,
  stairs,
  totalDrop,
  groundHeight,
  lowerEnd,
  rackYaw,
  strollerSpot,
  type Stop,
} from './navigation';

const navy = '#173453',
  bone = '#fff4d9',
  gold = '#ffb716',
  wood = '#c98249',
  leaf = '#65a95c',
  pine = '#2c7359',
  mint = '#8fc793',
  clay = '#c95939';
export function paint(w: number, h: number, fn: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  fn(canvas.getContext('2d')!);
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export function contact() {
  const map = paint(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#321906a0');
    g.addColorStop(0.48, '#311e154c');
    g.addColorStop(1, '#311e1500');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const m = new T.Mesh(
    new T.PlaneGeometry(1.62, 1),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.035;
  return m;
}
// Warm inlaid light around the arch, two low uplights and a diffuse pool
// on the paving. No real-time light or second shadow pass is required.
function lightArch(arch: T.Group) {
  const accents = new T.Group();
  accents.name = 'Gate lighting';
  accents.visible = false;
  arch.add(accents);
  const fascia = paint(1280, 960, (c) => {
    c.translate(640, 944);
    c.scale(150, -150);
    const ring = c.createRadialGradient(0, 2.1, 3, 0, 2.1, 3.84);
    for (const [p, a] of [
      [0, 0],
      [0.17, 0.18],
      [0.27, 0.96],
      [0.36, 0.69],
      [0.59, 0.5],
      [0.78, 0.72],
      [0.86, 0.14],
      [1, 0],
    ])
      ring.addColorStop(p, 'rgba(255,192,95,' + a + ')');
    c.fillStyle = ring;
    c.fillRect(-4.2, 2.1, 8.4, 4.14);
    for (const r of [3.205, 3.701]) {
      c.beginPath();
      c.arc(0, 2.1, r, 0, Math.PI);
      c.strokeStyle = '#fff6d7';
      c.lineWidth = r < 3.3 ? 0.045 : 0.021;
      c.stroke();
    }
    for (const side of [-1, 1]) {
      c.save();
      c.translate(3.46 * side, 0.74);
      c.scale(0.35, 1.7);
      const up = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      up.addColorStop(0, '#fff3ce');
      up.addColorStop(0.35, '#ffbd67b0');
      up.addColorStop(1, '#ffb03900');
      c.fillStyle = up;
      c.fillRect(-1, -0.5, 2, 1.6);
      c.restore();
      c.fillStyle = '#fff7d7';
      c.fillRect(side * 3.46 - 0.265, 0.735, 0.53, 0.036);
      for (let j = 0; j < 6; j++) {
        const a = 0.072 + 0.135 * j;
        c.beginPath();
        c.arc(side * 3.46 * Math.cos(a), 2.1 + 3.46 * Math.sin(a), 0.042, 0, 2 * Math.PI);
        c.fill();
      }
    }
  });
  const panel = new T.PlaneGeometry(1280 / 150, 960 / 150);
  const radiance = (map: T.Texture) =>
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
  const inlay = radiance(fascia);
  for (const s of [-1, 1]) {
    const trim = new T.Mesh(panel, inlay);
    trim.position.set(0, (944 - 480) / 150, s * 0.289);
    if (s < 0) trim.rotation.y = Math.PI;
    accents.add(trim);
  }
  const wash = paint(512, 256, (c) => {
    for (const x of [79, 433, 256]) {
      const r = x === 256 ? 123 : 80;
      const g = c.createRadialGradient(x, 128, 1, x, 128, r);
      g.addColorStop(0, x === 256 ? '#ffc67964' : '#ffd085ee');
      g.addColorStop(0.46, x === 256 ? '#ffce8736' : '#ffb94e72');
      g.addColorStop(1, '#ffb44c00');
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 256);
    }
  });
  const pool = new T.Mesh(new T.PlaneGeometry(10, 5), radiance(wash));
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.049;
  accents.add(pool);
  return accents;
}

// Attach both lamps to the frame, independent of wheel and pedal rotation.
// The steady LEDs share a soft texture and need no dynamic light or shadow pass.
function fitBikeLights(frame: T.Group) {
  const hardware = new T.Group(),
    lights = new T.Group();
  const map = paint(64, 64, (c) => {
    const fade = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, '#ffffffff');
    fade.addColorStop(0.22, '#ffffff8c');
    fade.addColorStop(0.58, '#ffffff21');
    fade.addColorStop(1, '#ffffff00');
    c.fillStyle = fade;
    c.fillRect(0, 0, 64, 64);
  });
  const casing = new T.MeshStandardMaterial({ color: '#202835' });
  for (const front of [true, false]) {
    const direction = front ? 1 : -1;
    const y = front ? roadBike.barY : cycleFit.saddleY - 0.081;
    const z = front ? roadBike.barZ + 0.022 : roadBike.seatZ - 0.106;
    const r = front ? 0.046 : 0.037;
    if (!front) {
      const mount = new T.Mesh(new T.BoxGeometry(0.036, 0.074, 0.084), casing);
      mount.position.set(0, y + 0.035, z + 0.029);
      hardware.add(mount);
    }
    const body = new T.Mesh(new T.CylinderGeometry(r, r, 0.125, 14), casing);
    body.position.set(0, y, z);
    body.rotation.x = Math.PI / 2;
    const lens = new T.Mesh(
      new T.SphereGeometry(r * 0.87, 12, 8),
      new T.MeshStandardMaterial({ color: front ? '#b9cbd2' : '#ac1821' }),
    );
    lens.position.set(0, y, z + direction * 0.06);
    lens.scale.z = 0.58;
    hardware.add(body, lens);
    const color = front ? '#ffffff' : '#ff1722';
    const led = new T.Mesh(new T.SphereGeometry(r * 0.91, 12, 8), new T.MeshBasicMaterial({ color }));
    led.position.copy(lens.position);
    led.scale.z = 0.64;
    const halo = new T.Sprite(
      new T.SpriteMaterial({ map, color, blending: T.AdditiveBlending, depthWrite: false }),
    );
    halo.position.copy(led.position);
    halo.position.z += direction * 0.029;
    halo.scale.setScalar(front ? 0.39 : 0.32);
    lights.add(led, halo);
  }
  const beam = new T.Mesh(
    new T.PlaneGeometry(1.18, 2.52),
    new T.MeshBasicMaterial({
      map,
      color: '#e2efff',
      opacity: 0.41,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.054, 1.92);
  lights.add(beam);
  lights.visible = false;
  batchSolids(hardware);
  frame.add(hardware, lights);
  return lights;
}

export function world({ detailedCabinet = false } = {}) {
  const root = new T.Group(),
    loader = new T.TextureLoader();
  const targets = new Map<Stop, T.Group>();
  const bike = buildRideBike(cycleFit.saddleY, { bottleCage: false });
  const baby = new T.Group(),
    rail = new T.Group();
  const structures = new Set<T.Group>();
  const displays = new Map<T.Group, Stop>();
  const tile = new T.BoxGeometry(),
    soft = new RoundedBoxGeometry(1, 1, 1, 1, 0.12),
    ball = new T.SphereGeometry(1, 8, 5),
    post = new T.CylinderGeometry(1, 1, 1, 12);
  const batches = new Map<T.Group, Map<T.BufferGeometry, { matrix: T.Matrix4; color: T.Color }[]>>();
  const reflect = new T.MeshLambertMaterial();
  const own = (x = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, 0, z);
    root.add(g);
    return g;
  };
  let parent = root;
  function part(
    geo: T.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    ry = 0,
    rx = 0,
    rz = 0,
  ) {
    if (!batches.has(parent)) batches.set(parent, new Map());
    const geoMap = batches.get(parent)!;
    if (!geoMap.has(geo)) geoMap.set(geo, []);
    geoMap.get(geo)!.push({
      matrix: new T.Matrix4().compose(
        new T.Vector3(x, y, z),
        new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')),
        new T.Vector3(w, h, d),
      ),
      color: new T.Color(color),
    });
  }
  function box(
    c: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    angle = 0,
    r = false,
  ) {
    part(r ? soft : tile, c, x, y, z, w, h, d, angle);
  }
  function bush(c: string, x: number, y: number, z: number, r: number, h = r) {
    part(ball, c, x, y, z, r, h, r);
  }
  function column(c: string, x: number, y: number, z: number, r: number, h: number) {
    part(post, c, x, y, z, r, h, r);
  }
  function plane(map: T.Texture, x: number, y: number, z: number, w: number, h: number, turn = 0) {
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }));
    mesh.position.set(x, y, z);
    mesh.rotation.y = turn;
    parent.add(mesh);
    return mesh;
  }
  function sign(text: string, x: number, y: number, z: number, w: number, h: number, bg = navy, fg = bone) {
    const m = paint(Math.min(1280, Math.round((144 * w) / h)), 144, (c) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, c.canvas.width, 144);
      c.fillStyle = fg;
      c.font = 'bold 86px Arial, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(text, c.canvas.width / 2, 78, c.canvas.width - 38);
    });
    plane(m, x, y, z, w, h);
  }
  const glow = paint(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#fff0aaff');
    g.addColorStop(0.25, '#ffca7380');
    g.addColorStop(1, '#ff993300');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  // The kiosk has a static base map plus two lightweight decals. Updating
  // their transforms does not require repainting or uploading the large map.
  let marker: T.Mesh, caption: T.Mesh;
  let lastX = Infinity,
    lastZ = Infinity,
    labelY = 0;
  function locate(x: number, z: number, seconds = 0) {
    if (x !== lastX || z !== lastZ) {
      lastX = x;
      lastZ = z;
      const [u, v] = mapPoint(x, z);
      const mx = (u / 100 - 0.5) * 2.72,
        my = 1.57 + (0.5 - v / 100) * 1.7;
      marker.position.set(mx, my, 0.172);
      marker.updateMatrix();
      caption.position.x = mx + (u > 55 ? -0.274 : 0.274);
      labelY = T.MathUtils.clamp(my, 0.797, 2.295);
      caption.position.y = labelY;
      caption.updateMatrix();
    }
    const phase = seconds % 2.6;
    const rise =
      phase < 0.78 ? Math.abs(Math.sin((phase * Math.PI) / 0.39)) * (phase < 0.39 ? 0.048 : 0.024) : 0;
    if (caption.position.y !== labelY + rise) {
      caption.position.y = labelY + rise;
      caption.updateMatrix();
    }
  }
  const nightLights = new T.Group();
  nightLights.visible = false;
  root.add(nightLights);
  const lens = new T.SpriteMaterial({
    map: glow,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  const spill = new T.MeshBasicMaterial({
    map: glow,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  function lamp(x: number, z: number) {
    const bulb = new T.Sprite(lens);
    bulb.position.set(x, 0.84, z + 0.1);
    bulb.scale.setScalar(1.43);
    const disk = new T.Mesh(new T.PlaneGeometry(3.6, 3.6), spill);
    disk.position.set(x, 0.047, z);
    disk.rotation.x = -Math.PI / 2;
    nightLights.add(bulb, disk);
  }
  const lamps = new T.MeshBasicMaterial({ color: '#fff1c5' });
  const light = (x: number, y: number, z: number, w: number, h: number, d: number, material = lamps) => {
    const m = new T.Mesh(tile, material);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    parent.add(m);
  };
  let seed = 159;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  // Five scalloped petals share a single mesh. Tilt the blooms toward
  // the paths, so they read from eye level as well as from above.
  const petalShape = new T.Shape();
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    if (!i) petalShape.moveTo(0.44, 0);
    const point = (da: number, r: number): [number, number] => [r * Math.cos(a + da), r * Math.sin(a + da)];
    petalShape.bezierCurveTo(...point(0.1, 1.26), ...point(1.15, 1.26), ...point((2 * Math.PI) / 5, 0.44));
  }
  const petals = new T.ShapeGeometry(petalShape, 4);
  const pollen = new T.IcosahedronGeometry(1, 0);
  const colors = ['#ff5967', '#fff5e4', '#bc82f7', '#ff9851', '#f86aac', '#ffe15c'];
  let bunch = 0;
  function bloom(x: number, y: number, z: number, r: number, az: number) {
    const c = colors[bunch++ % colors.length];
    part(petals, c, x, y, z, r, r, r, az, -0.93, bunch * 1.7);
    part(
      pollen,
      '#ffb224',
      x + Math.sin(az) * r * 0.09,
      y + r * 0.13,
      z + Math.cos(az) * r * 0.09,
      0.35 * r,
      0.31 * r,
      0.35 * r,
    );
  }
  function planter(x: number, z: number, size = 1) {
    for (let k = 0; k < 5; k++) {
      const a = k * 2.4;
      bloom(
        x + 0.24 * size * Math.sin(a),
        size * (1.17 + 0.08 * Math.cos(a)),
        z + 0.24 * size * Math.cos(a),
        0.125 * size,
        a,
      );
    }
    column(bone, x, size * 0.3, z, 0.39 * size, 0.6 * size);
    column(wood, x, size * 0.54, z, 0.405 * size, 0.06 * size);
    for (let i = 0; i < 7; i++)
      part(
        ball,
        i % 2 ? pine : leaf,
        x + 0.22 * size * Math.sin(i * 2),
        size * (0.79 + rand() * 0.18),
        z + 0.22 * size * Math.cos(i * 2),
        0.13 * size,
        0.39 * size,
        0.12 * size,
        i * 2,
        0.57,
      );
  }
  function grove(x: number, z: number, r: number) {
    column('#945d37', x, r * 0.75, z, r * 0.135, 1.5 * r);
    for (let i = 0; i < 4; i++) {
      const a = i * 2.4;
      part(
        post,
        wood,
        x + Math.sin(a) * 0.36 * r,
        1.26 * r,
        z + 0.36 * r * Math.cos(a),
        0.055 * r,
        r,
        0.055 * r,
        a,
        0.78,
      );
      bush(
        [pine, leaf, '#8abe52', '#499763', '#7bb847'][i],
        x + Math.sin(a) * 0.65 * r,
        (1.68 + i * 0.086) * r,
        z + 0.63 * r * Math.cos(a),
        0.66 * r,
        0.78 * r,
      );
    }
    bush('#96c655', x, r * 2.38, z, r * 0.75, 0.79 * r);
  }
  function garden(x: number, z: number, w: number, d: number) {
    box('#7cbc68', x, 0.052, z, w, 0.095, d, 0, true);
    for (let j = 0; j < 12; j++) {
      const X = x + (rand() - 0.5) * (w - 0.5),
        Z = z + (rand() - 0.5) * (d - 0.5),
        h = 0.18 + rand() * 0.34;
      // Reserve the first bay of both entrance gardens for the pets.
      if (z === frontGarden.z && Math.abs(X) < homes.cat.at[0] + 0.89 + h) {
        // Consume the flower offsets so other planted beds keep their layout.
        if (j % 3 === 1) {
          bunch += 3;
          for (let i = 0; i < 3; i++) rand();
        }
        continue;
      }
      bush([leaf, pine, '#9dc851'][j % 3], X, h * 0.51, Z, h, h * 0.84);
      if (j % 3 === 1)
        for (let i = -1; i < 2; i++) {
          const a = i * 2.09 + j;
          bloom(
            X + Math.sin(a) * h * 0.46,
            h * 1.28 + rand() * 0.049,
            Z + Math.cos(a) * h * 0.46,
            0.086 + h * 0.085,
            a,
          );
        }
    }
  }
  box('#9ec979', 0, -0.27, -13.91, 90, 0.47, 62.18);
  box('#cbbfa5', 0, -0.092, 1, 30, 0.16, 24);
  for (let i = -7; i <= 7; i++)
    for (let j = -5; j <= 6; j++)
      box(
        ['#f5e8cf', '#f0e2c9', '#ede0c6', '#f4e8d3'][Math.floor(rand() * 4)],
        2 * i,
        -0.08,
        j * 2,
        1.989,
        0.16,
        1.989,
      );
  for (let i = -7; i <= 7; i++) {
    if (i === -7 || i === -2 || i === 3) parent = own();
    grove(i === -1 ? -6.1 : i === 0 ? 3.9 : i * 3.1, -14 - rand() * 4, 1.7 + rand() * 1.85);
    if (i % 2) for (const s of [-1, 1]) grove(s * (16 + rand() * 3), 2.3 * i, 1.5 + rand());
    bush('#93c77e', i * 5, 0, -29, 7, 4 + rand() * 6);
  }
  parent = root;
  for (const s of [-1, 1]) {
    garden(3.3 * s, 11.95, 2.4, 1.7);
    garden(frontGarden.x * s, frontGarden.z, frontGarden.width, frontGarden.depth);
    parent = own();
    grove(9.7 * s, frontGarden.z, 1.51);
    structures.add(parent);
    parent = root;
    garden(14 * s, 3.5, 2, 14);
    const [bx, bz, bw, bd] = labBeds[s < 0 ? 0 : 1];
    garden(bx, bz, bw * 2, bd * 2);
    for (let j = 0; j < 4; j++) {
      const [px, z] = pathLamps[j];
      lamp(s * px, z);
      column(navy, s * px, 0.39, z, 0.09, 0.78);
      column(bone, s * px, 0.79, z, 0.14, 0.24);
      column(navy, s * px, 0.93, z, 0.15, 0.05);
    }
  }
  // The first few paving stones beyond the arch form a walkable exit.
  parent = own();
  box('#f1e2c7', 0, -0.018, 15.09, 4.6, 0.035, 4.18);
  // A planted retaining bank closes the hillside below the railing.
  box('#446b55', 0, -4.89, 15.41, 90, 9.61, 3.51);
  for (let i = -3; i <= 3; i++) {
    bush(i % 2 ? leaf : pine, i * 0.71, -1.56, 17.41, 1.01, 1.32);
    bush(i % 2 ? pine : leaf, i * 0.67, -2.68, 19.06, 1.41, 1.9);
    bush(i % 2 ? leaf : pine, i * 0.72, -3.93, 21.31, 1.71, 2.42);
    bush(i % 2 ? pine : leaf, i * 0.93, -5.21, 23.15, 2.03, 3.06);
  }
  box(wood, 0, -0.015, 16.71, 4.72, 0.042, 0.93);
  box(navy, 0, 0.793, 17.04, 4.88, 0.066, 0.078);
  box('#d9aa61', 0, 0.836, 17.04, 4.88, 0.022, 0.094);
  box(navy, 0, 0.185, 17.04, 4.85, 0.04, 0.052);
  for (let i = -3; i <= 3; i++) column(navy, i * 0.79, 0.41, 17.04, 0.031, 0.81);
  for (const side of [-1, 1]) {
    grove(6.55 * side, 15.45, 1.49);
    garden(side * 5.66, 15.55, 1.54, 3.02);
    garden(side * 3.52, 13.94, 2.23, 0.73);
    const { start, run, drop, deck, inner, outer } = slope;
    const center = (outer + inner) * 0.5 * side;
    const w = outer - inner;
    // The wide landing forks at the two brass-topped posts. Slab, kerbs
    // and handrails follow the same incline as the walking surface.
    const pitch = Math.atan2(drop, run),
      length = Math.hypot(run, drop);
    box('#f1e2c7', (outer + 2.3) * 0.5 * side, -0.018, start - 1.32, outer - 2.3, 0.035, 2.64);
    part(tile, '#e4c59c', center, -drop / 2 - 0.105, start + run * 0.5, w, 0.205, length, 0, pitch);
    const landing = stairs.start - start - run;
    const span = stairs.steps * stairs.tread;
    const flight = Math.hypot(span, stairs.rise * stairs.steps);
    const stairPitch = Math.atan2(stairs.rise, stairs.tread);
    const stairCenter = stairs.start + span / 2;
    box(wood, center, -drop - 0.099, stairs.start - landing / 2, w, 0.2, landing);
    for (let i = 0; i < stairs.steps; i++) {
      const y = -drop - (i + 1) * stairs.rise,
        z = stairs.start + i * stairs.tread;
      box('#b8855d', center, y - 0.154, z + stairs.tread / 2, w, 0.29, stairs.tread);
      box('#f0d5af', center, y - 0.027, z + stairs.tread / 2, w + 0.01, 0.054, stairs.tread);
      box('#fff2d5', center, y + 0.002, z + stairs.tread - 0.04, w - 0.12, 0.005, 0.055);
    }
    box(wood, center, -totalDrop - 0.099, lowerEnd - deck / 2, w, 0.2, deck);
    for (let i = 1; i < 7; i++)
      box('#925931', center, -totalDrop + 0.002, lowerEnd - (i * deck) / 7, w, 0.005, 0.014);
    for (let i = 0; i < 12; i++) {
      const z = start + ((i + 0.5) * run) / 12;
      part(
        tile,
        i % 2 ? '#eccda4' : '#efd4af',
        center,
        groundHeight(z) + 0.001,
        z,
        w - 0.21,
        0.011,
        length / 12 - 0.016,
        0,
        pitch,
      );
    }
    for (const edge of [inner, outer]) {
      const x = side * edge;
      part(tile, navy, x, 0.76 - drop * 0.5, start + run * 0.5, 0.068, 0.07, length, 0, pitch);
      part(tile, '#d9aa61', x, 0.805 - drop * 0.5, start + run * 0.5, 0.078, 0.026, length, 0, pitch);
      part(tile, bone, x, 0.066 - drop * 0.5, start + run * 0.5, 0.13, 0.14, length, 0, pitch);
      for (const [y, c, h] of [
        [0.76, navy, 0.07],
        [0.805, '#d9aa61', 0.026],
      ] as const) {
        box(c, x, y - drop, stairs.start - landing / 2, 0.079, h, landing);
        part(tile, c, x, y - (totalDrop + drop) / 2, stairCenter, 0.079, h, flight, 0, stairPitch);
        box(c, x, y - totalDrop, lowerEnd - deck / 2, 0.079, h, deck);
      }
      for (const z of [
        start,
        start + run * 0.25,
        start + run * 0.5,
        start + run * 0.75,
        start + run,
        stairs.start,
        stairCenter,
        stairs.start + span,
        lowerEnd,
      ]) {
        if (edge === inner && z === start) continue;
        const y = groundHeight(z);
        column(navy, x, y + 0.38, z, 0.042, 0.76);
        if (z === start || z === start + run || z === lowerEnd) {
          column(bone, x, y + 0.84, z, 0.102, 0.134);
          column(navy, x, y + 0.923, z, 0.118, 0.04);
          const light = new T.Sprite(lens);
          light.scale.setScalar(1.26);
          light.position.set(x, y + 0.855, z);
          nightLights.add(light);
        }
      }
    }
    for (const y of [0.16, 0.76]) box(navy, center, y - totalDrop, lowerEnd, w, 0.052, 0.073);
    box('#d9aa61', center, 0.805 - totalDrop, lowerEnd, w, 0.026, 0.082);
    for (const z of [lowerEnd - 0.18, stairs.start + span, stairs.start]) {
      const top = groundHeight(z) - 0.12;
      column(navy, center, (top - 9.6) / 2, z, 0.21, 9.6 + top);
    }
    // Plant the hillside below the deck instead of leaving the path suspended.
    for (let j = 0; j < 15; j++) {
      const x = side * (6.48 + j * 2.9);
      const wave = Math.sin(j * 1.83 + side);
      if (j > 0)
        bush(j % 3 ? pine : leaf, x, -1.7 + wave * 0.37, 16.7 + wave * 0.42, 2.84, 2.54 + wave * 0.55);
      bush(j % 2 ? leaf : pine, x, -3.1 + wave * 0.23, 18.23 + wave * 0.35, 2.3, 2.95);
      bush(j % 2 ? pine : leaf, x, -5.2, 20.4, 3.15, 3.78);
    }
    column(bone, side * 2.38, 0.399, 17.04, 0.148, 0.81);
    lamp(side * 2.38, 17.04);
    column(navy, side * 2.38, 0.968, 17.04, 0.154, 0.067);
    column(bone, side * 2.38, 0.877, 17.04, 0.129, 0.15);
  }
  parent = root;
  root.add(wayfinding());
  column(bone, tree[0], 0.25, tree[1], 1.68, 0.49);
  column('#77a454', tree[0], 0.49, tree[1], 1.6, 0.09);
  for (let i = 0; i < 18; i++)
    bush(i % 3 ? leaf : mint, 3 + Math.cos(i * 0.35) * 1.22, 0.6, 1 + Math.sin(i * 0.35) * 1.22, 0.36);
  for (let j = 0; j < 24; j++) {
    const a = (j * Math.PI) / 12;
    bloom(3 + 1.33 * Math.sin(a), 0.942, 1 + 1.33 * Math.cos(a), 0.126, a);
  }
  const treeBed = own(),
    ordinary = own();
  treeBed.add(ordinary);
  parent = ordinary;
  grove(...tree, 1.09);
  structures.add(treeBed);
  parent = root;
  // Entry arch sits outside the circular camera sweep and frames the view looking south.
  parent = own(0, 13.08);
  structures.add(parent);
  const arch = new T.Shape();
  arch.moveTo(-3.7, 0);
  arch.lineTo(-3.7, 2.1);
  arch.absarc(0, 2.1, 3.7, Math.PI, 0, true);
  arch.lineTo(3.7, 0);
  arch.lineTo(3.22, 0);
  arch.absarc(0, 2.1, 3.22, 0, Math.PI, false);
  arch.lineTo(-3.22, 0);
  arch.closePath();
  const gate = new T.Mesh(
    new T.ExtrudeGeometry(arch, {
      depth: 0.47,
      bevelThickness: 0.045,
      bevelSize: 0.045,
      bevelSegments: 2,
      curveSegments: 20,
    }),
    new T.MeshLambertMaterial({ color: bone }),
  );
  gate.position.z = -0.24;
  parent.add(gate);
  for (const side of [-1, 1]) {
    box(navy, side * 3.46, 0.34, 0, 0.69, 0.68, 0.8, 0, true);
    box(gold, side * 3.46, 0.7, 0, 0.64, 0.08, 0.7);
    box(wood, side * 3.46, 2.08, 0, 0.65, 0.17, 0.62);
  }
  // Paint directly on the arch ring. Each glyph follows the local tangent.
  const lettering = paint(2048, 1024, (c) => {
    c.translate(1024, 1024);
    c.scale(1024 / 3.74, 1024 / 3.74);
    for (const r of [3.248, 3.674]) {
      c.beginPath();
      c.arc(0, 0, r, Math.PI, Math.PI * 2);
      c.lineWidth = 0.021;
      c.strokeStyle = '#ba7923';
      c.stroke();
    }
    c.scale(0.001, 0.001);
    c.textBaseline = 'middle';
    c.textAlign = 'center';
    c.font = '800 366px Poppins, Arial, sans-serif';
    const chars = Array.from('JACK’S PRODUCT CAMPUS');
    const steps = chars.map((char) => (c.measureText(char).width + 75) / 3460);
    const span = steps.reduce((a, b) => a + b, 0);
    let cursor = -span / 2;
    chars.forEach((char, i) => {
      c.save();
      c.rotate(cursor + steps[i] / 2);
      c.fillStyle = navy;
      c.fillText(char, 0, -3433);
      c.restore();
      cursor += steps[i];
    });
    for (const side of [-1, 1]) {
      c.save();
      c.rotate(side * (span / 2 + 0.072));
      c.translate(0, -3460);
      c.rotate(Math.PI / 4);
      c.fillStyle = '#e39a12';
      c.fillRect(-78, -78, 156, 156);
      c.restore();
    }
  });
  const band = new T.RingGeometry(3.214, 3.704, 80, 1, 0, Math.PI);
  const uv = band.getAttribute('uv'),
    points = band.getAttribute('position');
  for (let i = 0; i < points.count; i++) uv.setXY(i, 0.5 + points.getX(i) / 7.48, points.getY(i) / 3.74);
  const enamel = new T.MeshBasicMaterial({ map: lettering, transparent: true, depthWrite: false });
  for (const side of [-1, 1]) {
    const letters = new T.Mesh(band, enamel);
    letters.position.set(0, 2.1, side * 0.293);
    if (side < 0) letters.rotation.y = Math.PI;
    letters.renderOrder = 1;
    parent.add(letters);
  }
  parent = root;
  for (const {
    home: [x, z],
  } of hedges) {
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4,
        r = 0.2 + 0.057 * j;
      bloom(
        x + r * Math.sin(a),
        0.49 + 0.75 * Math.sqrt(1 - (r / 0.824) ** 2),
        z + r * Math.cos(a),
        0.125,
        a,
      );
    }
    bush(pine, x, 0.46, z, 0.824, 0.754);
    bush(leaf, x + 0.36, 0.38, z + 0.19, 0.57, 0.582);
    bush('#8bbc5a', x - 0.41, 0.27, z - 0.12, 0.523, 0.526);
  }
  const glassMap = paint(512, 256, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#b6ebff6e');
    g.addColorStop(0.5, '#b6edff23');
    g.addColorStop(1, '#8cd2eb55');
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 256);
    c.transform(1, 0, -0.42, 1, 0, 0);
    c.fillStyle = '#f0ffff42';
    for (const x of [111, 393, 538]) {
      c.fillRect(x, 0, 17, 256);
      c.fillRect(x + 23, 0, 4, 256);
    }
  });
  // Open-front pavilions with fluted panels, windows, cornices and split canopies.
  function house(
    x: number,
    z: number,
    w: number,
    color: string,
    label: string,
    back: 'tallGlass' | 'glass' | 'open' = 'tallGlass',
  ) {
    const small = back !== 'tallGlass';
    parent = own(x, z);
    parent.name = 'facade';
    const facade = parent;
    structures.add(parent);
    const h = small ? 4 : 5.4;
    box(color, 0, h - 0.55, 0.04, w, 0.99, 0.36, 0, true);
    sign(label, 0, h - 0.54, 0.226, w * 0.76, 0.84, color);
    box(gold, 0, h - 1.07, 0.18, w - 0.26, 0.086, 0.22);
    light(0, h - 1.12, 0.21, w - 0.65, 0.046, 0.13);
    box('#fff9eb', 0, h + 0.065, 0.02, w + 0.32, 0.24, 1.55);
    box(color, 0, h + 0.226, 0.04, w + 0.14, 0.11, 1.45);
    for (const s of [-1, 1]) {
      box(bone, s * (w / 2 - 0.22), h / 2, 0.26, 0.46, h, 1);
      box(color, s * (w / 2 - 0.22), h / 2, 0.8, 0.27, h - 0.41, 0.1);
      for (let i = 0; i < 3; i++)
        box(wood, s * (w * 0.5 - 0.7 - 0.152 * i), (h - 1.1) / 2, 0.05, 0.085, h - 1.2, 0.18);
      if (!small) {
        box(bone, s * w * 0.411, h - 1.29, 1.04, 0.66, 0.16, 2.4);
        light(s * w * 0.411, h - 1.4, 1.72, 0.72, 0.055, 0.45);
      }
    }
    if (back !== 'open') {
      const paneHeight = h - 1.14;
      const glass = plane(glassMap, 0, paneHeight / 2, 0, w - 0.86, paneHeight);
      glass.material.transparent = true;
      glass.material.depthWrite = false;
      glass.material.side = T.DoubleSide;
      glass.material.forceSinglePass = true;
      const bays = small ? 4 : 6;
      for (let i = 1; i < bays; i++)
        box(bone, (i / bays - 0.5) * (w - 1.52), paneHeight / 2, 0, 0.053, paneHeight, 0.083);
      box(wood, 0, 0.12, 0, w - 0.8, 0.24, 0.16);
      box(bone, 0, paneHeight - 0.45, 0, w - 0.8, 0.058, 0.084);
      if (!small) box(bone, 0, 0.99, 0, w - 0.8, 0.06, 0.084);
    }
    parent = root;
    for (let i = 0; i < 25; i++) box(i % 2 ? '#e8c38d' : '#efcf9c', x, 0.008, z + i * 0.27, w, 0.02, 0.266);
    parent = root;
    return facade;
  }
  // A private lane runs through a break in the planter behind the stroller.
  const [bayX, bayZ] = strollerSpot;
  const edgeX = 0.04,
    edgeZ = -10.62;
  box('#bdac92', edgeX, 0.24, edgeZ, 1.62, 0.52, 0.94, 0, true);
  box(bone, edgeX, 0.515, edgeZ, 1.68, 0.11, 1.02, 0, true);
  box('#76533b', edgeX, 0.572, edgeZ, 1.54, 0.025, 0.805, 0, true);
  for (let i = -2; i <= 2; i++) {
    const x = edgeX + i * 0.277,
      z = edgeZ + 0.09 * Math.cos(i * 3);
    bush(i % 2 ? pine : leaf, x, 0.615, z, 0.225, 0.268);
    for (const s of [-1, 1]) bloom(x + s * 0.066, 0.87, z + 0.109 + 0.056 * s, 0.093, i + s * 0.8);
  }
  box('#ab8660', bayX, -0.013, -14.13, 1.71, 0.042, 8.1);
  for (let i = 0; i < 16; i++)
    box(i % 2 ? '#dec6a2' : '#e9d6b8', bayX, 0.009, -10.39 - i * 0.495, 1.6, 0.024, 0.477);
  // Recess the doorway so the family crosses its threshold before going out of sight.
  const cottage = own(bayX, -18);
  parent = cottage;
  const windows = lamps.clone();
  const porch = new T.Group();
  const porchGlow = new T.Sprite(lens.clone());
  porchGlow.material.opacity = 0.56;
  porchGlow.position.set(0, 2.77, 0.31);
  porchGlow.scale.setScalar(1.06);
  const pool = new T.Mesh(new T.PlaneGeometry(1.72, 2.15), spill.clone());
  pool.material.opacity = 0.35;
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.034, 0.38);
  const bulb = new T.Mesh(tile, new T.MeshBasicMaterial({ color: '#ffda90' }));
  bulb.scale.set(0.23, 0.25, 0.135);
  bulb.position.set(0, 2.77, 0.199);
  porch.add(porchGlow, pool, bulb);
  cottage.add(porch);
  box(navy, 0, 2.77, 0.081, 0.28, 0.32, 0.15);
  box(navy, 0, 2.93, 0.157, 0.39, 0.069, 0.34);
  box(navy, 0, 2.61, 0.157, 0.32, 0.055, 0.29);
  function cottageLighting(dark: boolean, hour: number) {
    // The timeline includes 24:00 as well as 00:00.
    porch.visible = dark;
    windows.color.setHex(hour % 24 < 6 ? 0x33415c : dark ? 0xffd882 : 0xfff8e1);
  }
  for (const s of [-1, 1]) {
    box('#f6ddba', 1.73 * s, 1.6, -0.25, 1.94, 3.2, 0.5);
    box(wood, s * 0.78, 1.28, 0.04, 0.13, 2.56, 0.16);
    box(navy, 1.73 * s, 1.62, 0.038, 1.17, 1.49, 0.09);
    for (const a of [-1, 1])
      for (const b of [-1, 1]) light(1.73 * s + a * 0.26, 1.62 + b * 0.33, 0.092, 0.469, 0.61, 0.03, windows);
    box(wood, 1.73 * s, 0.845, 0.13, 1.34, 0.12, 0.31);
    part(tile, clay, s * 1.44, 3.95, -1.48, 3.41, 0.22, 4.6, 0, 0, -s * 0.49);
    box('#f0d2a2', s * 2.51, 1.52, -1.94, 0.38, 3.04, 3.39);
  }
  box(wood, 0, 2.46, 0.048, 1.68, 0.17, 0.19);
  box('#f4d3ab', 0, 2.93, -0.54, 1.62, 0.79, 1.08);
  box('#a88768', 0, 0.009, -1.6, 1.62, 0.024, 3.38);
  box('#48332e', 0, 1.62, -3.41, 5.23, 3.24, 0.3);
  box('#8d4939', 2, 4.31, -1.76, 0.52, 1.6, 0.62);
  for (let j = 0; j < 13; j++) box('#f3d9af', 0, 3.22 + j * 0.12, -1.64, 5.39 - j * 0.406, 0.125, 3.34);
  box(navy, 0, 3.75, 0.066, 0.72, 0.76, 0.07);
  light(0, 3.75, 0.114, 0.57, 0.6, 0.034, windows);
  const parking = own(bayX, bayZ);
  parent = parking;
  box(navy, 0, 0.064, 0, 0.79, 0.12, 0.48, 0, true);
  column(wood, 0, 0.47, 0, 0.06, 0.84);
  box('#f3bd56', 0, 0.93, 0, 1.33, 0.82, 0.102, 0, true);
  box(navy, 0, 0.93, 0.049, 1.25, 0.748, 0.072, 0, true);
  sign('STROLLER', 0, 1.104, 0.089, 1.15, 0.29, navy, bone);
  sign('PARKING ONLY', 0, 0.78, 0.089, 1.14, 0.25, navy, '#ffd579');
  parking.visible = false;
  parent = root;
  house(-7.9, -10, 10.5, navy, 'AI LAB   /   MoldMage');
  house(7.1, -10, 12.4, '#166963', 'PRODUCT GALLERY');
  house(-9.2, -0.86, 7.6, '#3f6089', 'JACK’S STUDIO', 'glass');
  const cafeFrame = house(10, -0.6, 6.4, clay, 'CAMPUS CAFÉ', 'open');
  // A second counter faces the gallery. Keep Jack's serving aisle
  // and the view between the cedar uprights completely open.
  const rearBar = (parent = own(10, -0.48));
  box(wood, 0, 1.085, 0, 5.12, 0.105, 0.65, 0, true);
  box('#673e2b', 0, 1.011, 0, 4.91, 0.058, 0.52);
  for (const side of [-1, 1]) {
    box(pine, side * 2.28, 0.53, 0, 0.13, 1.03, 0.52);
    box('#b69150', side * 1.18, 0.26, -0.28, 2.36, 0.045, 0.044);
    // Low planters leave the end guests' hands and plates in view.
    column(bone, side * 2.43, 1.204, 0.14, 0.096, 0.132);
    bush(pine, side * 2.43, 1.31, 0.14, 0.113, 0.088);
    for (const dx of [-0.057, 0.057]) bloom(side * 2.43 + dx, 1.39, 0.14, 0.049, side * 2);
  }
  const menuCard = paint(350, 520, (c) => {
    c.fillStyle = '#fdf3dc';
    c.fillRect(0, 0, 350, 520);
    c.fillStyle = '#154d46';
    c.fillRect(12, 12, 326, 496);
    c.fillStyle = '#ffda82';
    c.font = 'bold 54px Georgia';
    c.textAlign = 'center';
    c.fillText('MENU', 175, 86);
    c.fillStyle = '#ffde96';
    c.fillRect(40, 115, 270, 3);
    c.textAlign = 'left';
    for (const [i, label] of ['餅乾', '漢堡', '薯條', '三明治'].entries()) {
      const y = 184 + i * 77;
      c.fillStyle = '#ffcc66';
      c.font = 'bold 28px Georgia';
      c.fillText('0' + (i + 1), 56, y - 3);
      c.fillStyle = '#fff6e2';
      c.font = 'bold 41px sans-serif';
      c.fillText(label, 120, y);
    }
    c.fillStyle = '#ffde96';
    c.fillRect(40, 449, 270, 3);
    c.textAlign = 'center';
    c.font = 'bold 21px Arial';
    c.fillText('CAMPUS CAFÉ', 175, 489);
  });
  box('#825533', 0, 1.158, -0.08, 0.32, 0.04, 0.168, 0, true);
  box('#b67c4e', 0, 1.39, -0.08, 0.312, 0.458, 0.046, 0, true);
  plane(menuCard, 0, 1.39, -0.105, 0.293, 0.44, Math.PI);
  plane(menuCard, 0, 1.39, -0.055, 0.293, 0.44);
  for (const [i, x] of stools.entries()) {
    const X = x - 10;
    plane(
      paint(128, 96, (c) => {
        c.fillStyle = '#154d46';
        c.fillRect(0, 0, 128, 96);
        c.fillStyle = '#ffe4a7';
        c.textAlign = 'center';
        c.font = 'bold 76px Georgia';
        c.fillText('0' + (i + 1), 64, 74);
      }),
      X,
      0.989,
      -0.331,
      0.184,
      0.138,
      Math.PI,
    );
    column(navy, X, 0.034, -0.63, 0.234, 0.068);
    column('#996339', X, 0.38, -0.63, 0.055, 0.708);
    column(wood, X, 0.709, -0.63, 0.29, 0.085);
    column(pine, X, 0.774, -0.63, 0.276, 0.083);
    const ring = new T.Mesh(
      new T.TorusGeometry(0.159, 0.016, 5, 16),
      new T.MeshLambertMaterial({ color: '#d39d52' }),
    );
    ring.position.set(X, 0.314, stoolZ - rearBar.position.z);
    ring.rotation.x = Math.PI / 2;
    parent.add(ring);
  }
  parent = root;
  for (const s of [-1, 1]) {
    const x = 13 * s;
    for (const z of [-6.3, 1.64]) {
      // Low side rails leave the two end exhibits open at standing eye height.
      const length = z < 0 ? 6.75 : 4;
      box(bone, x, 0.29, z, 0.26, 0.56, length);
      box(wood, x, 0.6, z, 0.35, 0.078, length);
      for (const end of [-1, 1]) box(bone, x, 0.41, z + end * (length / 2 - 0.16), 0.36, 0.8, 0.36);
    }
  }
  for (const [x, z, size] of planters) planter(x, z, size);
  parent = own();
  structures.add(parent);
  const awning = parent;
  for (let j = 0; j < 15; j++) {
    const x = 10 + (j - 7) * 0.4,
      c = j % 2 ? bone : '#ed6c43';
    part(tile, c, x, 2.95, 0.38, 0.402, 0.11, 1.83, 0, 0.25);
    box(c, x, 2.62, 1.26, 0.401, 0.22, 0.12);
    bush(c, x, 2.52, 1.265, 0.2, 0.134);
  }
  parent = own();
  structures.add(parent);
  const parasol = parent;
  column(wood, 10.8, 1.57, 7, 0.055, 3.14);

  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5;
    const s = new T.Mesh(
      new T.CylinderGeometry(0.07, 1.68, 0.63, 3, 1, true, a, 0.63),
      new T.MeshStandardMaterial({ color: j % 2 ? bone : gold, side: T.DoubleSide }),
    );
    s.position.set(10.8, 2.98, 7);
    parent.add(s);
  }
  batchSolids(parasol);
  parent = own();
  const terrace = parent;
  column(wood, 10.8, 0.8, 7, 0.8, 0.12);
  column(wood, 10.8, 0.4, 7, 0.09, 0.78);
  for (const s of [-1, 1]) {
    column(pine, 10.8 + 1.19 * s, 0.55, 7, 0.35, 0.12);
    column(wood, 10.8 + 1.19 * s, 0.27, 7, 0.12, 0.55);
    box(pine, 10.8 + 1.47 * s, 0.83, 7, 0.13, 0.62, 0.6, 0, true);
  }
  parent = root;
  // A single pass of tinted glass, with highlights on the texture itself.
  const pane = paint(256, 128, (c) => {
    const gradient = c.createLinearGradient(0, 0, 0, 128);
    gradient.addColorStop(0, '#b1eeff40');
    gradient.addColorStop(1, '#efffff18');
    c.fillStyle = gradient;
    c.fillRect(0, 0, 256, 128);
    c.transform(1, 0, -0.48, 1, 0, 0);
    c.fillStyle = '#f9ffff36';
    for (const [x, w] of [
      [74, 17],
      [98, 4],
      [231, 8],
    ])
      c.fillRect(x, 0, w, 128);
  });
  function glazing(x: number, y: number, z: number, w: number, h: number, d: number) {
    const glass = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshBasicMaterial({
        map: pane,
        transparent: true,
        depthWrite: false,
      }),
    );
    glass.position.set(x, y, z);
    parent.add(glass);
  }
  const cookieColors = [
    ['#df9542', '#633223'],
    ['#854429', '#f2c481'],
  ];
  function pastryCase() {
    const x = -1.794,
      z = 0.216;
    const brass = '#b17a46',
      rim = '#ffe0a1';
    box(brass, x, 1.128, z, 1.126, 0.096, 0.768, 0, true);
    box(rim, x, 1.788, z, 1.119, 0.04, 0.762, 0, true);
    glazing(x, 1.47, z, 1.079, 0.592, 0.725);
    for (const dx of [-0.533, 0.533])
      for (const dz of [-0.351, 0.351]) box(brass, x + dx, 1.472, z + dz, 0.026, 0.593, 0.028);
    for (const shelf of [0, 1]) {
      const y = 1.192 + shelf * 0.285;
      box(bone, x, y, z, 1.024, 0.032, 0.678, 0, true);
      box(brass, x, y, z + 0.344, 1.042, 0.038, 0.022);
      for (let j = 0; j < 4; j++) {
        const [dough, chips] = cookieColors[(j + shelf) % 2];
        const cx = x + (j - 1.5) * 0.239;
        for (let n = 0; n < 3; n++) column(dough, cx, y + 0.04 + n * 0.048, z - 0.105, 0.094, 0.047);
        // Tilt the front row so both flavours are visible from the path.
        const cy = y + 0.102,
          cz = z + 0.154,
          a = 1.02;
        part(post, dough, cx, cy, cz, 0.094, 0.047, 0.094, 0, a);
        for (const dx of [-0.035, 0.035])
          for (const dz of [-0.042, 0.042])
            bush(
              chips,
              cx + dx,
              cy + Math.cos(a) * 0.024 - Math.sin(a) * dz,
              cz + Math.sin(a) * 0.024 + Math.cos(a) * dz,
              0.015,
            );
      }
    }
  }
  // Two glazed bays. A raised back row of larger models remains visible
  // above the miniatures in front. All cars share one baked mesh.
  const cabinet = (parent = own(7.95, 7));
  structures.add(cabinet);
  cabinet.name = 'Diecast collection';
  const charcoal = '#1c242c',
    alloy = '#b3c4cb';
  // One thin surface per face, visible from both directions. No solid backing
  // or nested boxes to hide the cars or double the tint when orbiting.
  const cabinetGlass = new T.MeshBasicMaterial({
    map: pane,
    transparent: true,
    opacity: 0.58,
    side: T.DoubleSide,
    depthWrite: false,
  });
  cabinetGlass.forceSinglePass = true;
  const panes = new T.InstancedMesh(new T.PlaneGeometry(), cabinetGlass, 4);
  panes.name = 'Display case glass';
  const frame = new T.Matrix4();
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? -1 : 1;
    const end = i >= 2;
    frame.makeRotationY(end ? Math.PI / 2 : 0);
    frame.scale(new T.Vector3(end ? 0.696 : 1.46, 2.08, 1));
    frame.setPosition(end ? side * 0.746 : 0, 1.183, end ? 0 : side * 0.366);
    panes.setMatrixAt(i, frame);
  }
  cabinet.add(panes);
  for (const y of [0.076, 2.295]) box(charcoal, 0, y, 0, 1.56, 0.152, 0.803, 0, true);
  for (const side of [-1, 1]) {
    for (const face of [-1, 1]) {
      box(charcoal, side * 0.746, 1.18, face * 0.352, 0.06, 2.12, 0.066);
      box('#f8fbff', side * 0.706, 1.18, face * 0.328, 0.026, 2.08, 0.026);
      light(side * 0.69, 1.186, face * 0.325, 0.013, 2.063, 0.018);
    }
    box(charcoal, side * 0.019, 1.182, 0.389, 0.034, 2.09, 0.036);
    box(alloy, side * 0.057, 1.23, 0.42, 0.018, 0.266, 0.037);
  }
  cabinet.add(carCollection(detailedCabinet));
  for (let row = 0; row < 6; row++) {
    const y = 0.168 + row * 0.34;
    box('#92a9b0', 0, y - 0.011, 0, 1.418, 0.017, 0.68);
    for (const face of [-1, 1]) box('#d9edf0', 0, y - 0.013, face * 0.346, 1.412, 0.012, 0.009);
    box('#46505a', 0, y + 0.034, -0.126, 1.39, 0.066, 0.35);
  }
  parent = root;
  function product(o: T.Group, scale: number, y: number, ry = 0) {
    if (o === bike.group) o.children.forEach((c) => batchSolids(c as T.Group));
    else batchSolids(o);
    o.scale.setScalar(scale);
    o.position.y = y;
    o.rotation.y = ry;
    parent.add(o);
  }
  function reception(h: number) {
    const steel = '#aebfcb',
      ink = '#102944';
    const x = -0.96,
      z = -0.2;
    column(navy, x, h + 0.036, z, 0.204, 0.072);
    column(steel, x, h + 0.09, z, 0.087, 0.045);
    column(navy, x, h + 0.5, z, 0.044, 0.8);
    column('#bd8027', x, h + 0.85, z, 0.125, 0.085);
    // Print the symbol into the spherical UVs on both sides of the frosted bulb.
    const glass = paint(1024, 512, (c) => {
      const tint = c.createLinearGradient(0, 0, 0, 512);
      tint.addColorStop(0, '#fff4b8');
      tint.addColorStop(0.44, '#ffdc51');
      tint.addColorStop(0.75, '#ffb620');
      tint.addColorStop(1, '#cf7926');
      c.fillStyle = tint;
      c.fillRect(0, 0, 1024, 512);
      c.fillStyle = navy;
      for (const u of [256, 768]) {
        c.beginPath();
        c.arc(u, 188, 19, 0, Math.PI * 2);
        c.fill();
        c.fillRect(u - 16, 224, 32, 110);
        c.fillRect(u - 32, 223, 47, 15);
        c.fillRect(u - 32, 321, 64, 16);
      }
    });
    const globe = new T.Mesh(new T.SphereGeometry(0.413, 36, 24), new T.MeshBasicMaterial({ map: glass }));
    globe.position.set(x, h + 1.255, z);
    parent.add(globe);
    const aura = new T.Sprite(lens.clone());
    aura.position.copy(globe.position);
    aura.scale.setScalar(2.02);
    parent.add(aura);
    const pool = new T.Mesh(new T.PlaneGeometry(1.44, 1.35), spill.clone());
    pool.position.set(x + 0.23, h + 0.003, z + 0.08);
    pool.rotation.x = -Math.PI / 2;
    parent.add(pool);
    // Open aluminium laptop. Keep the keyboard and lit display sharp from above.
    const cx = -0.085;
    part(new RoundedBoxGeometry(1.08, 0.058, 0.73, 2, 0.026), steel, cx, h + 0.031, 0.112, 1, 1, 1);
    box(ink, cx, h + 0.069, 0.023, 0.996, 0.014, 0.401);
    for (let row = 0; row < 5; row++)
      for (let k = 0; k < 12; k++) {
        if (row === 4 && k >= 4 && k <= 8) continue;
        box(
          '#61778c',
          cx + (k - 5.5) * 0.081 + (row === 4 && k === 3 ? 0.2025 : 0),
          h + 0.084,
          -0.132 + row * 0.077,
          row === 4 && k === 3 ? 0.475 : 0.071,
          0.017,
          0.065,
        );
      }
    box('#879cae', cx, h + 0.062, 0.347, 0.37, 0.007, 0.18);
    part(new RoundedBoxGeometry(1.085, 0.715, 0.045, 2, 0.021), ink, cx, h + 0.404, -0.3, 1, 1, 1, 0, -0.17);
    plane(
      paint(528, 329, (c) => {
        c.fillStyle = '#fdf8eb';
        c.fillRect(0, 0, 528, 329);
        c.fillStyle = navy;
        c.fillRect(0, 0, 528, 67);
        c.fillStyle = gold;
        c.fillRect(21, 25, 17, 21);
        c.fillStyle = bone;
        c.font = 'bold 30px Arial';
        c.fillText('Jack’s Product Campus', 52, 45);
        c.fillStyle = navy;
        c.font = 'bold 29px Arial';
        c.fillText('SELECTED WORKS', 24, 116);
        [pine, '#5486ab', clay].forEach((color, i) => {
          const a = 24 + i * 165;
          c.fillStyle = color;
          c.fillRect(a, 139, 149, 100);
          c.fillStyle = bone;
          c.fillRect(a + 37, 157, 78, 53);
          c.fillRect(a + 63, 215, 26, 5);
          c.fillStyle = navy;
          c.fillRect(a + 43, 163, 66, 39);
          c.font = 'bold 22px Arial';
          c.fillText(['MoldMage', 'AI PC', 'BabyFlow'][i], a, 270);
          c.fillStyle = '#d0d9db';
          c.fillRect(a, 285, 116, 8);
          c.fillRect(a, 302, 82, 7);
        });
      }),
      cx,
      h + 0.406,
      -0.273,
      1.009,
      0.629,
    ).rotation.x = -0.17;
    const bx = 0.924;
    box(navy, bx, h + 0.035, -0.21, 0.59, 0.07, 0.45, 0, true);
    for (let i = 0; i < 3; i++)
      part(
        tile,
        i === 2 ? bone : pine,
        bx,
        h + 0.465 + i * 0.021,
        -0.27 + i * 0.041,
        0.515,
        0.827,
        0.037,
        0,
        -0.14,
      );
    plane(
      paint(256, 400, (c) => {
        c.fillStyle = bone;
        c.fillRect(0, 0, 256, 400);
        c.fillStyle = navy;
        c.font = 'bold 45px Arial';
        c.fillText('Jack', 20, 67);
        c.fillText('Chen', 20, 114);
        c.fillStyle = gold;
        c.fillRect(20, 140, 60, 12);
        c.fillStyle = pine;
        c.font = 'bold 20px Arial';
        c.fillText('PRODUCT DESIGN', 20, 198);
        c.fillStyle = '#72848e';
        [195, 165, 197, 144].forEach((w, i) => c.fillRect(20, 222 + i * 22, w, 8));
        c.fillStyle = navy;
        c.fillRect(0, 319, 256, 81);
        c.fillStyle = bone;
        c.font = '23px Arial';
        c.fillText('taiyun.design', 22, 370);
      }),
      bx,
      h + 0.51,
      -0.166,
      0.5,
      0.795,
    ).rotation.x = -0.14;
    for (let i = 0; i < 4; i++)
      box(i % 2 ? bone : '#d4cbb8', bx - 0.03, h + 0.024 + i * 0.04, 0.389, 0.559, 0.04, 0.326, -0.12);
    const card = plane(
      paint(408, 232, (c) => {
        c.fillStyle = navy;
        c.fillRect(0, 0, 408, 232);
        c.fillStyle = gold;
        c.fillRect(28, 114, 47, 45);
        c.fillStyle = bone;
        c.font = 'bold 116px Arial';
        c.fillText('J', 53, 143);
        c.font = 'bold 46px Arial';
        c.fillText('Jack Chen', 139, 109);
        c.font = '25px Arial';
        c.fillText('taiyun.design', 143, 151);
      }),
      bx - 0.03,
      h + 0.166,
      0.389,
      0.548,
      0.316,
    );
    card.rotation.set(-Math.PI / 2, -0.12, 0, 'YXZ');
  }
  const tex = (url: string) => {
    const t = loader.load(url);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const tentSign = { x: 1.105, z: 0.114, scale: 0.78 };
  function workbench() {
    const steel = '#9faebb',
      ink = '#1d2939',
      paper = '#fffdf7',
      h = 0.855;
    // Oak desk, open leg frame and two drawers with recessed pulls.
    box(wood, 0, h - 0.057, 0, 2.78, 0.114, 1.56, 0, true);
    for (const z of [-0.57, 0.57]) box(navy, -1.19, 0.37, z, 0.106, 0.745, 0.102);
    box(navy, -1.19, 0.054, 0, 0.14, 0.108, 1.25);
    box(navy, 0, 0.649, -0.587, 2.4, 0.135, 0.115);
    box(navy, 0.904, 0.374, -0.025, 0.683, 0.748, 1.32, 0, true);
    for (const y of [0.228, 0.559]) {
      box(bone, 0.904, y, 0.635, 0.608, 0.302, 0.062, 0, true);
      box(navy, 0.904, y + 0.046, 0.678, 0.205, 0.038, 0.045, 0, true);
    }
    // A small freestanding plaque shares the existing workbench interaction.
    box(wood, 1.01, h + 0.026, 0.631, 0.73, 0.052, 0.146, 0, true);
    box(navy, 1.01, h + 0.177, 0.631, 0.696, 0.262, 0.044);
    plane(paint(512, 184, (c) => {
      c.fillStyle = navy;
      c.fillRect(0, 0, 512, 184);
      c.fillStyle = gold;
      c.fillRect(221, 19, 70, 8);
      c.textAlign = 'center';
      c.fillStyle = paper;
      c.font = 'bold 45px Arial, sans-serif';
      c.fillText("JACK'S WORKSHOP", 256, 88, 478);
      c.font = '35px Arial, sans-serif';
      c.fillText('Resources & Services', 256, 142);
    }), 1.01, h + 0.177, 0.657, 0.685, 0.246);
    // Monitor with a cast-metal pedestal, camera and 16:9 design canvas.
    box(steel, 0, h + 0.035, -0.345, 0.674, 0.07, 0.424, 0, true);
    box(steel, 0, h + 0.218, -0.419, 0.149, 0.38, 0.11);
    part(new RoundedBoxGeometry(1.78, 1.064, 0.1, 2, 0.045), ink, 0, 1.705, -0.398, 1, 1, 1);
    plane(tex(import.meta.env.BASE_URL + 'campus/studio.webp'), 0, 1.727, -0.346, 1.68, 0.945);
    box(steel, 0, 1.219, -0.344, 1.69, 0.06, 0.012);
    bush(navy, 0, 2.218, -0.342, 0.012);
    // Desk mat and compact low-profile keyboard. Keys share a single instance batch.
    box('#415666', 0.06, h + 0.012, 0.343, 1.595, 0.024, 0.723, 0, true);
    box(steel, -0.083, h + 0.056, 0.336, 1.068, 0.063, 0.397, 0, true);
    for (let row = 0; row < 5; row++) {
      for (let i = 0; i < 14; i++) {
        if (row === 4 && i > 3 && i < 10) continue;
        const space = row === 4 && i === 3;
        box(
          i === 0 && row === 0 ? clay : i === 13 && row === 2 ? gold : paper,
          -0.561 + (space ? 6 : i) * 0.073,
          h + 0.103,
          0.192 + row * 0.071,
          space ? 0.497 : 0.063,
          0.037,
          0.061,
        );
      }
    }
    part(ball, paper, 0.669, h + 0.081, 0.36, 0.109, 0.074, 0.172);
    box(ink, 0.669, h + 0.154, 0.312, 0.018, 0.013, 0.058);
    // A hinged task lamp with a spun shade.
    column(navy, -1.129, h + 0.04, -0.18, 0.181, 0.08);
    for (const [x, y, length, angle] of [
      [-1.207, 1.202, 0.579, 0.28],
      [-1.127, 1.738, 0.594, -0.57],
    ]) {
      part(post, navy, x, y, -0.18, 0.028, length, 0.028, 0, 0, angle);
    }
    for (const [x, y] of [
      [-1.285, 1.48],
      [-0.967, 1.982],
    ]) {
      part(post, gold, x, y, -0.18, 0.064, 0.08, 0.064, 0, Math.PI / 2);
    }
    part(
      new T.CylinderGeometry(0.093, 0.235, 0.263, 18),
      gold,
      -0.965,
      1.863,
      -0.046,
      1,
      1,
      1,
      0,
      -0.66,
      0.23,
    );
    const bulb = new T.Mesh(ball, lamps);
    bulb.position.set(-0.932, 1.748, 0.051);
    bulb.scale.setScalar(0.091);
    parent.add(bulb);
    // Open sketchbook and pencil on the left.
    box('#415c72', -1.024, h + 0.029, 0.422, 0.514, 0.052, 0.606, -0.15, true);
    box(paper, -1.024, h + 0.064, 0.422, 0.487, 0.025, 0.572, -0.15);
    for (let i = 0; i < 5; i++)
      box('#93a6b0', -1.001 - i * 0.008, h + 0.079, 0.241 + i * 0.054, 0.316, 0.004, 0.011, -0.15);
    part(post, gold, -1.016, h + 0.1, 0.569, 0.019, 0.467, 0.019, 0, 0, 1.82);
    // A two-sided LED tent sign. Both faces share the same backlit artwork.
    const poster = paint(384, 512, (c) => {
      c.fillStyle = '#fffdee';
      c.fillRect(0, 0, 384, 512);
      c.shadowColor = '#ffaf53';
      c.shadowBlur = 16;
      c.fillStyle = '#fff4dc';
      c.fillRect(16, 16, 352, 480);
      c.shadowBlur = 0;
      for (const x of [16, 280]) {
        c.fillStyle = '#ff6427';
        c.fillRect(x, 16, 88, 480);
      }
      c.fillStyle = '#211b16';
      c.strokeStyle = c.fillStyle;
      c.lineWidth = 7;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '900 206px "PingFang TC", "Noto Sans TC", sans-serif';
      for (const [i, letter] of ['洋', '流'].entries()) {
        c.strokeText(letter, 192, 141 + i * 222);
        c.fillText(letter, 192, 141 + i * 222);
      }
      c.font = 'bold 20px Arial';
      for (const side of [-1, 1]) {
        c.save();
        c.translate(192 + side * 165, 256);
        c.rotate((side * Math.PI) / 2);
        for (const x of [-150, 0, 150]) {
          c.fillStyle = '#201d19';
          c.fillRect(x - 55, -11, 110, 22);
          c.fillStyle = '#fff4dc';
          c.fillText('20261128', x, 1);
        }
        c.restore();
      }
    });
    const { x: cx, z: cz, scale: s } = tentSign;
    const tilt = 0.26, frameColor = '#242323';
    for (const side of [1, -1]) {
      const angle = side === 1 ? 0 : Math.PI;
      const z = cz + side * 0.069 * s;
      part(soft, frameColor, cx, h + 0.318 * s, z, 0.428 * s, 0.538 * s, 0.036 * s, angle, -tilt);
      const face = plane(poster, cx, h + 0.323 * s, z + side * 0.02 * s, 0.367 * s, 0.47 * s, angle);
      face.rotation.set(-tilt, angle, 0, 'YXZ');
      for (const x of [cx - 0.172 * s, cx + 0.172 * s])
        part(soft, frameColor, x, h + 0.037 * s, cz + side * 0.143 * s, 0.082 * s, 0.075 * s, 0.042 * s, angle, -tilt);
    }
    part(post, frameColor, cx, h + 0.575 * s, cz, 0.018 * s, 0.416 * s, 0.018 * s, 0, 0, Math.PI / 2);
    box(frameColor, cx, h + 0.072 * s, cz, 0.394 * s, 0.02 * s, 0.253 * s);
    // Desktop planter and a ceramic cup with drawing pens.
    column(bone, 1.097, h + 0.138, -0.394, 0.183, 0.278);
    column('#68412b', 1.097, h + 0.276, -0.394, 0.162, 0.013);
    for (let i = 0; i < 7; i++)
      part(ball, i % 2 ? leaf : pine, 1.097, h + 0.367, -0.394, 0.061, 0.222, 0.074, i * 2.39, 0.8);
    column('#447b80', -0.628, h + 0.14, -0.066, 0.117, 0.28);
    column(ink, -0.628, h + 0.281, -0.066, 0.096, 0.008);
    for (let i = -1; i <= 1; i++)
      part(
        post,
        [gold, navy, clay][i + 1],
        -0.628 + i * 0.061,
        h + 0.338,
        -0.066,
        0.017,
        0.355 + i * 0.065,
        0.017,
        0,
        0,
        -i * 0.24,
      );
  }
  for (const {
    id,
    target: [x, z],
    width: w,
    name,
  } of places) {
    if (id === 'collection') {
      targets.set(id, cabinet);
      continue;
    }
    if (id === 'bar') {
      targets.set(id, rearBar);
      displays.set(rearBar, id);
      continue;
    }
    const g = (parent = id === 'terrace' ? terrace : own(x, z));
    targets.set(id, g);
    const item = exhibits.find((e) => e.id === id);
    displays.set(g, id);
    if (id === 'bench') {
      for (let i = 0; i < 3; i++) box(wood, 0, 0.51, -0.22 + 0.21 * i, 3.1, 0.12, 0.2, 0, true);
      for (const s of [-1, 1]) box(navy, s * 1.24, 0.24, 0, 0.135, 0.49, 0.56);
      box(wood, 0, 0.9, -0.3, 3.1, 0.22, 0.09, 0, true);
      for (const s of [-1, 1]) box(navy, s * 1.24, 0.71, -0.31, 0.1, 0.57, 0.08);
    } else if (id === 'terrace') {
      // Furniture stays in view when the umbrella blocks the camera.
    } else if (id === 'media') {
      // Play Lab arcade kiosk.
      box(navy, 0, 0.107, 0, w, 0.216, 1.09, 0, true);
      box('#1c5756', 0, 0.528, 0, w - 0.19, 0.842, 0.881, 0, true);
      box(navy, 0, 1.495, -0.175, w, 1.65, 0.51, 0, true);
      box(gold, 0, 2.207, -0.132, w + 0.039, 0.314, 0.65, 0, true);
      sign('PLAY LAB', 0, 2.21, 0.199, 1.52, 0.232, gold, navy);
      box('#f1ede0', 0, 0.927, 0.31, w, 0.131, 0.623, 0, true);
      // One canvas and a single draw, using the same two SS previews as the garage.
      const previews: HTMLImageElement[] = [];
      function arcade(c: CanvasRenderingContext2D) {
        c.save();
        c.scale(1.5, 1.5);
        const grad = c.createLinearGradient(0, 0, 570, 410);
        grad.addColorStop(0, '#081831');
        grad.addColorStop(0.56, '#143758');
        grad.addColorStop(1, '#17646b');
        c.fillStyle = grad;
        c.fillRect(0, 0, 720, 414);
        c.fillStyle = '#96e7fc14';
        for (let i = 0; i < 720; i += 38) {
          c.fillRect(i, 0, 1.5, 414);
          c.fillRect(0, i, 720, 1.5);
        }
        c.save();
        c.transform(1, -0.19, -0.42, 1, 0, 0);
        for (const [y, h, color] of [
          [246, 5, '#16e9db'], [260, 24, '#1f95ae'], [291, 4, '#6ffff1'],
          [303, 112, '#0e1a31'], [420, 12, '#ffb721'], [439, 3, '#fbe595'],
        ] as const) {
          c.fillStyle = color;
          c.fillRect(0, y, 1090, h);
        }
        c.restore();
        c.save();
        c.translate(556, 102);
        c.scale(10.4, 9);
        c.translate(0, -2);
        const track = new Path2D('M0 9.5L-0.6 9.4L-1.1 9.5L-1.7 9.5L-2.2 9.5L-2.8 9.5L-3.3 9.5L-3.9 9.5L-4.4 9.4L-5 9.4L-5.5 9.4L-6.1 9.4L-6.6 9.3L-7.2 9.3L-7.7 9.2L-8.3 9.2L-8.8 9.2L-9.4 9.2L-10 9.1L-10.5 9L-11 8.8L-11.4 8.4L-11.7 7.9L-11.9 7.4L-12 6.9L-12 6.3L-11.8 5.8L-11.6 5.3L-11.3 4.8L-11 4.4L-10.5 4.1L-10 3.9L-9.4 3.8L-8.8 3.8L-8.3 3.7L-7.7 3.6L-7.2 3.6L-6.6 3.6L-6.1 3.5L-5.5 3.4L-5 3.1L-4.7 2.8L-4.4 2.3L-4.1 1.8L-4 1.3L-4 0.7L-4.1 0.2L-4.3 -0.3L-4.6 -0.8L-5 -1.2L-5.4 -1.5L-5.9 -1.7L-6.5 -1.8L-7 -1.9L-7.6 -2L-8.2 -2.1L-8.7 -2.2L-9.2 -2.4L-9.7 -2.7L-10.2 -2.9L-10.6 -3.3L-10.9 -3.7L-10.8 -4.2L-10.6 -4.7L-10.3 -5.1L-9.8 -5.4L-9.3 -5.6L-8.8 -5.6L-8.2 -5.6L-7.7 -5.6L-7.1 -5.6L-6.5 -5.6L-6 -5.6L-5.4 -5.6L-4.9 -5.6L-4.3 -5.6L-3.7 -5.6L-3.2 -5.6L-2.6 -5.6L-2.1 -5.6L-1.5 -5.6L-0.9 -5.6L-0.4 -5.6L0.2 -5.6L0.8 -5.6L1.3 -5.6L1.9 -5.6L2.4 -5.6L3 -5.6L3.6 -5.6L4.1 -5.6L4.7 -5.6L5.2 -5.6L5.8 -5.6L6.4 -5.6L6.9 -5.6L7.5 -5.6L8 -5.6L8.6 -5.7L9.1 -5.7L9.7 -5.7L10.2 -5.6L10.7 -5.4L11.1 -5.1L11.5 -4.7L11.7 -4.2L11.6 -3.6L11.4 -3.1L11.1 -2.7L10.7 -2.3L10.2 -2L9.7 -1.8L9.1 -1.7L8.6 -1.6L8 -1.5L7.5 -1.5L6.9 -1.4L6.4 -1.4L5.8 -1.3L5.2 -1.3L4.7 -1.2L4.2 -1.2L3.6 -1.2L3.1 -1.1L2.6 -1L2.1 -0.8L1.6 -0.5L1.1 -0.3L0.6 0.1L0.3 0.5L0.2 1.1L0.2 1.6L0.4 2.2L0.6 2.7L0.9 3.1L1.3 3.5L1.8 3.8L2.3 3.9L2.9 4L3.4 4.1L3.9 4.2L4.5 4.3L5 4.4L5.6 4.4L6.2 4.4L6.7 4.4L7.3 4.4L7.8 4.5L8.4 4.5L8.9 4.5L9.5 4.6L10 4.7L10.5 4.9L11 5.3L11.3 5.7L11.6 6.2L11.8 6.7L11.8 7.3L11.5 7.8L11.2 8.3L10.9 8.7L10.4 9.1L10 9.4L9.4 9.5L8.9 9.6L8.3 9.7L7.8 9.7L7.2 9.7L6.7 9.7L6.1 9.7L5.6 9.7L5 9.7L4.5 9.6L3.9 9.6L3.4 9.5L2.8 9.5L2.2 9.5L1.7 9.5L1.1 9.5L0.6 9.5L0 9.5Z');
        c.lineJoin = 'round';
        c.lineWidth = 2.3;
        c.strokeStyle = '#081a2b';
        c.stroke(track);
        c.lineWidth = 1.05;
        c.strokeStyle = '#7cf9df';
        c.stroke(track);
        c.fillStyle = '#ffc837';
        c.beginPath();
        c.arc(0, 9.45, 1.6, 0, Math.PI * 2);
        c.fill();
        c.restore();
        c.save();
        c.transform(1, 0, -0.15, 1, 0, 0);
        c.font = '1000 90px Arial, sans-serif';
        c.fillStyle = '#fffaf0';
        c.fillText('SKY', 45, 100);
        c.fillStyle = '#ffcb36';
        c.fillText('CIRCUIT', 52, 183, 340);
        for (let i = 0; i < 9; i++)
          for (let j = 0; j < 3; j++)
            if ((i + j) % 2 === 0) c.fillRect(270 + 16 * i, 50 + 16 * j, 16, 16);
        c.restore();
        for (const [i, x, y, width] of [[0, 358, 139, 354], [1, -4, 132, 522]]) {
          if (!previews[i]) continue;
          c.save();
          c.shadowColor = '#03091eee';
          c.shadowOffsetY = 14;
          c.shadowBlur = 18;
          c.drawImage(previews[i], x, y, width, width * 0.525);
          c.restore();
        }
        c.fillStyle = '#ffcb36';
        c.fillRect(0, 358, 720, 56);
        c.fillStyle = '#0e263c';
        c.textAlign = 'center';
        c.font = '900 34px system-ui, sans-serif';
        c.fillText('10 款車   ×   4 種跑法', 358, 398, 330);
        c.restore();
      }
      const screen = paint(1080, 621, arcade);
      const base = import.meta.env.BASE_URL;
      const garage = base === './case-assets/' ? './' : base + 'play-lab/';
      const images = new T.ImageLoader();
      ['Chiron', 'Revuelto'].forEach((code, i) => {
        images.load(garage + 'lineup/' + code + '.webp', (img) => {
          previews[i] = img;
          arcade(screen.image.getContext('2d')!);
          screen.needsUpdate = true;
        });
      });
      plane(screen, 0, 1.542, 0.085, 1.827, 1.051);
      for (const side of [-1, 1]) {
        column(navy, side * 0.55, 1.074, 0.372, 0.035, 0.168);
        bush(clay, side * 0.55, 1.16, 0.372, 0.078);
        for (let i = 0; i < 2; i++)
          column(i ? gold : pine, side * 0.55 + 0.172 + i * 0.142, 1.008, 0.399, 0.057, 0.038);
      }
      sign('▶  立即試玩', 0, 0.545, 0.449, 1.49, 0.29, gold, navy);
    } else if (id === 'booth') {
      box(navy, 0, 1.24, 0, 1.55, 2.48, 1.16, 0, true);
      box('#47a395', 0, 1.26, 0.535, 1.42, 2.32, 0.15, 0, true);
      box(bone, 0, 2.33, 0, 1.67, 0.41, 1.29, 0, true);
      sign('PHOTO BOOTH', 0, 2.32, 0.651, 1.49, 0.32, bone, navy);
      const sample = tex(import.meta.env.BASE_URL + 'campus/booth.webp');
      part(new RoundedBoxGeometry(1.255, 0.966, 0.081, 2, 0.038), navy, 0, 1.32, 0.62, 1, 1, 1);
      plane(sample, 0, 1.32, 0.663, 1.15, 0.8625);
      part(post, navy, 0, 1.97, 0.68, 0.14, 0.12, 0.14, 0, Math.PI / 2);
      part(post, '#77acc6', 0, 1.97, 0.75, 0.076, 0.05, 0.076, 0, Math.PI / 2);
      bush(bone, 0.026, 2, 0.785, 0.027);
      box(navy, 0, 0.68, 0.628, 0.78, 0.13, 0.12);
      // A second print feeds out of the slot and leans against the tray.
      plane(sample, 0, 0.542, 0.726, 0.368, 0.276).rotation.x = -0.22;
      box(wood, 0, 0.38, 0.71, 1.31, 0.08, 0.32, 0, true);
      bush(gold, 0.515, 0.686, 0.653, 0.081);
    } else if (id === 'bike') {
      product(bike.group, cycleFit.scale, 0.021, rackYaw);
      const rear = -0.725 * cycleFit.scale;
      box(navy, Math.sin(rackYaw) * rear, 0.041, Math.cos(rackYaw) * rear, 0.25, 0.051, 0.37, rackYaw, true);
    } else if (id === 'directory') {
      g.rotation.y = -0.34;
      // A landscape wayfinding sign, with the same floor plan as the interactive directory.
      for (const side of [-1, 1]) {
        const x = side * 1.06;
        box(navy, x, 0.079, 0, 0.51, 0.158, 0.68, 0, true);
        box(navy, x, 0.435, 0, 0.22, 0.71, 0.23, 0, true);
        box(gold, x, 0.51, 0, 0.228, 0.068, 0.236);
      }
      part(new RoundedBoxGeometry(3, 2.1, 0.225, 2, 0.07), navy, 0, 1.64, 0, 1, 1, 1);
      box(wood, 0, 0.666, 0.022, 2.95, 0.082, 0.22, 0, true);
      plane(tex(import.meta.env.BASE_URL + 'campus/directory.png'), 0, 1.57, 0.115, 2.72, 1.7);
      marker = plane(
        paint(96, 96, (c) => {
          c.fillStyle = '#fffdf6';
          c.beginPath();
          c.arc(48, 48, 47, 0, 2 * Math.PI);
          c.fill();
          c.fillStyle = '#c33e2c';
          c.beginPath();
          c.arc(48, 48, 32, 0, 2 * Math.PI);
          c.fill();
        }),
        0,
        1.57,
        0.172,
        0.074,
        0.074,
      );
      caption = plane(
        paint(416, 112, (c) => {
          c.fillStyle = '#fffdf6';
          c.beginPath();
          c.roundRect(0, 0, 416, 112, 56);
          c.fill();
          c.fillStyle = '#ba3829';
          c.beginPath();
          c.roundRect(6, 6, 404, 100, 50);
          c.fill();
          c.fillStyle = '#fff';
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = 'bold 51px Poppins, Arial, sans-serif';
          c.fillText('You are here', 208, 60, 350);
        }),
        0,
        1.57,
        0.169,
        0.46,
        0.124,
      );
      for (const decal of [marker, caption]) (decal.material as T.MeshBasicMaterial).alphaTest = 0.42;
      sign('CAMPUS MAP   /   園區導覽', 0, 2.537, 0.117, 2.2, 0.198);
    } else if (id === 'studio') {
      workbench();
    } else {
      const h = id === 'amr-robot' ? 0.4 : id === 'cafe' || id === 'card' ? 1.08 : 0.79,
        d = id === 'ai-pc' ? 2 : 1.57;
      if (id === 'card') g.rotation.y = 0.35;
      box(bone, 0, h * 0.5 - 0.05, 0, w - 0.2, h - 0.1, d - 0.15, 0, true);
      box(wood, 0, h - 0.058, 0, w, 0.116, d, 0, true);
      box(navy, 0, 0.082, 0, w - 0.3, 0.14, d - 0.16);
      box(gold, 0, 0.171, 0, w - 0.285, 0.045, d - 0.159);
      const title = id === 'card' ? 'Information' : id === 'cafe' ? 'CAMPUS COFFEE' : name;
      sign(
        title,
        0,
        h * 0.59,
        d * 0.5 - 0.069,
        w * 0.79,
        Math.min(0.41, h * 0.72),
        id === 'cafe' ? clay : navy,
      );
      if (id === 'moldmage') {
        // A physical bezel with a small, constant radius, independent of the monitor size.
        const screenHeight = 1.79,
          screenWidth = (screenHeight * 1394) / 1005;
        const cx = -0.49,
          cy = h + 1.27;
        box('#617184', cx, h + 0.034, 0, 1.07, 0.068, 0.56, 0, true);
        box(navy, cx, h + 0.23, -0.047, 0.29, 0.38, 0.16);
        part(
          new RoundedBoxGeometry(screenWidth + 0.17, screenHeight + 0.18, 0.15, 2, 0.047),
          navy,
          cx,
          cy,
          0,
          1,
          1,
          1,
        );
        box('#0d1e32', cx, cy, 0.077, screenWidth + 0.055, screenHeight + 0.055, 0.013);
        plane(tex(item.thumbnail), cx, cy, 0.086, screenWidth, screenHeight);
        box('#98e0c1', cx + 1.22, cy - 0.946, 0.076, 0.066, 0.014, 0.007);
        const mold = buildMoldProp();
        product(mold, 0.82, h, -0.22);
        mold.position.x = 1.6;
      }
      if (id === 'babyflow') {
        product(buildBabyflow(tex(item.thumbnail), rail), 1, h);
        rail.position.y = h;
        batchSolids(rail);
        g.add(rail, baby);
        baby.name = 'BabyFlow-swaddle';
        baby.position.set(-0.52, h + 0.59, 0.316);
        parent = baby;
        const round = new T.SphereGeometry(1, 20, 14);
        // A single figure travels between the pillow and Jack's arms.
        part(round, '#54aca7', 0.106, 0, 0, 0.302, 0.148, 0.165);
        part(round, '#98d9c9', 0.068, 0.031, 0, 0.215, 0.14, 0.176, 0, 0, -0.27);
        part(round, '#e7f5da', -0.035, 0.082, 0, 0.094, 0.093, 0.168, 0, 0, -0.47);
        part(round, '#ffbc91', -0.205, 0.038, 0, 0.164, 0.155, 0.162);
        part(round, '#60402e', -0.298, 0.088, 0, 0.084, 0.125, 0.121);
        part(round, '#65422e', -0.293, 0.182, 0.011, 0.051, 0.025, 0.079, 0, 0, -0.35);
        for (const side of [-1, 1]) {
          part(round, '#ffad82', -0.2, 0.048, side * 0.155, 0.035, 0.035, 0.034);
          part(round, '#f99075', -0.171, 0.166, side * 0.083, 0.019, 0.009, 0.025);
          part(round, '#ffcd9e', -0.071, 0.156, side * 0.092, 0.048, 0.043, 0.042);
          for (let j = -2; j <= 2; j++)
            part(
              round,
              '#523832',
              -0.215 - 0.0019 * j * j,
              0.184 - 0.002 * j,
              0.05 * side + 0.011 * j,
              0.005,
              0.004,
              0.009,
            );
        }
        part(round, '#ffae79', -0.185, 0.194, 0, 0.013, 0.011, 0.013);
        part(round, '#ab5b50', -0.15, 0.182, 0, 0.01, 0.006, 0.016);
        parent = g;
      }
      if (id === 'amr-robot')
        product(buildRobotCluster(tex(import.meta.env.BASE_URL + 'exhibit/robot-dashboard.jpg')), 0.85, h);
      if (id === 'ai-pc') product(buildLaptopCluster(), 0.79, h);
      if (id === 'esg-board-game') product(buildBoardGameCluster(), 0.75, h);
      if (id === 'angleasy') product(buildSmallExhibit(id, trainingScreen()), 0.96, h);
      if (id === 'drone') {
        product(buildSmallExhibit(id, tex(item.thumbnail)), 0.95, h);
        product(buildHangingDrone(), 1, 1.98);
      }
      if (id === 'card') {
        reception(h);
      }
      if (id === 'cafe') {
        pastryCase();
        box(navy, -0.54, 1.56, 0.05, 1.24, 0.97, 0.87, 0, true);
        box(wood, -0.54, 1.79, 0.53, 1.15, 0.31, 0.18, 0, true);
        for (let i = 0; i < 5; i++) {
          const x = 0.45 + i * 0.216;
          column(bone, x, 1.204, 0.45, 0.084, 0.24);
          column(i % 2 ? clay : pine, x, 1.21, 0.45, 0.087, 0.095);
          column(bone, x, 1.329, 0.45, 0.092, 0.024);
        }
        box('#3f5468', -0.54, 1.128, 0.47, 1.16, 0.066, 0.51);
        for (const s of [-1, 1]) {
          column('#c5c4bf', -0.54 + s * 0.26, 1.602, 0.59, 0.064, 0.118);
          box(navy, -0.54 + s * 0.395, 1.626, 0.59, 0.206, 0.046, 0.056);
          column('#562c17', -0.54 + s * 0.26, 1.317, 0.6, 0.095, 0.012);
        }
        for (const s of [-1, 1]) {
          column(bone, -0.54 + s * 0.26, 1.219, 0.6, 0.112, 0.21);
          bush(gold, -0.54 + s * 0.26, 1.79, 0.635, 0.049);
        }
        for (const side of [-1, 1]) {
          if (side < 0) continue;
          column(bone, side * 1.99, 1.32, 0, 0.24, 0.48);
          bush(leaf, side * 1.99, 1.68, 0, 0.32);
        }
      }
    }
    parent = root;
  }
  // Only draw the table setting while the guest is seated.
  parent = targets.get('bench');
  column(wood, 1.01, 0.768, 0.415, 0.439, 0.075);
  column(navy, 1.01, 0.38, 0.415, 0.053, 0.76);
  column(navy, 1.01, 0.043, 0.415, 0.227, 0.086);
  const refreshments = new T.Group();
  const servingBoard = (parent = new T.Group());
  box('#814427', 0, -0.017, 0, 0.875, 0.031, 0.533, 0, true);
  box('#dfa366', 0, -0.006, 0, 0.849, 0.012, 0.506, 0, true);
  refreshments.add(servingBoard);
  // A pre-ordered cup travels with the guest, separately from the cookies.
  const cupSetting = (parent = new T.Group());
  const mug = buildCoffeeCup();
  mug.position.set(-0.237, 0.034, 0.025);
  mug.scale.setScalar(1.32);
  parent.add(mug);
  column(bone, -0.237, 0.017, 0.025, 0.175, 0.034);
  parent = refreshments;
  column('#c68447', 0.174, 0.019, 0, 0.233, 0.032);
  column(bone, 0.174, 0.04, 0, 0.24, 0.03);
  // Whole and bitten biscuits share the same pivot, so the bites happen in the hand.
  const cut = new T.Shape();
  cut.absarc(0, 0, 0.093, 2.38, Math.PI * 2 + 0.76, false);
  cut.quadraticCurveTo(0.049, 0.015, 0.022, 0.042);
  cut.quadraticCurveTo(0, 0.007, -0.023, 0.042);
  cut.quadraticCurveTo(-0.051, 0.015, -0.067, 0.064);
  const bitten = new T.ExtrudeGeometry(cut, {
    depth: 0.039,
    bevelSize: 0.003,
    bevelThickness: 0.004,
    bevelSegments: 1,
    curveSegments: 8,
  });
  bitten.translate(0, 0, -0.0195).rotateX(-Math.PI / 2);
  const biscuits = [0, 1, 2].map((i) => {
    const biscuit = new T.Group(),
      full = new T.Group(),
      half = new T.Group();
    biscuit.position.set(0.174 + Math.cos(i * 2.094) * 0.112, 0.08, Math.sin(i * 2.094) * 0.112);
    biscuit.add(full, half);
    refreshments.add(biscuit);
    const [dough, chips] = cookieColors[i % 2];
    parent = full;
    column(dough, 0, 0, 0, 0.094, 0.047);
    parent = half;
    part(bitten, dough, 0, 0, 0, 1, 1, 1);
    half.visible = false;
    for (const side of [-1, 1]) {
      parent = side < 0 ? full : biscuit;
      for (const x of [-0.035, 0.035]) bush(chips, x, 0.024, side * 0.042, 0.015, 0.009);
    }
    return { biscuit, full, half };
  });
  // The same grasp pivot drives both the intact and partially eaten snack.
  function makeSnack(kind: 'burger' | 'toast' | 'fries') {
    const biscuit = new T.Group(),
      full = new T.Group(),
      half = new T.Group();
    refreshments.add(biscuit);
    biscuit.add(full, half);
    biscuit.visible = false;
    for (const whole of [true, false]) {
      parent = whole ? full : half;
      const r = whole ? 0.118 : 0.082;
      if (kind === 'burger') {
        column('#c66b2d', 0, -0.057, 0, r, 0.045);
        column('#477831', 0, -0.028, 0, r * 1.08, 0.018);
        column('#723e26', 0, -0.006, 0, r * 0.98, 0.036);
        box('#ffbf34', 0, 0.014, 0, r * 1.68, 0.013, r * 1.68, 0.47);
        column('#bf3729', 0, 0.027, 0, r * 0.95, 0.018);
        bush('#e3973c', 0, 0.045, 0, r, 0.057);
        for (let i = 0; i < 7; i++) {
          const a = i * 2.4,
            k = i % 2 ? 0.32 : 0.68;
          part(
            ball,
            '#ffe3a5',
            r * k * Math.cos(a),
            0.045 + 0.055 * Math.sqrt(1 - k * k),
            r * k * Math.sin(a),
            0.009,
            0.004,
            0.004,
            a,
          );
        }
      } else if (kind === 'toast') {
        for (const [i, c] of [
          '#ce813e',
          '#ffe6ac',
          '#559644',
          '#e85038',
          '#ffbd35',
          '#fff0cc',
          '#d99245',
        ].entries()) {
          const y = [-0.049, -0.032, -0.012, 0, 0.013, 0.031, 0.048][i];
          box(c, 0, y, 0, r * 1.86, i === 1 || i === 5 ? 0.026 : 0.013, r * 1.51, 0.24, true);
        }
      } else {
        for (let i = 0; i < (whole ? 5 : 2); i++) {
          const z = (i - 2) * 0.024;
          part(
            tile,
            i % 2 ? '#ffb32e' : '#ffd361',
            0,
            0.002 + (i % 2) * 0.014,
            z,
            0.185 - (i % 3) * 0.021,
            0.025,
            0.024,
            0.31 - i * 0.135,
          );
        }
      }
    }
    return { biscuit, full, half };
  }
  const burger = makeSnack('burger'),
    toast = makeSnack('toast'),
    fries = [makeSnack('fries'), makeSnack('fries'), makeSnack('fries')];
  const snacks = [...biscuits, burger, toast, ...fries];
  parent = root;
  cupSetting.visible = refreshments.visible = false;
  root.add(refreshments, cupSetting);
  const flowerPaint = new T.MeshLambertMaterial({ side: T.DoubleSide, emissive: 0x200914 });
  for (const [obj, groups] of batches)
    for (const [geo, list] of groups) {
      const mesh = new T.InstancedMesh(geo, reflect, list.length);
      list.forEach(({ matrix, color }, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color);
      });
      if (geo === petals) mesh.material = flowerPaint;
      mesh.castShadow = mesh.receiveShadow = geo !== petals && geo !== pollen;
      obj.add(mesh);
    }
  baby.traverse((o) => (o.castShadow = false));
  rail.traverse((o) => (o.castShadow = false));
  // Park independently so that Jack can roll the stroller out of its bay.
  const { pram, sleep, asleep, wheels, roll } = stroller();
  pram.position.set(strollerSpot[0], 0, strollerSpot[1]);
  pram.rotation.y = 0.95;
  pram.scale.setScalar(1.14);
  root.add(pram);
  structures.add(pram);
  const petBeds = { dog: petHome('dog'), cat: petHome('cat') };
  root.add(petBeds.dog, petBeds.cat);
  structures.add(petBeds.dog);
  const occluders = [...structures, ...displays.keys()]
    .map((obj) => {
      const bounds = new T.Box3().setFromObject(obj).expandByScalar(0.08);
      const id = displays.get(obj);
      // Short canopy brackets project over the displays but are not part of the wall.
      if (obj.name === 'facade') bounds.max.z = obj.position.z + 0.9;
      if (obj === parasol) bounds.min.y = 2.48;
      const materials = new Set<T.Material>();
      obj.traverse((o) => {
        if (!(o instanceof T.Mesh) || o.material === lamps || o.material.map === pane) return;
        o.material = o.material.clone();
        materials.add(o.material);
      });
      return { obj, id, bounds, materials, alpha: 1 };
    })
    .filter((o) => !o.bounds.isEmpty());
  // Keep the halos out of the solid arch's obstruction bounds.
  const gateLights = lightArch(gate.parent as T.Group);
  const bikeLights = fitBikeLights(bike.group);
  // Cordless opal lamps and overhead pendants. The light footprints follow
  // the corresponding furniture even when a wall or canopy is cut away.
  const lit: T.Group[] = [];
  const opal = new T.MeshLambertMaterial({ color: 0xfff0d5 });
  const brass = new T.MeshLambertMaterial({ color: 0xc78942 });
  const disks = new T.PlaneGeometry(1, 1);
  const tableGlow = spill.clone();
  tableGlow.opacity = 0.73;
  const diffuser = new T.CylinderGeometry(0.66, 1, 1, 18);
  function fixture(host: T.Group, x: number, y: number, z: number, size: number, hanging = false) {
    const frame = new T.Group(),
      effects = new T.Group();
    host.add(frame);
    frame.position.set(x, y, z);
    frame.scale.setScalar(size);
    frame.add(effects);
    lit.push(effects);
    const body = (shape: T.BufferGeometry, material: T.Material, at: number, r: number, h: number) => {
      const m = new T.Mesh(shape, material);
      m.scale.set(r, h, r);
      m.position.y = at;
      frame.add(m);
    };
    body(post, brass, 0.021, 0.115, 0.042);
    body(post, brass, hanging ? -0.164 : 0.179, 0.023, 0.325);
    body(diffuser, opal, hanging ? -0.402 : 0.351, 0.155, 0.155);
    body(post, brass, hanging ? -0.318 : 0.436, 0.111, 0.02);
    body(ball, brass, hanging ? -0.294 : 0.455, 0.028, 0.025);
    body(ball, opal, hanging ? -0.473 : 0.282, 0.125, 0.046);
    const bulb = new T.Sprite(lens);
    bulb.position.y = hanging ? -0.414 : 0.35;
    bulb.scale.setScalar(hanging ? 1.38 : 1.06);
    effects.add(bulb);
    const pool = new T.Mesh(disks, tableGlow);
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = hanging ? (1.146 - y) / size : 0.008;
    if (hanging) {
      pool.position.z = (-0.48 - z) / size;
      pool.scale.set(1.43, 0.48, 1);
      const frontPool = pool.clone();
      frontPool.position.set(0, (1.096 - y) / size, (2 - z) / size);
      frontPool.scale.set(1.53, 1, 1);
      effects.add(frontPool);
    } else {
      pool.position.x = host === terrace ? 0 : -0.166;
      pool.position.z = host === terrace ? 0.31 : 0.09;
      pool.scale.setScalar(1.08);
      const floor = pool.clone();
      floor.position.set(host === terrace ? 0 : -0.46, (0.047 - y) / size, 0.43);
      floor.scale.setScalar(host === terrace ? 3.62 : 3.96);
      effects.add(floor);
    }
    effects.add(pool);
  }
  fixture(terrace, 10.8, 0.862, 6.62, 1.06);
  fixture(targets.get('bench')!, 1.32, 0.806, 0.347, 0.81);
  for (const x of [8.22, 10, 11.78]) fixture(awning, x, 2.772, 0.94, 1.48, true);
  const cafeWash = new T.Group();
  cafeFrame.add(cafeWash);
  lit.push(cafeWash);
  for (const z of [0.42, 2.98]) {
    const floor = new T.Mesh(disks, tableGlow);
    floor.position.set(0, 0.042, z);
    floor.scale.set(7.3, 3.9, 1);
    floor.rotation.x = -Math.PI / 2;
    cafeWash.add(floor);
  }
  function cafeLighting(dark: boolean) {
    for (const group of lit) group.visible = dark;
    opal.emissive.setHex(dark ? 0xffc166 : 0x000000);
  }
  // The task lamp shares the path-light texture. Keep its halo and pool
  // attached to the desk, outside the solid obstruction and shadow bounds.
  const desk = targets.get('studio')!;
  const deskGlow = lens.clone(),
    deskWash = spill.clone();
  const halo = new T.Sprite(deskGlow);
  halo.position.set(-0.922, 1.679, 0.097);
  halo.scale.set(0.88, 0.73, 1);
  const deskPool = new T.Mesh(new T.PlaneGeometry(0.94, 0.9), deskWash);
  deskPool.rotation.x = -Math.PI / 2;
  deskPool.position.set(-0.934, 0.944, 0.321);
  const signPool = deskPool.clone();
  signPool.scale.set(0.62 * tentSign.scale, 0.48 * tentSign.scale, 1);
  signPool.position.set(tentSign.x, 0.861, tentSign.z + 0.24 * tentSign.scale);
  desk.add(halo, deskPool, signPool);
  const spot = new T.SpotLight(0xffdfb0, 0, 7, 0.64, 0.63, 1.7);
  // One shared pool of reflected light for the occupied plinth. It needs no
  // additional light or shadow pass during the day.
  const baseGlow = new T.Group();
  const washMap = paint(256, 64, (ctx) => {
    const fade = ctx.createLinearGradient(0, 0, 0, 64);
    fade.addColorStop(0, '#fff7bf00');
    fade.addColorStop(0.16, '#fffadc');
    fade.addColorStop(0.36, '#ffde76c2');
    fade.addColorStop(0.68, '#ffbb4b50');
    fade.addColorStop(1, '#ffb63200');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 256, 64);
    ctx.globalCompositeOperation = 'destination-in';
    const edges = ctx.createLinearGradient(0, 0, 256, 0);
    for (const [u, a] of [
      [0, 0],
      [0.13, 1],
      [0.87, 1],
      [1, 0],
    ])
      edges.addColorStop(u, 'rgba(0,0,0,' + a + ')');
    ctx.fillStyle = edges;
    ctx.fillRect(0, 0, 256, 64);
  });
  const wash = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: washMap, transparent: true, depthWrite: false }),
  );
  wash.rotation.x = -Math.PI / 2;
  const strip = new T.Mesh(tile, new T.MeshBasicMaterial({ color: 0xfff1ac }));
  baseGlow.add(wash, strip);
  root.add(baseGlow, spot, spot.target);
  function illuminate(id?: Stop, dark = false) {
    const p = places.find((v) => v.id === id && !['bike', 'bench', 'terrace', 'bar'].includes(id));
    if (id === 'bar' && dark) {
      baseGlow.visible = false;
      spot.position.set(10, 4.6, -0.43);
      spot.target.position.set(10, 0.9, -0.54);
      spot.intensity = 20;
      return;
    }
    spot.intensity = p && dark ? 31 : 0;
    baseGlow.visible = !!p;
    if (!p) return;
    const [x, z] = p.target;
    spot.position.set(x, 4.38, z + 1.68);
    spot.target.position.set(x, 0.86, z);
    const edge = id === 'ai-pc' ? 0.921 : id === 'directory' ? 0.29 : id === 'booth' ? 0.598 : 0.706;
    baseGlow.position.set(x, 0, z);
    baseGlow.rotation.y = targets.get(id).rotation.y;
    wash.material.opacity = dark ? 0.83 : 1;
    wash.position.set(0, 0.052, edge + 0.27);
    wash.scale.set(p.width * 1.14, dark ? 1.19 : 0.934, 1);
    strip.visible = id !== 'directory' && id !== 'studio';
    strip.position.set(0, 0.084, edge);
    strip.scale.set(p.width * 0.87, 0.036, 0.035);
  }
  const scenery = landscape(root);
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    o.matrixAutoUpdate = false;
  });
  for (const o of [
    refreshments,
    cupSetting,
    baby,
    rail,
    mug,
    ...mug.children,
    ...snacks.map((b) => b.biscuit),
    spot,
    spot.target,
    baseGlow,
    strip,
    wash,
    pram,
    ...wheels,
    bike.group,
    bike.frontWheel,
    bike.rearWheel,
    bike.crank,
  ])
    o.matrixAutoUpdate = true;
  return {
    root,
    planter: treeBed,
    ordinary,
    landscape: scenery,
    petBeds,
    locate,
    baby,
    rail,
    mug,
    biscuits,
    burger,
    toast,
    fries,
    snacks,
    refreshments,
    cupSetting,
    servingBoard,
    targets,
    occluders,
    cafeFrame,
    cabinet,
    parasol,
    pram,
    parking,
    wheels,
    roll,
    awning,
    lamps,
    cottageLighting,
    cottageState: () => ({ windows: windows.color.getHex(), porch: porch.visible }),
    cafeLighting,
    deskGlow,
    deskWash,
    gateLights,
    bikeLights,
    sleep,
    asleep,
    nightLights,
    baseGlow,
    spot,
    illuminate,
    bike,
  };
}

// A dedicated 48:91 layout keeps the phone UI upright at its native display ratio.
function trainingScreen() {
  return paint(480, 910, (c) => {
    c.fillStyle = '#fffdfa';
    c.fillRect(0, 0, 480, 910);
    c.textAlign = 'center';
    c.fillStyle = '#302d29';
    c.font = 'bold 34px sans-serif';
    c.fillText('完成第 10 回', 240, 78);
    c.fillStyle = '#887762';
    c.font = '24px sans-serif';
    c.fillText('目前達成 10 回  /  總目標 15 回', 240, 128);
    c.fillStyle = '#fa9058';
    c.fillRect(48, 163, 256, 6);
    c.fillStyle = '#e6dfd6';
    c.fillRect(304, 163, 128, 6);
    c.font = 'bold 26px sans-serif';
    c.fillStyle = '#f58a47';
    c.fillText('五維圖', 240, 235);
    const values = [0.73, 0.82, 0.64, 0.32, 0.59];
    function point(i: number, r: number) {
      const a = (i * 2 * Math.PI) / 5;
      return [240 + Math.sin(a) * r, 505 - Math.cos(a) * r] as const;
    }
    for (let j = 1; j <= 6; j++) {
      c.beginPath();
      for (let i = 0; i < 5; i++) c.lineTo(...point(i, j === 6 ? values[i] * 178 : j * 35.6));
      c.closePath();
      c.lineWidth = j === 6 ? 4 : 2;
      c.strokeStyle = j === 6 ? '#ef8b42' : '#d6ccbf';
      c.stroke();
      if (j === 6) {
        c.fillStyle = '#fcaa552e';
        c.fill();
      }
    }
    for (let i = 0; i < 5; i++) {
      c.fillStyle = '#ee8e4e';
      c.beginPath();
      c.arc(...point(i, values[i] * 178), 7, 0, 2 * Math.PI);
      c.fill();
      c.font = 'bold 20px sans-serif';
      c.fillStyle = '#675949';
      c.fillText(['穩定度', '正確性', '肌耐力', '下擺速度', '舉起速度'][i], ...point(i, 208));
    }
    c.fillStyle = '#fa9252';
    c.beginPath();
    c.roundRect(75, 762, 330, 86, 43);
    c.fill();
    c.fillStyle = 'white';
    c.font = 'bold 30px sans-serif';
    c.fillText('繼續訓練', 240, 815);
  });
}
