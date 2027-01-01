import { mix, tone, type CityPainter, type P, type Tone } from './landmarks';

// A local coordinate system allows the glass curtain walls to turn slightly
// towards the terrace. Both towers share the valley's existing draw call.
function facade({ face }: CityPainter, x: number, z: number, yaw: number) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const point = (u: number, y: number, d: number): P => [x + c * u + s * d, y, z + s * u - c * d];
  const quad = (a: P, b: P, f: P, g: P, color: Tone, upper?: Tone) =>
    face(point(...a), point(...b), point(...f), point(...g), color, upper);
  return { point, quad };
}

export function taipei101(city: CityPainter, x: number, ground: number, z: number, cursor: () => number) {
  const { face, block } = city;
  const { point } = facade(city, x, z, 0.285);
  const panels: [P, P, P, P][] = [];
  const glass = tone('#2b6571', '#0a2d44'),
    reflection = tone('#91c6c6', '#286585'),
    side = tone('#214755', '#071932'),
    fin = tone('#b9d7d1', '#9ad5e8'),
    silver = tone('#d3d7bd', '#f7cc7a'),
    baseGlass = tone('#437781', '#183651'),
    mid = tone('#6b9a9c', '#396683'),
    lit = tone('#719598', '#ffcd77'),
    black = tone('#2b4852', '#0b1e32');
  // The projected width of each tier grows continuously from the narrow
  // neck to the projecting lip. Ribs and bands use the same sloping plane.
  function tier(y: number, height: number, r0: number, r1: number, index: number) {
    const lower = index < 0;
    const radius = (h: number) => r0 + (r1 - r0) * h;
    const rowCount = lower ? 20 : 8;
    for (const panel of [-1, 0, 1]) {
      const at = (u: number, v: number, offset = 0): P => {
        const r = radius(v),
          t = y + height * v,
          d = r + offset;
        return panel === 0 ? point(u * r, t, d) : point(d * panel, t, u * r);
      };
      const rect = (u0: number, u1: number, v0: number, v1: number, d: number, col: Tone, top?: Tone) =>
        face(at(u0, v0, d), at(u1, v0, d), at(u1, v1, d), at(u0, v1, d), col, top);
      // Actual sloped glass between the ribs. From the lookout +u is screen left.
      if (panel === 0 && index >= 2 && index <= 6) {
        const corner = (u: number, v: number) => at(u * 0.92, v, 0.052);
        panels[6 - index] = [corner(1, 0.94), corner(-1, 0.94), corner(-1, 0.08), corner(1, 0.08)];
      }
      const enamel = panel ? side : lower ? baseGlass : glass;
      const sheen = mix(enamel, reflection, panel ? 0.11 : lower ? 0.72 : 0.32 + index * 0.07);
      rect(-1, 1, 0, 1, 0, enamel, sheen);
      if (lower) {
        rect(-0.32, 0.32, 0, 0.96, 0.008, side, mid);
        for (const sign of [-1, 1]) {
          rect(sign * 0.81, sign * 0.63, 0, 0.92, 0.008, glass, reflection);
          rect(sign * 0.37, sign * 0.33, 0, 0.92, 0.009, fin);
        }
      } else {
        rect(-0.54, -0.31, 0.07, 0.99, 0.006, enamel, mix(sheen, fin, 0.21));
        rect(0.55, 0.9, 0.07, 0.99, 0.006, side, mix(enamel, sheen, 0.64));
      }
      for (let row = 1; row < rowCount; row++) {
        const v = row / rowCount;
        rect(-0.96, 0.96, v, v + 0.024 / height, 0.012, panel ? black : lower ? fin : glass);
        if ((row + index * 2 + panel + 4) % 3 === 0) {
          const start = ((row * 13 + index * 5 + panel + 7) % 7) * 0.228 - 0.84;
          rect(start, start + 0.21, v + 0.024 / height, v + 0.078 / height, 0.016, lit);
        }
      }
      for (const u of [-0.91, -0.55, -0.31, 0, 0.31, 0.55, 0.91]) {
        const rim = Math.abs(u) > 0.9;
        rect(u - 0.012, u + 0.012, 0, 1, 0.02, rim ? fin : panel ? black : side);
      }
      rect(-1, 1, 0.996 - 0.032 / height, 1, 0.026, fin);
      if (lower) {
        // The coin medallions mark the transition to the eight bamboo tiers.
        rect(-1, 1, 0.919, 1, 0.028, side);
        for (let i = 0; i < 18; i++) {
          const medal = (k: number, r: number) =>
            at(
              (Math.cos((k * Math.PI) / 9) * r) / r1,
              0.954 + (Math.sin((k * Math.PI) / 9) * r) / height,
              0.058,
            );
          face(medal(i, 0.222), medal(i + 1, 0.222), medal(i + 1, 0.176), medal(i, 0.176), fin);
          face(medal(i, 0.176), medal(i + 1, 0.176), medal(0, 0), medal(0, 0), mid);
        }
      } else {
        rect(-1, 1, 0, 0.093, 0.02, black);
        // Projecting sill with a dark underside and two raised corner caps.
        face(at(-1, 0.91), at(1, 0.91), at(1.035, 0.966, 0.036), at(-1.035, 0.966, 0.036), side);
        rect(-1.034, 1.034, 0.966, 1, 0.037, fin);
        for (const sign of [-1, 1]) {
          const f = sign * 0.97;
          rect(f - 0.038, f + 0.038, 0.015, 1.048, 0.03, mid, fin);
          rect(f - 0.053, f + 0.053, 0.949, 1.072, 0.045, fin);
          // Small hanging ornaments and indented centre of each lip.
          face(
            at(0, 0.936, 0.035),
            at(0.31 * sign, 0.988, 0.035),
            at(0.31 * sign, 1, 0.035),
            at(0, 0.977, 0.035),
            black,
          );
        }
        rect(-0.053, 0.053, 0.844, 0.951, 0.043, silver);
      }
    }
    const corners = (s: number, t: number) => point(s * r1, y + height, t * r1);
    face(corners(-1, -1), corners(-1, 1), corners(1, 1), corners(1, -1), mid);
  }
  const base = ground + 4.25;
  tier(ground, 4.25, 1.24, 0.776, -1);
  for (let i = 0; i < 8; i++) tier(base + 1.03 * i, 1.03, 0.703, 0.87, i);
  // Keep each podium step on the rotated tower axes, away from the quay.
  for (let i = 0; i < 3; i++) {
    const r = 1.37 - 0.064 * i;
    const y = ground + i * 0.29;
    for (const panel of [-1, 0, 1]) {
      const corner = (u: number, h: number) => (panel ? point(r * panel, y + h, u) : point(u, y + h, r));
      face(corner(-r, 0), corner(r, 0), corner(r, 0.24), corner(-r, 0.24), side, panel ? glass : baseGlass);
      face(corner(-r, 0.24), corner(r, 0.24), corner(r, 0.29), corner(-r, 0.29), i ? fin : silver);
    }
    face(point(-r, y + 0.29, -r), point(r, y + 0.29, -r), point(r, y + 0.29, r), point(-r, y + 0.29, r), mid);
  }
  const cap = base + 1.03 * 8;
  block(x, cap, z, 1.11, 0.1, 1.11, mid);
  // Only this short lantern receives the local weekday colour.
  const crownStart = cursor();
  block(x, cap + 0.1, z, 0.809, 0.683, 0.809, glass);
  const crownEnd = cursor();
  for (let i = 1; i < 6; i++) block(x, cap + 0.1 + i * 0.111, z, 0.83, 0.022, 0.83, side);
  block(x, cap + 0.1, z - 0.418, 0.034, 0.68, 0.032, black);
  for (const s of [-1, 1]) {
    block(x + s * 0.411, cap + 0.1, z - 0.397, 0.042, 0.685, 0.042, mid);
    block(x + s * 0.504, cap + 0.06, z - 0.505, 0.039, 0.17, 0.04, fin);
  }
  block(x, cap + 0.78, z, 0.923, 0.079, 0.923, mid);
  for (let k = 0; k < 4; k++) {
    const w = 0.54 - 0.048 * k;
    block(x, cap + 0.859 + k * 0.111, z, w, 0.111, w, glass);
    block(x, cap + 0.943 + k * 0.111, z, w + 0.018, 0.02, w + 0.018, mid);
  }
  block(x, cap + 1.301, z, 0.621, 0.082, 0.621, fin);
  block(x, cap + 1.378, z, 0.297, 0.206, 0.297, side);
  block(x, cap + 1.584, z, 0.083, 1.067, 0.083, mid);
  block(x, cap + 2.65, z, 0.094, 0.092, 0.094, black);
  return { crownStart, crownEnd, tip: cap + 2.696, panels };
}

export function nanShanPlaza(city: CityPainter, x: number, ground: number, z: number) {
  const { quad, point } = facade(city, x, z, -0.225);
  const glass = tone('#132939', '#09172c'),
    ribbon = tone('#bacdd2', '#9db9cf'),
    slate = tone('#4a687b', '#1e4568'),
    chrome = tone('#bfd1d6', '#90cbeb'),
    seam = tone('#152336', '#0a132a'),
    louvre = tone('#7697a7', '#3a6682'),
    light = tone('#89a5b5', '#fac880');
  const top = ground + 9.67,
    bridge = top - 0.63,
    shoulder = top - 1.96;
  const strip = (a: number, b: number, y: number, h: number, d: number, t: Tone) =>
    quad([a, y, d], [b, y, d], [b, y + h, d], [a, y + h, d], t);
  // Recessed central bay and the short glazed bridge below the fork.
  strip(-0.404, 0.404, ground, bridge - ground, 0.706, seam);
  const floor = (shoulder - ground) / 43;
  for (let i = 0; i < 43; i++) {
    strip(-0.252, 0.252, ground + i * floor, floor * 0.72, 0.723, i % 9 === 5 ? light : ribbon);
    if (i % 7 === 3) strip(-0.24, 0.053, ground + i * floor, floor * 0.62, 0.732, louvre);
  }
  strip(-0.361, 0.361, shoulder + 0.31, bridge - shoulder - 0.31, 0.73, louvre);
  for (let i = 0; i < 7; i++) strip(-0.361, 0.361, shoulder + 0.31 + i * 0.15, 0.025, 0.742, slate);
  strip(-0.361, 0.361, bridge - 0.062, 0.074, 0.748, chrome);
  for (const s of [-1, 1]) {
    // Each side is a wedge with its own blade and a folded lower corner.
    const panel = s < 0 ? glass : slate;
    const edge = (y: number) => 1.225 - (0.66 * (y - ground)) / (top - ground);
    const wing = (u: number, y: number, d = 0): P => [
      s * (0.365 + (edge(y) - 0.365) * u),
      y,
      1.052 - 0.414 * u + d,
    ];
    const band = (a: number, b: number, y: number, end: number, d: number, t: Tone) =>
      quad(wing(a, y, d), wing(b, y, d), wing(b, end, d), wing(a, end, d), t);
    // Keep the recess open between the two glazed blades above the bridge.
    quad(wing(0, ground), wing(1, ground), wing(1, top), wing(0, top), glass, panel);
    quad(
      wing(1, ground),
      [s * 1.14, ground, -0.83],
      [s * 0.56, shoulder, -0.69],
      wing(1, shoulder),
      glass,
      s < 0 ? slate : louvre,
    );
    quad(
      wing(1, shoulder),
      [s * 0.56, shoulder, -0.69],
      [s * 0.51, top, -0.58],
      wing(1, top),
      louvre,
      chrome,
    );
    quad(
      wing(0, ground),
      [s * 0.301, ground, 0.717],
      [s * 0.301, bridge, 0.717],
      wing(0, bridge),
      seam,
      slate,
    );
    quad(wing(0, bridge), [s * 0.365, bridge, -0.58], [s * 0.365, top, -0.58], wing(0, top), glass, slate);
    quad(wing(0, top), wing(1, top), [s * 0.51, top, -0.58], [s * 0.365, top, -0.58], chrome);
    // The outside return is seen almost edge-on from the terrace. Glaze
    // the blade as well as the front, and close the top of the bridge.
    const outer = (u: number, y: number): P => {
      const rear = 1.14 - (0.58 * (y - ground)) / (shoulder - ground);
      return [s * ((1 - u) * edge(y) + u * rear + 0.015), y, 0.638 - u * 1.328];
    };
    for (const u of [0.06, 0.32, 0.58, 0.84])
      quad(
        outer(u, ground),
        outer(u + 0.04, ground),
        outer(u + 0.04, shoulder),
        outer(u, shoulder),
        slate,
        louvre,
      );
    quad(
      wing(0, ground, 0.014),
      wing(0.92, ground + 1.24, 0.014),
      wing(1, ground + 1.34, 0.014),
      wing(1, ground, 0.014),
      seam,
    );
    for (let i = 0; i < 43; i++) {
      const y = ground + i * floor;
      band(0.03, 0.988, y, y + 0.022, 0.009, slate);
      if (i >= 24) band(0.09, 0.82, y, y + 0.099, 0.014, louvre);
      if ((i * 11 + 3 * s) % 7 < 2 && i > 3) {
        const u = i % 2 ? 0.11 : 0.53;
        band(u, u + 0.32, y + 0.033, y + 0.114, 0.017, i % 3 === 0 ? light : ribbon);
      }
    }
    for (const u of [0, 0.24, 0.49, 0.74, 0.97])
      band(u, u + 0.024, ground, top, 0.018, u === 0 || u > 0.9 ? chrome : slate);
    band(0, 0.09, shoulder, top, 0.026, chrome);
    band(0.15, 0.96, top - 0.053, top, 0.015, chrome);
    band(0.26, 0.94, shoulder + 0.26, top - 0.123, 0.029, glass);
    for (let j = 0; j < 6; j++)
      band(0.28, 0.96, shoulder + 0.35 + j * 0.232, shoulder + 0.4 + j * 0.232, 0.031, louvre);
    strip(s * 0.268, s * 0.295, ground, bridge - ground, 0.751, chrome);
    strip(s * 0.272, s * 0.35, bridge, 0.118, 0.752, slate);
    // Faceted lobby folds away at the foot of the tower.
    quad(
      wing(0.04, ground, 0.033),
      wing(1, ground + 1.34, 0.033),
      wing(1, ground + 1.41, 0.033),
      wing(0.04, ground + 0.067, 0.033),
      chrome,
    );
  }
  quad(
    [-0.365, bridge, -0.58],
    [0.365, bridge, -0.58],
    [0.365, bridge, 0.717],
    [-0.365, bridge, 0.717],
    slate,
  );
  for (const level of [0, 0.38, 0.76]) {
    city.block(x, ground + level, z + 0.19, 3.5 - level, 0.34, 2.57, slate);
    city.block(x, ground + level + 0.34, z + 0.19, 3.53 - level, 0.04, 2.61, ribbon);
  }
  const [tx, , tz] = point(0.47, top, 0.85);
  return { x: tx, y: top, z: tz };
}

// Rounded square plan with a folded glass skin. Anchor all window strips
// to the same pleats so they stay on the curved surface at oblique angles.
export function skyTaipei({ face, block }: CityPainter, x: number, ground: number, z: number) {
  const jade = tone('#32766f', '#0a2537'),
    shade = tone('#1c504e', '#081c30'),
    jadeSky = tone('#b0d9bf', '#3b9190'),
    foil = tone('#e6efd6', '#a6edd6'),
    warm = tone('#cbdbc1', '#ffcc7b'),
    cool = tone('#87b2ac', '#92ccdb'),
    glass = tone('#568f83', '#154452');
  const height = 10.24;
  const top = ground + height;
  const profile = [
    [0, 1.24],
    [0.31, 1.2],
    [0.6, 1.13],
    [0.83, 0.994],
    [0.94, 0.889],
    [1, 0.779],
  ];
  const squircle = (n: number) => Math.sign(n) * Math.pow(Math.abs(n), 0.69);
  const facets = 32;
  const corners = Array.from({ length: facets }, (_, i) => {
    const a = (2 * Math.PI * i) / facets + 0.2;
    const r = i % 2 ? 0.962 : 1;
    return [r * squircle(Math.cos(a)), r * squircle(Math.sin(a))];
  });
  for (let i = 0; i < facets; i++) {
    const [ax, az] = corners[i],
      [bx, bz] = corners[(i + 1) % facets];
    const facing = az + bz < 0.48;
    const base = i % 2 ? shade : jade;
    const shine = mix(jadeSky, glass, 0.28 + 0.24 * Math.sin(i * 1.15) + (i % 2) * 0.37);
    for (let k = 1; k < profile.length; k++) {
      const [a, ra] = profile[k - 1],
        [b, rb] = profile[k];
      const at = (u: number, v: number, d: number): P => {
        const r = ra + v * (rb - ra) + d;
        return [
          x + r * (ax + u * (bx - ax)),
          ground + (a + (b - a) * v) * height,
          z + r * (az + u * (bz - az)),
        ];
      };
      const band = (u: number, v: number, lo: number, hi: number, d: number, t: Tone, upper = t) =>
        face(at(u, lo, d), at(v, lo, d), at(v, hi, d), at(u, hi, d), t, upper);
      band(0, 1, 0, 1, 0, mix(base, shine, a * a), mix(base, shine, b * b));
      if (!facing) continue;
      if (i % 2 === 0) band(0, 0.115, 0, 1, 0.009, cool, foil);
      const rows = Math.round((b - a) * 42);
      for (let j = 0; j < rows; j++) {
        const n = ((i * 37 + k * 71 + j * 13) ^ (j * i * 5 + 103)) % 43;
        if (n < 10) band(0.1, 0.88, (j + 0.23) / rows, (j + 0.68) / rows, 0.016, n % 3 ? warm : cool);
        if (j % 2 === 0) band(0, 1, j / rows, (j + 0.102) / rows, 0.01, shade);
      }
      const seam = 0.052 / ((b - a) * height);
      band(0, 1, 1 - seam, 1, 0.012, b === 1 ? warm : shade);
      if (k === 2 || k === 3) band(0, 1, 1 - 2 * seam, 1 - seam, 0.015, foil);
    }
    const crown = (u: number): P => [x + (ax + u * (bx - ax)) * 0.779, top, z + (az + u * (bz - az)) * 0.779];
    face(crown(0), crown(1), [x, top, z], [x, top, z], glass);
  }
  block(x, ground, z, 2.76, 0.73, 2.26, glass);
  block(x, ground + 0.73, z, 2.81, 0.062, 2.32, warm);
  return top;
}

// Fubon A25. Square floor plates cut back at each corner, exposing
// recessed diagonal bracing. The open crown wraps a roof garden.
export function fubonTower(city: CityPainter, x: number, ground: number, z: number) {
  const { quad } = facade(city, x, z, -0.43);
  const glass = tone('#43677e', '#102045'),
    blue = tone('#77b4cd', '#275487'),
    highlight = tone('#def4ff', '#528bb7'),
    steel = tone('#a7c1cc', '#8fbcda'),
    ice = tone('#f0fbf9', '#d4f4ff'),
    warm = tone('#b5d7db', '#ffce82'),
    frame = tone('#2c5163', '#081832');
  const top = ground + 9.19,
    shoulder = top - 0.89;
  const r = 0.958,
    inner = 0.692;
  for (let i = 0; i < 4; i++) {
    const turn = (u: number, y: number, v: number): P => {
      if (i === 0) return [u, y, v];
      if (i === 1) return [v, y, -u];
      return i === 2 ? [-u, y, -v] : [-v, y, u];
    };
    const panel = (u: number, v: number, y0: number, y1: number, depth: number, c: Tone, upper = c) =>
      quad(turn(u, y0, depth), turn(v, y0, depth), turn(v, y1, depth), turn(u, y1, depth), c, upper);
    const wall = i % 2 ? glass : blue;
    panel(-inner, inner, ground, shoulder, r, i % 2 ? frame : glass, i % 2 ? blue : highlight);
    panel(-inner, -0.18, ground, shoulder, r + 0.006, wall, i % 2 ? steel : highlight);
    panel(0.21, 0.45, ground, shoulder, r + 0.006, glass, blue);
    // Two perpendicular returns form the recessed corner.
    const corner = (k: number, u: number, y: number, offset = 0) =>
      k ? turn(inner + u, y, inner + offset) : turn(inner + offset, y, inner + u);
    for (const k of [0, 1]) {
      const w = r - inner;
      quad(
        corner(k, 0, ground),
        corner(k, w, ground),
        corner(k, w, shoulder),
        corner(k, 0, shoulder),
        frame,
        glass,
      );
      if (i > 1) continue;
      for (let j = 0; j < 14; j++) {
        const y0 = ground + ((shoulder - ground) * j) / 14,
          y1 = ground + ((shoulder - ground) * (j + 1)) / 14;
        const a = j % 2 ? 0 : w - 0.035,
          b = w - 0.035 - a;
        quad(
          corner(k, a, y0, 0.012),
          corner(k, a + 0.035, y0, 0.012),
          corner(k, b + 0.035, y1, 0.012),
          corner(k, b, y1, 0.012),
          steel,
        );
      }
    }
    if (i < 2) {
      for (let j = 0; j < 45; j++) {
        const y = ground + (j * (shoulder - ground)) / 45;
        panel(-inner, inner, y, y + 0.03, r + 0.012, j % 9 === 0 ? steel : wall);
        if ((j + i) % 3 !== 0) {
          const u = -0.67 + ((j * 7 + i) % 5) * 0.22;
          panel(u, u + (j % 4 ? 0.19 : 0.43), y + 0.055, y + 0.15, r + 0.019, j % 5 < 2 ? warm : highlight);
        }
      }
      for (let j = -4; j <= 4; j++) {
        const u = j * 0.169;
        panel(u - 0.016, u + 0.016, ground, shoulder, r + 0.022, steel, j % 2 ? steel : ice);
      }
    }
    panel(-r, r, shoulder, shoulder + 0.24, r, steel, ice);
    panel(-r, r, shoulder + 0.24, top - 0.39, r, wall, steel);
    for (const h of [0, 0.35, 0.64]) panel(-r, r, top - 0.058 - h, top - h, r + 0.014, ice);
    for (let j = -6; j <= 6; j++) panel(j * 0.156 - 0.019, j * 0.156 + 0.019, shoulder, top, r + 0.02, ice);
  }
  city.block(x, top - 0.54, z, 1.28, 0.26, 1.28, tone('#5a986a', '#22766d'));
  return top;
}
