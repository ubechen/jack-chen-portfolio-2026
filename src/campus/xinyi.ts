import { mix, tone, type CityPainter, type P, type Tone } from './landmarks';

// A local coordinate system allows the glass curtain walls to turn slightly
// towards the terrace. Both towers share the valley's existing draw call.
function facade({ face }: CityPainter, x: number, z: number, yaw: number) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const point = (u: number, y: number, d: number): P => [x + c * u + s * d, y, z + s * u - c * d];
  const quad = (a: P, b: P, f: P, g: P, color: Tone) =>
    face(point(...a), point(...b), point(...f), point(...g), color);
  return { point, quad };
}

export function taipei101(city: CityPainter, x: number, ground: number, z: number, cursor: () => number) {
  const { face, block } = city;
  const { point } = facade(city, x, z, 0.18);
  const panels: [P, P, P, P][] = [];
  const glass = tone('#40747c', '#134055'),
    side = tone('#30505e', '#0e293f'),
    fin = tone('#9bbdb9', '#779aa2'),
    silver = tone('#d3d7bd', '#f7cc7a'),
    baseGlass = tone('#739c9d', '#265061'),
    mid = tone('#577f89', '#367081'),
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
      const rect = (u0: number, u1: number, v0: number, v1: number, d: number, col: Tone) =>
        face(at(u0, v0, d), at(u1, v0, d), at(u1, v1, d), at(u0, v1, d), col);
      // Actual sloped glass between the ribs. From the lookout +u is screen left.
      if (panel === 0 && index >= 2 && index <= 6) {
        const corner = (u: number, v: number) => at(u * 0.926, v, 0.04);
        panels[6 - index] = [corner(1, 0.94), corner(-1, 0.94), corner(-1, 0.08), corner(1, 0.08)];
      }
      const enamel = panel ? side : lower ? baseGlass : glass;
      rect(-1, 1, 0, 1, 0, enamel);
      if (lower) rect(-0.32, 0.32, 0, 0.96, 0.008, mid);
      for (let row = 1; row < rowCount; row++) {
        const v = row / rowCount;
        rect(-0.96, 0.96, v, v + 0.015 / height, 0.012, panel ? glass : lower ? fin : mid);
        if ((row + index * 2 + panel + 4) % 4 === 0) {
          const start = ((row * 13 + index * 5 + panel + 7) % 7) * 0.228 - 0.84;
          rect(start, start + 0.21, v + 0.021 / height, v + 0.054 / height, 0.016, lit);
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
        rect(-1, 1, 0, 0.072, 0.02, black);
        for (const sign of [-1, 1]) {
          const f = sign * 0.97;
          rect(f - 0.027, f + 0.027, 0.015, 1.048, 0.03, mid);
          rect(f - 0.03, f + 0.03, 0.99, 1.049, 0.035, fin);
          // Small hanging ornaments and indented centre of each lip.
          face(
            at(0, 0.936, 0.035),
            at(0.31 * sign, 0.988, 0.035),
            at(0.31 * sign, 1, 0.035),
            at(0, 0.977, 0.035),
            black,
          );
        }
        rect(-0.039, 0.039, 0.885, 0.951, 0.04, silver);
      }
    }
    const corners = (s: number, t: number) => point(s * r1, y + height, t * r1);
    face(corners(-1, -1), corners(-1, 1), corners(1, 1), corners(1, -1), mid);
  }
  const base = ground + 4.25;
  tier(ground, 4.25, 1.18, 0.713, -1);
  for (let i = 0; i < 8; i++) tier(base + 1.03 * i, 1.03, 0.654, 0.821, i);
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
  block(x, cap + 0.86, z, 0.55, 0.443, 0.55, glass);
  for (let k = 1; k <= 3; k++) block(x, cap + 0.86 + k * 0.1, z, 0.567, 0.016, 0.567, mid);
  block(x, cap + 1.301, z, 0.621, 0.082, 0.621, fin);
  block(x, cap + 1.378, z, 0.297, 0.206, 0.297, side);
  block(x, cap + 1.584, z, 0.083, 1.067, 0.083, mid);
  block(x, cap + 2.65, z, 0.094, 0.092, 0.094, black);
  return { crownStart, crownEnd, tip: cap + 2.696, panels };
}

export function nanShanPlaza(city: CityPainter, x: number, ground: number, z: number) {
  const { quad, point } = facade(city, x, z, -0.06);
  const glass = tone('#233b51', '#10243e'),
    ribbon = tone('#96b3c2', '#7da5bb'),
    slate = tone('#4a687b', '#1e4568'),
    chrome = tone('#bfd1d6', '#90cbeb'),
    seam = tone('#152336', '#0a132a'),
    louvre = tone('#7697a7', '#3a6682'),
    light = tone('#89a5b5', '#fac880');
  const top = 1.66,
    bridge = top - 0.55,
    shoulder = top - 2.11;
  const strip = (a: number, b: number, y: number, h: number, d: number, t: Tone) =>
    quad([a, y, d], [b, y, d], [b, y + h, d], [a, y + h, d], t);
  // Recessed central bay and the short glazed bridge below the fork.
  strip(-0.404, 0.404, ground, bridge - ground, 0.706, seam);
  const floor = (shoulder - ground) / 43;
  for (let i = 0; i < 43; i++) {
    strip(-0.248, 0.248, ground + i * floor, floor * 0.78, 0.723, i % 9 === 5 ? light : ribbon);
  }
  strip(-0.361, 0.361, shoulder + 0.31, bridge - shoulder - 0.31, 0.73, louvre);
  for (let i = 0; i < 8; i++) strip(-0.361, 0.361, shoulder + 0.31 + i * 0.15, 0.025, 0.742, slate);
  for (const s of [-1, 1]) {
    // Each side is a wedge with its own blade and a folded lower corner.
    const panel = s < 0 ? glass : slate;
    const edge = (y: number) => 1.405 - (0.81 * (y - ground)) / (top - ground);
    const wing = (u: number, y: number, d = 0): P => [
      s * (0.365 + (edge(y) - 0.365) * u),
      y,
      1.052 - 0.414 * u + d,
    ];
    const band = (a: number, b: number, y: number, end: number, d: number, t: Tone) =>
      quad(wing(a, y, d), wing(b, y, d), wing(b, end, d), wing(a, end, d), t);
    band(0, 1, ground, top, 0, panel);
    quad(
      wing(1, ground),
      [s * 1.21, ground, -0.83],
      [s * 0.56, shoulder, -0.69],
      wing(1, shoulder),
      s < 0 ? slate : glass,
    );
    quad(wing(1, shoulder), [s * 0.56, shoulder, -0.69], [s * 0.51, top, -0.58], wing(1, top), louvre);
    quad(wing(0, ground), [s * 0.301, ground, 0.717], [s * 0.301, bridge, 0.717], wing(0, top), seam);
    quad(wing(0, top), wing(1, top), [s * 0.51, top, -0.58], [s * 0.365, top, -0.58], chrome);
    quad(wing(0, ground), wing(0.92, ground + 1.24), wing(1, ground + 1.34), wing(1, ground), seam);
    for (let i = 0; i < 43; i++) {
      const y = ground + i * floor;
      band(0.03, 0.988, y, y + 0.022, 0.009, slate);
      if (i >= 24) band(0.09, 0.82, y, y + 0.099, 0.014, i % 6 === 1 ? light : louvre);
    }
    for (const u of [0, 0.24, 0.49, 0.74, 0.97])
      band(u, u + 0.024, ground, top, 0.018, u === 0 || u > 0.9 ? chrome : slate);
    band(0, 0.074, shoulder, top, 0.026, chrome);
    band(0.26, 0.94, shoulder + 0.26, top - 0.123, 0.029, glass);
    for (let j = 0; j < 7; j++)
      band(0.28, 0.96, shoulder + 0.35 + j * 0.232, shoulder + 0.4 + j * 0.232, 0.031, louvre);
    strip(s * 0.268, s * 0.295, ground, bridge - ground, 0.751, chrome);
    strip(s * 0.272, s * 0.35, bridge, 0.118, 0.752, slate);
  }
  const [tx, , tz] = point(0.47, top, 0.85);
  return { x: tx, y: top, z: tz };
}
