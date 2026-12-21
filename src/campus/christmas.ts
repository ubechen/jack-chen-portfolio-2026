import * as T from 'three';
import { batchSolids } from './geometry';
import { tree, places } from './navigation';
import { paint, type world } from './world';
import { type Holiday } from './season';

const tau = Math.PI * 2;
const gold = '#ffbf41',
  ribbon = '#d72843',
  snow = '#fff3d4';
const colours = [ribbon, gold, '#37bbbf', snow, '#fc6646', '#ff97ad'];

// Flared branches with a darker, scalloped underside. Each skirt tucks inside the next.
function bough(radius: number, height: number, phase: number) {
  const v: number[] = [],
    indices: number[] = [],
    count = 36;
  for (const [r, h] of [
    [0.025, 0.14],
    [0.99, 0],
    [1, 0.065],
    [0.64, 0.38],
    [0.34, 0.73],
    [0.06, 1],
  ]) {
    for (let i = 0; i < count; i++) {
      const a = (tau * i) / count;
      const dr = r * radius * (1 + 0.037 * Math.cos(a * 9) + 0.018 * Math.sin(5 * a + phase));
      v.push(dr * Math.sin(a), height * h - 0.056 * r * Math.cos(9 * a + phase), dr * Math.cos(a));
      const k = v.length / 3 - 1;
      if (k >= count) {
        const n = i === count - 1 ? k - count + 1 : k + 1;
        indices.push(k - count, n - count, k, k, n - count, n);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(v, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// The festive trim shares one cutout texture across all stalls. No dynamic lights or shadows.
function garland() {
  return paint(768, 96, (c) => {
    const y = (x: number) => 19 + 25 * Math.abs(Math.sin((x * Math.PI) / 384));
    c.lineCap = 'round';
    for (let i = 0; i <= 768; i += 4) {
      const h = y(i);
      for (const d of [-1, 1]) {
        c.strokeStyle = ['#125041', '#167554', '#28865c', '#46996a'][(i / 4 + (d + 1)) % 4];
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(i, h);
        c.lineTo(i + 12, h + d * (8 + 4 * Math.sin(i)));
        c.stroke();
      }
    }
    function ball(x: number, h: number, r: number, col: string) {
      c.beginPath();
      c.arc(x, h, r, 0, tau);
      c.fillStyle = col;
      c.fill();
    }
    for (let i = 24; i < 768; i += 24) {
      const h = y(i);
      if (i % 96 === 48) {
        c.fillStyle = gold;
        c.fillRect(i - 1, h, 2, 20);
        ball(i, h + 21, 10, i % 192 === 48 ? ribbon : gold);
        ball(i - 3, h + 18, 2.7, snow);
      } else ball(i, h + 4 * Math.cos(i), 4.6, '#fff0a5');
    }
    for (const x of [22, 384, 746]) {
      const h = y(x);
      c.fillStyle = ribbon;
      for (const side of [-1, 1]) {
        c.beginPath();
        c.moveTo(x, h);
        c.lineTo(x + side * 21, h - 13);
        c.lineTo(x + side * 20, h + 14);
        c.fill();
        c.beginPath();
        c.moveTo(x, h);
        c.lineTo(x + side * 17, h + 31);
        c.lineTo(x + side * 6, h + 26);
        c.fill();
      }
      ball(x, h, 7, gold);
    }
  });
}

export function christmas(campus: ReturnType<typeof world>) {
  const fir = new T.Group(),
    solids = new T.Group();
  fir.name = 'Wishing tree';
  fir.position.set(tree[0], 0, tree[1]);
  campus.planter.add(fir);
  fir.add(solids);
  const trim: T.Object3D[] = [fir];
  const planter = campus.occluders.find((o) => o.obj === campus.planter);
  const regularHeight = planter.bounds.max.y;
  const materials = new Map<string, T.MeshStandardMaterial>();
  function part(geo: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color }));
    const mesh = new T.Mesh(geo, materials.get(color));
    mesh.position.set(x, y, z);
    solids.add(mesh);
    return mesh;
  }
  function box(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    return part(new T.BoxGeometry(w, h, d), color, x, y, z);
  }
  part(new T.CylinderGeometry(0.14, 0.19, 1.14, 10), '#8c4e33', 0, 1.02, 0);
  const bulbs: number[] = [];
  const rings = [
    [1.38, 1.32, 1.56, '#105542'],
    [1.14, 2.06, 1.45, '#137054'],
    [0.89, 2.76, 1.25, '#10805a'],
    [0.64, 3.35, 1.14, '#19915e'],
  ] as const;
  rings.forEach(([r, y, h, tint], i) => {
    part(bough(r, h, i), tint, 0, y, 0);
    const cord: T.Vector3[] = [],
      n = 24 - i * 4;
    for (let k = 0; k < n * 2; k++) {
      const a = (tau * k) / (n * 2) + 0.45 * i;
      const lift = 0.2 + 0.075 * Math.cos(a * (6 - i));
      const x = Math.sin(a) * r * (1.085 - lift),
        z = Math.cos(a) * r * (1.085 - lift);
      cord.push(new T.Vector3(x, y + lift * h, z));
      if (k % 4 === 0) {
        const radius = 0.112 - i * 0.009;
        part(
          new T.SphereGeometry(radius, 9, 6),
          colours[(k / 4 + 2 * i) % colours.length],
          x,
          y + lift * h - radius,
          z,
        );
        box(gold, x, y + lift * h, z, 0.055, 0.056, 0.055);
      } else {
        bulbs.push(x, y + lift * h, z);
      }
    }
    part(new T.TubeGeometry(new T.CatmullRomCurve3(cord, true), n * 2, 0.015, 4, true), gold, 0, 0, 0);
  });
  for (const [i, x] of [-0.99, -0.58, 0.62, 1.03].entries()) {
    const size = [0.44, 0.34, 0.49, 0.36][i],
      z = i === 0 || i === 3 ? 0.86 : 1.17;
    const wrap = [ribbon, '#ffb824', '#26acaa', '#d4375a'][i],
      band = i === 1 ? ribbon : snow;
    const y = 0.976 + size * 0.46;
    box(wrap, x, y, z, size, size * 0.92, size);
    box(band, x, y, z, 0.067, size * 0.94, size + 0.01);
    box(band, x, y, z, size + 0.01, size * 0.94, 0.064);
    for (const d of [-1, 1])
      part(new T.TorusGeometry(0.061, 0.017, 4, 9), band, x + 0.055 * d, y + size * 0.46 + 0.042, z).scale.y =
        0.66;
  }
  batchSolids(solids);
  solids.traverse((o) => {
    o.castShadow = false;
    o.receiveShadow = false;
  });
  const star = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10,
      r = i % 2 ? 0.155 : 0.345;
    const x = Math.sin(a) * r,
      y = Math.cos(a) * r;
    if (i) star.lineTo(x, y);
    else star.moveTo(x, y);
  }
  star.closePath();
  const topper = new T.Mesh(
    new T.ExtrudeGeometry(star, { depth: 0.07, bevelThickness: 0.025, bevelSize: 0.024, bevelSegments: 1 }),
    new T.MeshStandardMaterial({ color: gold, emissive: '#ffad26', emissiveIntensity: 0.95 }),
  );
  topper.position.set(0, 4.58, -0.035);
  fir.add(topper);
  const lightMap = paint(64, 64, (c) => {
    const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, '#fff');
    grad.addColorStop(0.23, '#fff8ca');
    grad.addColorStop(0.31, '#ffd852b0');
    grad.addColorStop(1, '#ff910000');
    c.fillStyle = grad;
    c.fillRect(0, 0, 64, 64);
  });
  // Interleave adjacent bulbs, so a whole ring never blinks off at once.
  const strings = Array.from({ length: 4 }, (_, offset) => {
    const vertices = bulbs.filter((_, i) => Math.floor(i / 3) % 4 === offset);
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
    const material = new T.PointsMaterial({
      map: lightMap,
      size: 0.54,
      transparent: true,
      depthWrite: false,
    });
    fir.add(new T.Points(geometry, material));
    return material;
  });
  const halo = new T.Sprite(
    new T.SpriteMaterial({ map: lightMap, opacity: 0.54, blending: T.AdditiveBlending, depthWrite: false }),
  );
  halo.position.set(0, 4.58, 0);
  halo.scale.setScalar(1.45);
  fir.add(halo);
  function panel(map: T.CanvasTexture, w: number, h: number) {
    return new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.15, side: T.DoubleSide }),
    );
  }
  const label = panel(
    paint(896, 426, (c) => {
      c.textAlign = 'center';
      c.lineJoin = 'round';
      c.lineWidth = 13;
      c.strokeStyle = '#6d1730';
      for (const [text, baseline, size] of [
        ['Merry', 169, 180],
        ['Christmas', 353, 162],
      ] as const) {
        c.font = 'italic bold ' + size + 'px Georgia, serif';
        c.strokeText(text, 448, baseline, 850);
        c.fillStyle = text === 'Merry' ? '#fffbe3' : '#ffdc83';
        c.fillText(text, 448, baseline, 850);
      }
    }),
    1.94,
    0.92,
  );
  label.position.set(0, 3.73, 0.78);
  fir.add(label);
  function update(time: number, reducedMotion: boolean) {
    if (!fir.visible || !campus.planter.visible) return;
    strings.forEach((material, i) => {
      const glow = reducedMotion ? 0.85 : 0.5 + 0.5 * Math.sin(time * (2.35 + i * 0.29) + i * 2.1);
      material.opacity = 0.28 + 0.72 * glow;
      material.size = 0.37 + 0.32 * glow;
    });
    halo.material.opacity = reducedMotion ? 0.54 : 0.56 + 0.16 * Math.sin(time * 2.2);
  }
  const wishMap = paint(480, 340, () => {});
  const tag = panel(wishMap, 1.11, 0.786);
  tag.position.set(0, 2.68, 1.08);
  tag.rotation.z = -0.11;
  fir.add(tag);
  const lace = new T.Mesh(
    new T.CylinderGeometry(0.009, 0.009, 0.375, 5),
    new T.MeshBasicMaterial({ color: gold }),
  );
  lace.position.set(0.04, 3.16, 0.91);
  lace.rotation.x = -1.15;
  fir.add(lace);
  function write(wish: string) {
    const c = wishMap.image.getContext('2d') as CanvasRenderingContext2D;
    c.clearRect(0, 0, 480, 340);
    c.fillStyle = '#fff8df';
    c.strokeStyle = '#e7ab46';
    c.lineWidth = 10;
    c.beginPath();
    c.roundRect(5, 6, 470, 327, 25);
    c.fill();
    c.stroke();
    c.fillStyle = '#b52542';
    c.textAlign = 'center';
    c.font = 'bold 32px Georgia,serif';
    c.fillText('✦   WISH   ✦', 240, 61);
    const letters = Array.from(wish.replace(/\s+/g, ' ')),
      rows = Math.ceil(letters.length / 12);
    c.font = 'bold ' + (letters.length <= 7 ? 53 : 34) + 'px sans-serif';
    c.fillStyle = '#17493d';
    for (let i = 0; i < rows; i++)
      c.fillText(letters.slice(i * 12, i * 12 + 12).join(''), 240, 214 + (i - (rows - 1) / 2) * 60, 425);
    c.fillStyle = '#c63741';
    c.font = '29px sans-serif';
    c.fillText('♥', 240, 304);
    wishMap.needsUpdate = true;
  }
  // The latest public wishes in the scene; full text stays legible in the panel.
  const cards = Array.from({ length: 6 }, (_, i) => {
    const map = paint(320, 220, () => {});
    const mesh = panel(map, 0.56, 0.385);
    const angle = (i % 2 ? 1 : -1) * [0.32, 0.95, 1.65][Math.floor(i / 2)];
    mesh.position.set(1.28 * Math.sin(angle), 1.98 - (i % 3) * 0.065, 1.28 * Math.cos(angle));
    mesh.rotation.set(0, angle, (i % 2 ? 1 : -1) * 0.14, 'YXZ');
    mesh.visible = false;
    fir.add(mesh);
    return { map, mesh };
  });
  function share(messages: string[]) {
    cards.forEach(({ map, mesh }, i) => {
      const message = messages[i];
      mesh.visible = !!message;
      if (!message || mesh.userData.message === message) return;
      mesh.userData.message = message;
      const c = map.image.getContext('2d') as CanvasRenderingContext2D;
      c.clearRect(0, 0, 320, 220);
      c.lineWidth = 8;
      c.strokeStyle = '#e4a444';
      c.fillStyle = ['#ffedde', '#d2f3de', '#fff6d6'][i % 3];
      c.beginPath();
      c.roundRect(5, 5, 310, 210, 18);
      c.fill();
      c.stroke();
      c.fillStyle = '#b52542';
      c.textAlign = 'center';
      c.font = 'bold 35px Georgia,serif';
      c.fillText('✦  ♥  ✦', 160, 54);
      c.font = 'bold 25px sans-serif';
      c.fillStyle = '#17493d';
      const letters = Array.from(message);
      const rows = Math.ceil(letters.length / 12);
      for (let r = 0; r < rows; r++)
        c.fillText(letters.slice(r * 12, r * 12 + 12).join(''), 160, 143 + (r - (rows - 1) / 2) * 37, 287);
      map.needsUpdate = true;
    });
  }
  const boughMap = garland();
  function swag(parent: T.Group, w: number, y: number, z: number, large = false) {
    const count = large ? Math.round(w / 3.25) : 1;
    for (let i = 0; i < count; i++) {
      const span = w / count;
      const strip = panel(boughMap, span, large ? 0.48 : Math.min(0.221, w * 0.09));
      strip.position.set((i - (count - 1) / 2) * span, y, z);
      if (z < 0) strip.rotation.y = Math.PI;
      parent.add(strip);
      trim.push(strip);
    }
  }
  for (const { obj } of campus.occluders) {
    if (obj.name !== 'facade') continue;
    const tall = obj.position.z < -5;
    const width = tall ? (obj.position.x < 0 ? 10.5 : 12.4) : obj.position.x < 0 ? 7.6 : 6.4;
    swag(obj, width, (tall ? 5.4 : 4) - 0.046, 0.806, true);
  }
  const special: Partial<Record<(typeof places)[number]['id'], number[]>> = {
    studio: [0.74, 0.8],
    media: [2.39, 0.223],
    booth: [2.47, 0.68],
    directory: [2.68, 0.155],
    bar: [1.02, -0.35],
  };
  for (const { id, width } of places) {
    if (['bike', 'bench', 'terrace', 'jack', 'collection'].includes(id)) continue;
    const h = id === 'amr-robot' ? 0.4 : id === 'cafe' || id === 'card' ? 1.08 : 0.79;
    const [y, z] = special[id] ?? [h - 0.063, id === 'ai-pc' ? 1.023 : 0.808];
    swag(campus.targets.get(id), width * 0.97, y, z);
  }
  let last: Holiday;
  function apply(value: Holiday) {
    if (value.wish && last?.wish !== value.wish) write(value.wish);
    tag.visible = lace.visible = !!value.wish;
    campus.ordinary.visible = !value.enabled;
    planter.bounds.max.y = value.enabled ? 5.05 : regularHeight;
    trim.forEach((o) => (o.visible = value.enabled));
    last = value;
  }
  return { apply, fir, tag, update, share, brightness: () => strings.map((m) => m.opacity) };
}
