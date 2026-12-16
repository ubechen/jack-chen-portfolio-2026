import { MathUtils } from 'three';
import { type CityPainter, type P, type Tone, tone } from './landmarks';

const smooth = MathUtils.smoothstep;
export const portalX = 29.5;
// Match both portals to the last cross-section of the viaduct.
export const expressZ = (x: number) => 34.6 + 1.8 * Math.cos(0.29 * x) + 0.14 * x;
const expressY = (x: number) => -6.68 - 0.44 * smooth(Math.abs(x), 24, portalX);
const span = 5.18,
  landing = 10.8,
  end = 12.6;
function approachZ(z: number, dx: number) {
  const bend = z === 43 ? (dx < 0 ? 1.88 : -0.89) : -0.72;
  return z + bend * smooth(Math.abs(dx), span, end);
}
export function roads(city: CityPainter, ground: number, river: (z: number) => number, rand: () => number) {
  const { block, face, line } = city;
  const asphalt = tone('#73879a', '#253856'),
    steel = tone('#dbe7e9', '#678aba'),
    amber = tone('#fff1c6', '#ffd385'),
    ruby = tone('#df5241', '#ff8b61'),
    ash = tone('#7993aa', '#0b142e'),
    pearl = tone('#fff8dd', '#8091b2'),
    cream = tone('#fff2c6', '#ffefc0'),
    teal = tone('#57999f', '#217388');
  const bridges = [43, 59];
  // The main approaches join two short riverside streets at ground level.
  const banks = [-1, 1].map((s) => ({
    x: river(43) + s * (end + 0.44),
    z: approachZ(43, s * end),
    back: s > 0 ? 7.8 : 1.02,
    front: s > 0 ? 3.4 : 4.55,
  }));
  function reserved(x: number, z: number) {
    if (
      Math.abs(z - expressZ(x)) < 2.15 ||
      (Math.abs(x) > portalX - 1.8 && Math.abs(z - expressZ(Math.sign(x) * portalX)) < 4.55)
    )
      return true;
    if (banks.some((b) => Math.abs(x - b.x) < 1.46 && z > b.z - b.back - 0.88 && z < b.z + b.front + 0.88))
      return true;
    for (const cz of bridges) {
      const dx = x - river(cz);
      if (Math.abs(dx) < end + 1.1 && Math.abs(z - approachZ(cz, dx)) < 1.72) return true;
    }
    return false;
  }

  // All stripes, kerbs and side girders follow the same section profile.
  function section(a: P, b: P, half: number, depth: number, highway: boolean) {
    const at = ([x, y, z]: P, dz: number, dy: number): P => [x, y + dy, z + dz];
    function strip(l: number, r: number, y: number, c: Tone) {
      face(at(a, l, y), at(b, l, y), at(b, r, y), at(a, r, y), c);
    }
    strip(-half, half, 0, asphalt);
    strip(-0.024, 0.024, 0.012, amber);
    for (const sign of [-1, 1]) {
      const edge = sign * half;
      face(at(a, edge, -depth), at(a, edge, 0.031), at(b, edge, 0.031), at(b, edge, -depth), ash);
      strip(edge, edge - sign * 0.052, 0.036, sign === -1 ? amber : steel);
      face(at(a, edge, 0.009), at(a, edge, 0.045), at(b, edge, 0.045), at(b, edge, 0.009), steel);
      if (highway) {
        const middle: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
        const offset = sign * 0.39;
        face(
          at(a, offset, 0.017),
          at(middle, offset, 0.017),
          at(middle, offset + 0.036, 0.017),
          at(a, offset + 0.036, 0.017),
          pearl,
        );
      }
    }
  }
  function bridge(z: number) {
    const cx = river(z),
      y = ground + 1,
      arch = z === 59;
    const profile = (dx: number): P => [
      cx + dx,
      y - 0.904 * smooth(Math.abs(dx), span, landing),
      approachZ(z, dx),
    ];
    const count = 32;
    for (let i = -count; i < count; i++) {
      const dx = (i * end) / count;
      section(profile(dx), profile(dx + end / count), 0.467, 0.21, false);
      if (i % 4 === 1 && Math.abs(dx) < landing) {
        const [x, h, cz] = profile(dx);
        block(x, h, cz - 0.431, 0.026, 0.28, 0.026, steel);
        block(x, h + 0.273, cz - 0.415, 0.059, 0.033, 0.104, amber);
      }
    }
    for (let i = 0; i < 15; i++) {
      const dx = (i - 7) * 1.46 + rand() * 0.47;
      const [x, h, cz] = profile(dx),
        side = i % 2 ? 1 : -1;
      const colour = i % 3 ? pearl : teal;
      block(x, h + 0.009, cz + side * 0.19, 0.227, 0.087, 0.13, colour);
      block(x + side * 0.112, h + 0.024, cz + side * 0.19, 0.022, 0.053, 0.14, side === 1 ? ruby : cream);
    }
    for (const sign of [-1, 1]) {
      for (const dx of [2.43, 4.88, 6.96, 8.61]) {
        const [x, h, cz] = profile(sign * dx);
        block(x, ground, cz, 0.24, h - ground - 0.12, 0.71, ash);
        block(x, h - 0.28, cz, 0.37, 0.115, 0.89, steel);
      }
      const [x, , cz] = profile(sign * landing);
      // Solid abutments at the transition to the street.
      block(x, ground, cz, 0.6, 0.085, 0.94, ash);
      const p = cx + sign * 2.43;
      for (let k = 0; k < 7; k++) {
        const a = p + 0.15 * rand(),
          b = z - 0.68 - rand() * 1.8;
        face(
          [a, ground + 0.121, b],
          [a + 0.22, ground + 0.121, b],
          [a + 0.22, ground + 0.121, b + 0.077],
          [a, ground + 0.121, b + 0.077],
          amber,
        );
      }
      if (!arch) {
        for (const dz of [-0.415, 0.415]) {
          block(p, y, z + dz, 0.136, 2.34, 0.116, ruby);
          for (let k = 1; k <= 6; k++)
            for (const dir of [-1, 1])
              line(p, y + 2.19, p + dir * 0.39 * k, y + 0.044, z + dz, 0.016, dz < 0 ? amber : steel);
        }
        block(p, y + 2.13, z, 0.176, 0.1, 1, amber);
      }
    }
    if (arch) {
      const height = (j: number) => y + 1.66 * (1 - (j * j) / 100);
      for (let i = -10; i < 10; i++) {
        line(cx + i * 0.42, height(i), cx + (i + 1) * 0.42, height(i + 1), z - 0.455, 0.051, ruby);
        if (i !== -10) line(cx + i * 0.42, height(i), cx + i * 0.42, y, z - 0.455, 0.02, steel);
      }
    }
  }
  function tunnel(s: number) {
    const z = expressZ(s * portalX),
      y = expressY(portalX);
    const rock = tone('#72847f', '#33465b'),
      concrete = tone('#d5d5c4', '#8592a5'),
      dark = tone('#101a27', '#080e1c'),
      tunnelWall = tone('#364553', '#1c2a3a'),
      signal = tone('#ffbf56', '#ffb451');
    // Local axes are lateral offset, height over asphalt and depth into the mountain.
    const p = (u: number, h: number, d: number): P => [s * (portalX + d), y + h, z + u];
    const rect = (a: number, b: number, lo: number, hi: number, d: number, c: Tone) =>
      face(p(a, lo, d), p(b, lo, d), p(b, hi, d), p(a, hi, d), c);
    const arch = (i: number, r: number, d: number): P => {
      const t = (i * Math.PI) / 18;
      return p(Math.cos(t) * r, 0.57 + Math.sin(t) * r * 0.87, d);
    };
    for (let i = 0; i < 18; i++) {
      const strip = (a: number, b: number, d: number, color: Tone) =>
        face(arch(i, a, d), arch(i + 1, a, d), arch(i + 1, b, d), arch(i, b, d), color);
      strip(0.99, 1.21, -0.04, i % 2 ? concrete : steel);
      strip(0.957, 0.99, -0.04, amber);
      strip(1.21, 1.32, -0.04, rock);
      face(
        arch(i, 1.32, -0.04),
        arch(i + 1, 1.32, -0.04),
        arch(i + 1, 1.32, 3.55),
        arch(i, 1.32, 3.55),
        rock,
      );
      face(
        arch(i, 0.957, -0.04),
        arch(i + 1, 0.957, -0.04),
        arch(i + 1, 0.957, 1.78),
        arch(i, 0.957, 1.78),
        tunnelWall,
      );
      face(arch(i, 0.957, 1.78), arch(i + 1, 0.957, 1.78), p(0, 0.57, 1.78), p(0, 0.57, 1.78), dark);
    }
    rect(-0.963, 0.963, -0.01, 0.571, 1.78, dark);
    rect(-1.71, 1.71, ground - y, -0.044, -0.045, rock);
    face(p(-0.96, 0, 0), p(0.96, 0, 0), p(0.96, 0, 1.8), p(-0.96, 0, 1.8), tunnelWall);
    for (const side of [-1, 1]) {
      const edge = (u: number, h: number, d: number) => p(side * u, h, d);
      rect(side * 0.958, side * 1.32, -0.046, 0.57, -0.04, concrete);
      rect(side * 0.953, side * 0.991, -0.006, 0.574, -0.052, amber);
      face(
        edge(0.957, 0, -0.04),
        edge(0.957, 0.57, -0.04),
        edge(0.957, 0.57, 1.78),
        edge(0.957, 0, 1.78),
        tunnelWall,
      );
      face(
        edge(1.32, 0.57, -0.04),
        edge(1.32, 0.57, 3.55),
        edge(1.32, ground - y, 3.55),
        edge(1.32, ground - y, -0.04),
        rock,
      );
      face(
        edge(1.287, 0.54, -0.045),
        edge(1.97, 0.12, -0.54),
        edge(1.97, ground - y, -0.54),
        edge(1.287, ground - y, -0.045),
        ash,
      );
      for (const d of [0.14, 0.74, 1.34]) {
        rect(side * 0.65, side * 0.8, 0.914, 0.973, d, signal);
        face(
          edge(0.79, 0.04, d - 0.14),
          edge(0.835, 0.04, d - 0.14),
          edge(0.835, 0.04, d + 0.39),
          edge(0.79, 0.04, d + 0.39),
          amber,
        );
      }
    }
    face(p(-0.021, 0.012, 0), p(0.021, 0.012, 0), p(0.021, 0.012, 1.78), p(-0.021, 0.012, 1.78), amber);
  }
  function build() {
    tunnel(-1);
    tunnel(1);
    for (const z of bridges) bridge(z);
    for (const { x, z, back, front } of banks) {
      block(x, ground, z + (front - back) / 2, 0.94, 0.092, back + front, asphalt);
      for (let offset = -back + 0.26; offset < front - 0.18; offset += 0.56) {
        if (Math.abs(offset) > 0.61) block(x, ground + 0.093, z + offset, 0.033, 0.014, 0.28, cream);
      }
      for (let n = -3; n <= 3; n++)
        block(x - Math.sign(x) * 0.64, ground + 0.115, z + n * 0.097, 0.159, 0.013, 0.042, pearl);
    }
    const point = (x: number): P => [x, expressY(x), expressZ(x)];
    for (let i = -2 * portalX; i < 2 * portalX; i++) {
      const x = i * 0.5,
        a = point(x),
        b = point(x + 0.5);
      section(a, b, 0.78, 0.33, true);
      for (const s of [-1, 1]) {
        if (rand() > 0.76) {
          const [cx, cy, cz] = point(x + 0.18);
          const lane = cz + s * (0.19 + rand() * 0.36);
          block(cx, cy, lane, 0.32, 0.125, 0.16, rand() > 0.55 ? pearl : teal);
          block(cx + s * 0.159, cy + 0.03, lane, 0.04, 0.07, 0.17, s === 1 ? ruby : cream);
        }
      }
      if (i % 6 === 0) {
        const [, y, z] = a;
        block(x, ground, z, 0.32, y - ground - 0.27, 0.72, ash);
        block(x, y - 0.52, z, 0.54, 0.29, 1.48, steel);
        block(x, y, z, 0.047, 0.52, 0.047, steel);
        block(x, y + 0.49, z, 0.074, 0.05, 0.46, amber);
      }
    }
  }
  return { reserved, build };
}
