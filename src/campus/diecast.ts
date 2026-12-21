import * as T from 'three';

// Left-facing silhouettes traced by eye from the owner's reference views.
// x runs from nose (0) to tail (1000), y is height above the shelf. The optional
// third coordinate is local half-breadth as a percentage of the full shoulder.
type Section = [number, number, number?];
type Car = {
  name: string;
  paint: string;
  roof?: string;
  size: number;
  half: number;
  axles: [number, number];
  radius: number;
  rim: number;
  waist: Section[];
  canopy: Section[];
  pillar: number;
};
const ivory = '#fff6dc',
  ink = '#19202d',
  metal = '#d2d9df',
  lens = '#fff7c4',
  red = '#ee2431';
const models: Car[] = [
  {
    name: 'T1',
    paint: '#17afa6',
    roof: ivory,
    size: 0.475,
    half: 200,
    axles: [234, 815],
    radius: 87,
    rim: 0,
    waist: [
      [0, 144, 76],
      [23, 249, 90],
      [63, 282],
      [935, 282],
      [977, 263, 97],
      [1000, 201, 84],
    ],
    canopy: [
      [43, 0],
      [91, 413, 85],
      [132, 448, 84],
      [200, 458, 82],
      [870, 458, 83],
      [924, 443, 84],
      [956, 410, 85],
      [975, 0],
    ],
    pillar: 310,
  },
  {
    name: 'Mini',
    paint: '#cd2935',
    roof: ivory,
    size: 0.522,
    half: 211,
    axles: [167, 812],
    radius: 94,
    rim: 1,
    waist: [
      [0, 166, 79],
      [26, 231, 93],
      [170, 245],
      [275, 258],
      [894, 252],
      [970, 236, 96],
      [1000, 167, 80],
    ],
    canopy: [
      [270, 0],
      [357, 409, 81],
      [409, 428, 81],
      [814, 427, 80],
      [867, 412, 80],
      [945, 0],
    ],
    pillar: 618,
  },
  {
    name: 'R34',
    paint: '#1862d2',
    size: 0.609,
    half: 193,
    axles: [213, 794],
    radius: 76,
    rim: 2,
    waist: [
      [0, 114, 81],
      [35, 152, 92],
      [152, 174],
      [314, 187],
      [645, 193],
      [849, 202],
      [960, 202, 98],
      [1000, 178, 87],
    ],
    canopy: [
      [307, 0],
      [466, 282, 75],
      [505, 291, 74],
      [666, 291, 74],
      [711, 282, 78],
      [867, 0],
    ],
    pillar: 624,
  },
  {
    name: 'Supra',
    paint: '#ff761c',
    size: 0.592,
    half: 201,
    axles: [209, 774],
    radius: 77,
    rim: 3,
    waist: [
      [0, 90, 62],
      [35, 124, 87],
      [95, 151, 98],
      [209, 176],
      [338, 176],
      [561, 170],
      [700, 188],
      [810, 193],
      [932, 181, 95],
      [1000, 151, 77],
    ],
    canopy: [
      [323, 0],
      [465, 258, 76],
      [524, 276, 73],
      [626, 277, 72],
      [676, 269, 72],
      [773, 226, 82],
      [879, 0],
    ],
    pillar: 639,
  },
  {
    name: 'F40',
    paint: '#ee1e20',
    size: 0.61,
    half: 215,
    axles: [224, 782],
    radius: 76,
    rim: 3,
    waist: [
      [0, 69, 76],
      [61, 108, 93],
      [183, 164],
      [237, 172],
      [314, 164],
      [522, 164],
      [743, 186],
      [931, 185],
      [1000, 178, 94],
    ],
    canopy: [
      [303, 0],
      [455, 238, 72],
      [500, 247, 71],
      [626, 246, 71],
      [673, 238, 72],
      [902, 0],
    ],
    pillar: 607,
  },
  {
    name: 'Z8',
    paint: '#c5d1dd',
    size: 0.594,
    half: 204,
    axles: [199, 760],
    radius: 77,
    rim: 4,
    waist: [
      [0, 107, 66],
      [40, 139, 87],
      [122, 168, 98],
      [220, 179],
      [415, 183],
      [620, 176],
      [775, 180],
      [922, 171, 96],
      [978, 158, 87],
      [1000, 134, 70],
    ],
    canopy: [
      [387, 0],
      [474, 282, 77],
    ],
    pillar: 0,
  },
  {
    name: 'AE86',
    paint: '#fafafa',
    size: 0.584,
    half: 194,
    axles: [211, 787],
    radius: 76,
    rim: 5,
    waist: [
      [0, 122, 87],
      [47, 149, 94],
      [280, 183],
      [613, 194],
      [828, 194],
      [966, 187, 99],
      [1000, 162, 91],
    ],
    canopy: [
      [282, 0],
      [419, 295, 75],
      [461, 312, 74],
      [639, 310, 74],
      [682, 291, 77],
      [929, 0],
    ],
    pillar: 592,
  },
  {
    name: 'F1 GTR',
    paint: '#ffad0b',
    size: 0.596,
    half: 213,
    axles: [199, 813],
    radius: 80,
    rim: 2,
    waist: [
      [0, 73, 75],
      [64, 132, 92],
      [149, 179],
      [214, 180],
      [300, 168],
      [518, 152],
      [682, 172],
      [812, 183],
      [981, 181, 98],
      [1000, 165, 93],
    ],
    canopy: [
      [284, 0],
      [470, 253, 67],
      [523, 265, 66],
      [615, 262, 67],
      [684, 242, 72],
      [850, 0],
    ],
    pillar: 593,
  },
  {
    name: '993',
    paint: '#2572aa',
    size: 0.574,
    half: 206,
    axles: [225, 762],
    radius: 79,
    rim: 4,
    waist: [
      [0, 92, 66],
      [52, 139, 85],
      [104, 166, 97],
      [196, 183],
      [308, 178],
      [526, 174],
      [699, 180],
      [780, 187],
      [902, 171, 97],
      [970, 148, 87],
      [1000, 109, 69],
    ],
    canopy: [
      [287, 0],
      [403, 268, 77],
      [451, 291, 74],
      [509, 300, 73],
      [578, 297, 74],
      [636, 285, 75],
      [731, 243, 78],
      [868, 0],
    ],
    pillar: 574,
  },
  {
    name: 'Beetle',
    paint: '#ffca22',
    size: 0.547,
    half: 210,
    axles: [193, 787],
    radius: 87,
    rim: 0,
    waist: [
      [0, 111, 66],
      [40, 150, 84],
      [114, 187, 99],
      [196, 200],
      [288, 191],
      [509, 191],
      [720, 192],
      [783, 203],
      [875, 192, 98],
      [969, 153, 86],
      [1000, 106, 69],
    ],
    canopy: [
      [258, 0],
      [365, 279, 82],
      [430, 316, 76],
      [495, 334, 74],
      [560, 341, 73],
      [632, 335, 74],
      [708, 308, 78],
      [789, 262, 84],
      [870, 0],
    ],
    pillar: 609,
  },
  {
    name: 'Vanquish',
    paint: '#14685c',
    size: 0.606,
    half: 203,
    axles: [200, 788],
    radius: 76,
    rim: 4,
    waist: [
      [0, 109, 61],
      [35, 135, 83],
      [112, 161, 95],
      [230, 180],
      [378, 180],
      [620, 168],
      [761, 185],
      [868, 190],
      [962, 184, 97],
      [1000, 156, 76],
    ],
    canopy: [
      [363, 0],
      [507, 247, 76],
      [567, 264, 70],
      [636, 267, 70],
      [710, 253, 73],
      [886, 0],
    ],
    pillar: 670,
  },
  {
    name: 'NSX-R',
    paint: '#fffdf3',
    roof: ink,
    size: 0.599,
    half: 204,
    axles: [208, 775],
    radius: 77,
    rim: 3,
    waist: [
      [0, 96, 79],
      [46, 129, 95],
      [154, 163],
      [211, 174],
      [351, 165],
      [586, 166],
      [762, 181],
      [960, 170],
      [1000, 154, 88],
    ],
    canopy: [
      [267, 0],
      [457, 246, 73],
      [499, 257, 71],
      [606, 260, 71],
      [666, 243, 76],
      [729, 206, 84],
      [858, 0],
    ],
    pillar: 600,
  },
];

function sectionAt(sections: Section[], x: number, dimension: 1 | 2 = 1) {
  const i = sections.findIndex(([u]) => u >= x);
  if (i <= 0) return sections[i === 0 ? 0 : sections.length - 1][dimension] ?? 100;
  const a = sections[i - 1],
    b = sections[i];
  return T.MathUtils.lerp(a[dimension] ?? 100, b[dimension] ?? 100, (x - a[0]) / (b[0] - a[0]));
}
const roofline = (c: Car) => c.canopy.map(([x, y, z]) => [x, y || sectionAt(c.waist, x), z] as Section);

// Bake the tiny trim, window dividers and wheels into one atlas. No reference
// photos or third-party car assets are fetched by the site.
const aw = 1024,
  ah = 1024,
  px = 0.32;
function panel(i: number, miniature = false) {
  if (miniature) return [(i % 6) * 170 + 5, Math.floor(i / 6) * 84 + 935];
  return [(i % 3) * 340 + 10, Math.floor(i / 3) * 176 + 164];
}
function finishAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = aw;
  canvas.height = ah;
  const c = canvas.getContext('2d')!;
  c.fillStyle = 'white';
  c.fillRect(0, 0, aw, ah);
  const fill = (color: string, x: number, y: number, w: number, h: number, r = 0) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  function line(color: string, width: number, ...points: number[]) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function poly(color: string, ...points: number[]) {
    line(color, 1, ...points);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }
  const circle = (x: number, y: number, r: number, color: string) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };
  for (const miniature of [false, true])
    models.forEach((m, i) => {
      const [ox, oy] = panel(i, miniature),
        { name, radius: r, axles, pillar } = m;
      const paint = miniature ? '#fff' : m.paint;
      const bus = name === 'T1',
        mini = name === 'Mini',
        cab = roofline(m);
      c.save();
      c.translate(ox, oy);
      c.scale(miniature ? px / 2 : px, miniature ? -px / 2 : -px);
      c.beginPath();
      c.rect(-20, -18, 1040, 510);
      c.clip();
      fill(paint, -20, -18, 1040, 510);
      const shine = c.createLinearGradient(0, 25, 0, bus ? 283 : 184);
      shine.addColorStop(0, '#081a3266');
      shine.addColorStop(0.42, '#0d284717');
      shine.addColorStop(0.7, '#ffffff0a');
      shine.addColorStop(0.88, '#ffffff4d');
      shine.addColorStop(1, '#ffffff00');
      c.fillStyle = shine;
      c.fillRect(-10, 20, 1020, bus ? 262 : 166);
      fill('#182233ac', -10, 24, 1020, 14);
      const windowBase = bus ? 282 : mini ? 255 : sectionAt(m.waist, pillar || 535);
      if (bus) fill(ivory, -20, 278, 1040, 220);
      if (mini) fill(ivory, -10, 408, 1020, 54);
      if (name === 'AE86') {
        fill('#20242b', -10, 25, 1020, 74);
        fill('#191d24', -10, 104, 1020, 10);
        fill('#333b40', -10, 26, 1020, 10);
      }
      if (name === 'F40' || name === '993' || mini || bus)
        fill(bus || mini ? metal : ink, -10, bus ? 270 : mini ? 119 : 99, 1020, 7);
      if (bus) {
        for (const x of [300, 506, 705]) line('#19243087', 4, x, 52, x, 415);
        for (let j = 0; j < 6; j++) fill('#132732a8', 816, 191 + j * 10, 96, 5);
      } else {
        const top = pillar || 662,
          bottom = top - (name === 'F40' ? 60 : 24);
        line(
          '#141d386e',
          4,
          cab[0][0] + 18,
          windowBase,
          axles[0] + 123,
          94,
          axles[0] + 139,
          49,
          bottom,
          49,
          top + 8,
          113,
          top,
          windowBase,
        );
        line('#ffffff55', 3, axles[0] + 140, 54, bottom - 4, 54);
        fill(ink, top - 60, windowBase - 31, 43, 10, 4);
        fill(metal, top - 58, windowBase - 28, 34, 4);
        fill('#ffbd53', axles[0] + 106, 125, 20, 8, 4);
      }
      if (name === 'F40' || name === 'F1 GTR' || name === 'NSX-R') {
        const high = name === 'F40' ? 148 : 137;
        poly('#161d28', 508, 83, 688, high, 652, 92, 648, 67, 550, 63);
        line('#fff7d659', 4, 512, 87, 688, high + 3);
        if (name === 'F40') for (let j = 0; j < 4; j++) line(ink, 7, 901 + j * 18, 116, 894 + j * 18, 163);
      }
      if (name === 'Supra') poly(ink, 580, 51, 674, 106, 661, 52);
      if (name === 'R34') poly(ink, 627, 44, 684, 93, 672, 44);
      if (name === 'Z8' || name === 'Vanquish') {
        poly(ink, 319, 142, 470, 148, 343, 115);
        for (let j = 0; j < 4; j++) line(metal, 4, 335 + j * 10, 140, 344 + j * 10, 119);
      }
      if (pillar) {
        const glass = c.createLinearGradient(0, windowBase, 0, Math.max(...cab.map((a) => a[1])));
        glass.addColorStop(0, '#182632');
        glass.addColorStop(0.5, '#345063');
        glass.addColorStop(1, '#658595');
        c.save();
        c.beginPath();
        if (bus) {
          for (const [x, w] of [
            [74, 205],
            [310, 177],
            [507, 178],
            [710, 140],
          ])
            c.roundRect(x, 295, w, 108, 11);
        } else {
          const cut =
            name === 'NSX-R'
              ? 134
              : name === 'AE86'
                ? 62
                : name === 'F40'
                  ? 81
                  : name === 'R34'
                    ? 65
                    : mini
                      ? 33
                      : 45;
          c.moveTo(cab[0][0] + 40, cab[0][1] + 6);
          for (const [x, y] of cab.slice(1, -1)) c.lineTo(x, y - (mini ? 24 : 11));
          const rear = cab.at(-1)[0] - cut;
          c.lineTo(rear, sectionAt(m.waist, rear) + 8);
          if (name === 'Supra' || name === '993' || name === 'Beetle') c.lineTo(pillar + 20, windowBase + 4);
          c.closePath();
        }
        c.fillStyle = glass;
        c.fill();
        c.lineWidth = 7;
        c.strokeStyle = ink;
        c.stroke();
        c.clip();
        for (const x of [85, 415, 453, 772])
          poly('#c7f2ff29', x, 160, x + 57, 160, x + 195, 461, x + 145, 461);
        if (!bus)
          line(
            name === 'F40' || name === '993' ? paint : ink,
            mini ? 18 : 14,
            pillar,
            windowBase - 8,
            pillar - (mini ? 0 : 22),
            430,
          );
        c.restore();
        if (name === 'NSX-R') poly(ink, 631, 198, 722, 197, 673, 246, 618, 264);
      }
      for (const x of axles) {
        const flare = name === 'Beetle' || mini ? 19 : 7;
        const well = r + 7;
        c.beginPath();
        c.arc(x, r, well + flare * 0.5, 0, Math.PI);
        c.lineWidth = flare;
        c.strokeStyle = mini ? ink : '#0d1b2f65';
        c.stroke();
        c.beginPath();
        c.arc(x, r, well + flare, 0, Math.PI);
        c.lineWidth = 4;
        c.strokeStyle = '#fff9e58a';
        c.stroke();
        circle(x, r, well, '#09121d');
      }
      if (!bus && !mini) {
        const h = sectionAt(m.waist, 40);
        poly(lens, -4, h - 14, 95, h + 3, 49, h - 17, -4, h - 32);
        const t = sectionAt(m.waist, 946);
        poly('#9d0f26', 925, t - 9, 1005, t - 23, 1005, t - 53, 952, t - 36);
        line('#ff4132', 9, 950, t - 18, 1005, t - 29);
      } else {
        fill(red, 970, 98, 38, 61, 9);
        fill(lens, -10, 123, 32, 58, 10);
      }
      c.restore();
    });
  // Six distinct wheels, drawn once in the same atlas as the bodywork.
  for (let j = 0; j < 6; j++) {
    c.save();
    c.translate(76 + j * 147, 782);
    const rim = j === 0 ? 42 : 49;
    circle(0, 0, 68, '#121824');
    circle(0, 0, 64, '#272d36');
    circle(0, 0, 60, '#181a21');
    circle(0, 0, rim, metal);
    circle(0, 0, rim - 3, '#0f1521');
    circle(0, 0, rim - 9, '#546072');
    fill('#eb4023', 23, -17, 13, 31, 4);
    const n = [10, 8, 6, 5, 10, 8][j];
    for (let k = 0; k < n; k++) {
      c.rotate((Math.PI * 2) / n);
      if (j === 0) {
        circle(0, 0, 30, ivory);
        circle(33, 0, 4, ink);
      } else {
        const w = j === 4 ? 4 : j === 3 ? 10 : 7;
        poly(j === 5 ? '#e8a03d' : j === 2 ? '#8998ae' : '#e5e8ed', 0, -w, rim - 2, -w - 3, rim - 2, w, 0, w);
      }
    }
    circle(0, 0, j ? 12 : 24, metal);
    circle(0, 0, 7, j === 3 ? '#fbbc25' : ink);
    c.restore();
  }
  const atlas = new T.CanvasTexture(canvas);
  atlas.colorSpace = T.SRGBColorSpace;
  atlas.anisotropy = 2;
  return atlas;
}

// Build the shells, glazing, rubber and hardware directly in cabinet space.
// Shared buffers keep all twelve display cars and 36 small editions in one draw.
type V = [number, number, number];
type UV = [number, number];
const white = '#ffffff',
  glass = '#2a4157',
  tire = '#141925';
const flat: UV = [0.956, 0.235];
const palette = ['#ef8433', '#1c6870', '#e9f1f3', '#e2b63c', '#c03736', '#68acb0', '#733550', '#4170bb'];
export function carCollection(miniaturesOnly = false) {
  const positions: number[] = [],
    colors: number[] = [],
    uv: number[] = [],
    indices: number[] = [];
  const pigment = new T.Color();
  function model(index: number, x0: number, y0: number, z0: number, yaw: number, small = false, variant = 0) {
    const spec = models[index];
    const { waist, half, radius, axles, name, rim } = spec;
    const cab = roofline(spec);
    const scale = (small ? Math.min(0.192, spec.size * 0.34) : spec.size) / 1000;
    const color = small ? palette[variant % palette.length] : spec.paint;
    const roof = spec.roof ?? color;
    const [ox, oy] = panel(index, small),
      unit = small ? px / 2 : px;
    const cos = Math.cos(yaw) * scale,
      sin = Math.sin(yaw) * scale;
    const sideUV = ([x, y]: V): UV => [(ox + x * unit) / aw, 1 - (oy - y * unit) / ah];
    function vertex([x, y, z]: V, [u, v]: UV) {
      positions.push(x0 + (x - 500) * cos + z * sin, y0 + y * scale, z0 + z * cos - (x - 500) * sin);
      colors.push(pigment.r, pigment.g, pigment.b);
      uv.push(u, v);
    }
    function quad(tone: string, a: V, b: V, c: V, d: V, printed = false) {
      pigment.set(printed ? (small ? color : white) : tone);
      const n = positions.length / 3;
      for (const v of [a, b, c, d]) vertex(v, printed ? sideUV(v) : flat);
      indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    function block(tone: string, x: number, y: number, z: number, l: number, h: number, w: number) {
      const a = x - l / 2,
        b = x + l / 2,
        u = y - h / 2,
        v = y + h / 2,
        lz = z - w / 2,
        rz = z + w / 2;
      for (const t of [a, b]) quad(tone, [t, u, lz], [t, u, rz], [t, v, rz], [t, v, lz]);
      for (const t of [lz, rz]) quad(tone, [a, u, t], [b, u, t], [b, v, t], [a, v, t]);
      for (const t of [u, v]) quad(tone, [a, t, lz], [a, t, rz], [b, t, rz], [b, t, lz]);
    }
    // Cross-sections of the metal body with a rolled shoulder and a narrowing sill.
    function body([x, y, w = 100]: Section, sign: number): V[] {
      const z = (sign * half * w) / 100;
      return [
        [x, 30, z * 0.93],
        [x, y - 10, z],
        [x, y, z * 0.9],
      ];
    }
    const sides = [-1, 1];
    for (let i = 1; i < waist.length; i++) {
      const a = waist[i - 1],
        b = waist[i];
      for (const s of sides) {
        const u = body(a, s),
          v = body(b, s);
        quad(color, u[0], v[0], v[1], u[1], true);
        if (!small) quad(color, u[1], v[1], v[2], u[2], true);
      }
      const at = small ? 1 : 2;
      quad(color, body(a, -1)[at], body(a, 1)[at], body(b, 1)[at], body(b, -1)[at]);
    }
    quad(tire, [0, 30, -half * 0.7], [0, 30, half * 0.7], [1000, 30, half * 0.7], [1000, 30, -half * 0.7]);
    for (const end of [waist[0], waist.at(-1)]) {
      const a = body(end, -1),
        b = body(end, 1);
      quad(color, a[0], b[0], b[1], a[1]);
      if (!small) quad(color, a[1], b[1], b[2], a[2]);
    }
    // The longitudinal roof curve determines both the real side silhouette and
    // where the windscreen, roof panel and sloping rear glass meet.
    const edge = ([x, y, w]: Section, s: number): V => [
      x,
      y - (small ? 10 : 0),
      (s * half * (w ?? sectionAt(waist, x, 2) * 0.88)) / 100,
    ];
    function belt([x]: Section, s: number): V {
      return [x, sectionAt(waist, x) - (small ? 13 : 6), s * half * sectionAt(waist, x, 2) * 0.0088];
    }
    for (let i = 1; i < cab.length; i++) {
      const a = cab[i - 1],
        b = cab[i];
      if (name !== 'Z8')
        for (const s of sides) quad(glass, belt(a, s), belt(b, s), edge(b, s), edge(a, s), true);
      const windshield = i === 1 || i === cab.length - 1 || (name === 'Beetle' && (i === 2 || i === 7));
      const tint = windshield ? glass : roof;
      quad(tint, edge(a, -1), edge(a, 1), edge(b, 1), edge(b, -1));
      if (!small && windshield) {
        for (const s of sides) {
          const u = edge(a, s),
            v = edge(b, s);
          const rimTone = name === 'Z8' ? metal : name === 'T1' ? ivory : name === 'NSX-R' ? ink : color;
          quad(
            rimTone,
            [u[0], u[1] + 2, u[2]],
            [v[0], v[1] + 2, v[2]],
            [v[0], v[1] + 2, v[2] - s * 11],
            [u[0], u[1] + 2, u[2] - s * 11],
          );
        }
      }
    }
    // Circular tyre walls, recessed multi-spoke rims and dark treads.
    for (const x of axles)
      for (const s of sides) {
        const segments = small ? 10 : 18;
        const z = s * (half + 2);
        pigment.set(white);
        const center = positions.length / 3;
        const wheelUV = (u: number, v: number): UV => [
          (76 + 147 * rim + u * 68) / aw,
          1 - (782 - v * 68) / ah,
        ];
        vertex([x, radius, z], wheelUV(0, 0));
        for (let j = 0; j < segments; j++) {
          const a = ((j + 0.5) * 2 * Math.PI) / segments,
            u = Math.cos(a),
            v = Math.sin(a);
          vertex([x + radius * u, radius * (1 + v), z], wheelUV(u, v));
          indices.push(center, center + j + 1, center + ((j + 1) % segments) + 1);
        }
        const first = positions.length / 3;
        pigment.set(tire);
        for (let j = 0; j < segments; j++) {
          const a = ((j + 0.5) * 2 * Math.PI) / segments,
            u = x + radius * Math.cos(a),
            v = radius * (1 + Math.sin(a));
          vertex([u, v, z], flat);
          vertex([u, v, z - s * 58], flat);
          const p = first + 2 * j,
            q = first + 2 * ((j + 1) % segments);
          indices.push(p, p + 1, q, q, p + 1, q + 1);
        }
      }

    // Spoilers have open air below the blade, including the tall F40 endplates.
    if (['R34', 'F1 GTR', 'Supra', 'NSX-R', 'F40', '993'].includes(name)) {
      const y =
        name === 'F40' ? 242 : name === 'F1 GTR' ? 267 : name === 'NSX-R' ? 203 : name === '993' ? 207 : 248;
      const span = half * (name === 'F40' ? 0.91 : name === 'Supra' ? 0.78 : 0.84);
      const blade = name === 'F1 GTR' ? ink : color;
      const x = name === '993' ? 889 : 949;
      const foot = sectionAt(waist, x) - 3;
      for (const s of sides) {
        const z = s * (name === 'F1 GTR' || name === 'R34' ? span * 0.55 : span - 9);
        if (name === 'F40') {
          quad(color, [869, foot, z], [935, y, z], [987, y, z], [987, foot, z]);
        } else if (small)
          quad(blade, [x - 19, foot - 13, z], [x + 19, foot - 13, z], [x + 19, y, z], [x - 19, y, z]);
        else block(blade, x, (y + foot) / 2, z, name === '993' ? 107 : 27, y - foot, 16);
      }
      block(blade, x, y, 0, name === '993' ? 131 : 59, 13, span * 2);
    }
    if (name === 'Z8') {
      block(ink, 575, 184, 0, 229, 14, half * 1.58);
      for (const s of sides) {
        block('#843326', 633, 205, s * 77, 38, 62, 90);
        block('#a5432a', 637, 242, s * 77, 26, 26, 54);
        if (!small) block(metal, 669, 210, s * 77, 12, 60, 10);
      }
      block(ink, 474, 281, 0, 12, 9, half * 1.56);
    }
    if (name === 'AE86') {
      for (const s of sides) {
        block(color, 88, 171, s * 116, 62, 53, 72);
        if (!small) block(lens, 55, 175, s * 116, 6, 35, 53);
      }
    }
    if (small) return;
    const frontY = waist[0][1],
      tailY = waist.at(-1)[1];
    // Separate licence plate recesses, lower air intakes and louvres.
    const race = name === 'F40' || name === 'F1 GTR';
    if (race || name === 'R34') block(ink, 1001, tailY - 44, 0, 5, 58, half * 1.58);
    block(ink, 1001, 82, 0, 9, 37, 81);
    block(ivory, 1006, 82, 0, 4, 25, 66);
    if (race || name === 'NSX-R') {
      for (let i = 0; i < 5; i++) {
        const x = 719 + i * 26,
          a = sectionAt(cab, x),
          b = sectionAt(cab, x + 9);
        quad(ink, [x, a + 3, -94], [x + 9, b + 3, -94], [x + 9, b + 3, 94], [x, a + 3, 94]);
      }
    }
    if (name === 'F40' || name === 'R34') {
      for (const s of sides)
        for (let j = 0; j < 3; j++) {
          const x = 167 + j * 19;
          quad(
            ink,
            [x, sectionAt(waist, x) + 2, s * 43],
            [x + 9, sectionAt(waist, x + 9) + 2, s * 43],
            [x + 9, sectionAt(waist, x + 9) + 2, s * 90],
            [x, sectionAt(waist, x) + 2, s * 90],
          );
        }
    }
    const van = name === 'T1',
      classic = name === 'Mini';
    function disk(tone: string, x: number, y: number, z: number, rx: number, ry: number) {
      const n = 12;
      const start = positions.length / 3;
      pigment.set(tone);
      vertex([x, y, z], flat);
      for (let i = 0; i < n; i++) {
        const a = (i * 2 * Math.PI) / n;
        vertex([x, y + ry * Math.sin(a), z + rx * Math.cos(a)], flat);
        indices.push(start, start + 1 + i, start + 1 + ((i + 1) % n));
      }
    }
    block(van ? ivory : classic ? metal : ink, 9, 42, 0, 36, 23, half * 1.67);
    block(van ? ivory : classic ? metal : ink, 986, 46, 0, 39, 19, half * 1.71);
    if (van) {
      // Cream front chevron, split windscreen, circular chrome centre.
      for (const s of sides) {
        quad(ivory, [-2, 133, 0], [21, 242, s * 161], [60, 283, s * 185], [60, 283, 0]);
        quad(ivory, [-2, 133, 0], [21, 242, 0], [60, 283, 0], [60, 283, s * 185]);
      }
      quad(ivory, [41, 280, -6], [41, 280, 6], [89, 414, 6], [89, 414, -6]);
      disk(metal, 8, 199, 0, 30, 30);
      disk(ink, 7, 199, 0, 23, 23);
    } else {
      block(ink, -2, classic ? 124 : frontY * 0.59, 0, 7, classic ? 81 : frontY * 0.28, half * 0.85);
      if (classic) for (let j = 0; j < 4; j++) block(metal, -7, 97 + j * 16, 0, 5, 5, half * 0.8);
    }
    for (const s of sides) {
      // Mirrors sit just in front of the door glass.
      const mirrorX = cab[0][0] + (van ? 34 : 68),
        y = sectionAt(waist, mirrorX) + 25;
      block(ink, mirrorX, y - 8, s * half * 0.949, 14, 14, half * 0.25);
      block(van ? ivory : color, mirrorX, y, s * half * 1.067, 35, 21, 31);
      const z = s * half * (classic ? 0.696 : 0.61);
      if (van || classic || name === '993' || name === 'Beetle') {
        const h = van ? 103 : classic ? 161 : frontY * 0.73;
        disk(metal, -5, h, z, classic || van ? 32 : 25, classic || van ? 32 : 18);
        disk(lens, -6, h, z, classic || van ? 24 : 20, classic || van ? 24 : 14);
      } else if (name !== 'AE86') {
        if (name !== 'F40') {
          const [x, y] = waist[1];
          const start = sectionAt(waist, 6);
          quad(
            lens,
            [6, start + 2, s * half * 0.43],
            [6, start + 2, s * half * 0.67],
            [x, y + 2, s * half * 0.79],
            [x, y + 2, s * half * 0.55],
          );
        }
        block(lens, -3, frontY * 0.73, z, 8, Math.min(26, frontY * 0.23), half * 0.43);
      }
      if (['F40', 'R34', 'Supra', 'F1 GTR'].includes(name)) {
        for (const dz of [0, 42]) {
          disk('#951028', 1005, tailY - 46, z - s * dz, 18, 18);
          disk('#ff3b23', 1007, tailY - 46, z - s * dz, 12, 12);
        }
      } else block(red, 1001, tailY - 38, z, 10, van ? 62 : 23, van ? 26 : half * 0.39);
      block(metal, 1000, 36, s * half * 0.51, 24, 14, 27);
      if (classic) {
        for (let j = 1; j < 3; j++) {
          const [ax, ay] = waist[j],
            [bx, by] = waist[j + 1];
          quad(
            ivory,
            [ax, ay + 2, s * 71],
            [ax, ay + 2, s * 110],
            [bx, by + 2, s * 110],
            [bx, by + 2, s * 71],
          );
        }
      }
    }
  }
  // Alternate the angle of each pair and leave enough space for the glass doors.
  for (let row = 0; row < 6; row++) {
    const shelf = 0.1655 + (5 - row) * 0.34;
    for (let column = 0; column < 2; column++) {
      const id = 2 * row + column,
        x = (column ? 1 : -1) * 0.361;
      const turn = (column !== row % 2 ? Math.PI : 0) + 0.105;
      if (!miniaturesOnly) model(id, x, shelf + 0.0695, -0.126, turn);
      for (let k = 0; k < 3; k++) {
        const v = id * 3 + k;
        model(
          (v * 5 + 4 * Math.floor(v / 12) + 7) % models.length,
          x + (k - 1) * 0.215,
          shelf,
          0.207,
          k % 2 ? Math.PI - 0.22 : 0.22,
          true,
          v + row,
        );
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      map: finishAtlas(),
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.39,
      metalness: 0.065,
    }),
  );
  mesh.name = 'Diecast models';
  return mesh;
}
