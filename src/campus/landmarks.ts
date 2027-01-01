import * as T from 'three';

export type P = [number, number, number];
export type Tone = [T.Color, T.Color];
export function tone(day: string, night: string): Tone {
  return [new T.Color(day), new T.Color(night)];
}
export function mix(a: Tone, b: Tone, t: number): Tone {
  return [a[0].clone().lerp(b[0], t), a[1].clone().lerp(b[1], t)];
}

// Emit directly into the city's day and night vertex buffers.
export type CityPainter = {
  // Optional upper colour lets a curtain wall reflect the sky without extra materials.
  face: (a: P, b: P, c: P, d: P, colour: Tone, upper?: Tone) => void;
  block: (x: number, y: number, z: number, w: number, h: number, d: number, colour: Tone) => void;
  line: (x: number, y: number, x2: number, y2: number, z: number, r: number, colour: Tone) => void;
};

export function grandHotel({ face, block }: CityPainter, x: number, base: number, z: number) {
  const red = tone('#c62c29', '#e54327'),
    lacquer = tone('#85232a', '#9f271d'),
    shadow = tone('#47222c', '#311a29'),
    green = tone('#255356', '#154047'),
    rail = tone('#f5d8aa', '#ffb967'),
    glazed = tone('#eea531', '#e48524'),
    gold = tone('#ffe082', '#ffdc84'),
    tiles = tone('#d88327', '#d77326'),
    window = tone('#262e38', '#341c28'),
    lit = tone('#69453a', '#ffad54');
  const front = 3.66,
    side = 1.57,
    floor = 0.355,
    height = floor * 9,
    top = base + height;
  block(x, base, z, front * 2 - 0.16, height, side * 2 - 0.16, shadow);

  // Model both side galleries. The end bays remain visible from the stairs.
  for (const wall of [-1, 0, 1]) {
    const span = wall ? side : front,
      bays = wall ? 7 : 17,
      step = (span * 2) / bays;
    const point = (u: number, h: number, depth: number): P =>
      wall ? [x + wall * (front + depth), base + h, z + u] : [x + u, base + h, z - side - depth];
    const band = (l: number, r: number, a: number, b: number, d: number, c: Tone) =>
      face(point(l, a, d), point(r, a, d), point(r, b, d), point(l, b, d), c);
    for (let j = 0; j < 9; j++) {
      const y = j * floor;
      band(-span, span, y, y + floor, 0, wall ? lacquer : red);
      band(-span, span, y + 0.011, y + 0.061, 0.024, rail);
      band(-span, span, y + 0.06, y + 0.082, 0.022, lacquer);
      for (let k = 0; k < bays; k++) {
        const u = -span + (k + 0.5) * step;
        const w = step * 0.38,
          lintel = y + floor * 0.68;
        const glass = (k * 7 + j * 2 + wall * 3 + 15) % 11 < 3 ? lit : window;
        band(u - w, u + w, y + 0.09, lintel, 0.012, glass);
        face(
          point(u - w, lintel, 0.012),
          point(u - w * 0.59, lintel + 0.048, 0.012),
          point(u + w * 0.59, lintel + 0.048, 0.012),
          point(u + w, lintel, 0.012),
          glass,
        );
      }
      if (!wall) {
        band(-0.43, 0.43, y + 0.045, y + floor, 0.029, shadow);
        band(-0.44, 0.44, y + 0.058, y + 0.129, 0.034, lacquer);
      }
    }
    for (let i = 0; i <= bays; i++) {
      const u = -span + i * step;
      band(u - 0.037, u + 0.037, 0, height, 0.042, wall ? red : lacquer);
      band(u - 0.024, u + 0.009, 0, height, 0.046, red);
    }
    band(-span, span, height - 0.1, height, 0.06, green);
  }

  // Curved tile courses taper to the hip. Uplift is concentrated at the
  // corners, and the dark soffit projects below the gold fascia.
  function roof(y: number, w: number, d: number, peak: number, topW: number, topD: number, upper: boolean) {
    const ring = (t: number, axis: number, position: number, lift = 0): P => {
      const a = w + (topW - w) * (upper ? Math.min(1, t / 0.4) : t),
        b = d + (topD - d) * t;
      const u = axis < 2 ? position : axis === 2 ? -1 : 1;
      const v = axis < 2 ? (axis === 0 ? -1 : 1) : position;
      const curve = Math.abs(u * v) ** 6;
      const h = peak * (0.32 * t + 0.68 * t * t) + curve * (0.228 * (1 - t) + 0.058 * t);
      return [x + u * a, y + h + lift, z + v * b];
    };
    for (let axis = 0; axis < 4; axis++) {
      const steps = axis < 2 ? 24 : 12;
      for (let i = 0; i < steps; i++) {
        const u = (2 * i) / steps - 1,
          v = (2 * (i + 1)) / steps - 1;
        const pt = (t: number, dy = 0) => ring(t, axis, u, dy);
        const next = (t: number, dy = 0) => ring(t, axis, v, dy);
        for (let j = 0; j < 5; j++) {
          const a = j / 5,
            b = (j + 1) / 5;
          const sun = axis < 2 ? glazed : tiles;
          const shade = mix(sun, gold, upper ? 0.46 - j * 0.105 : 0.32 - j * 0.071);
          face(pt(a), next(a), next(b), pt(b), shade, mix(shade, tiles, 0.22));
        }
        // Raised tile ribs meet the curved hip on both cornices.
        if (upper && axis === 0) {
          const rib = (t: number) => ring(t, axis, u + 0.009, 0.009);
          for (let j = 0; j < 5; j++) {
            const a = j / 5,
              b = (j + 1) / 5;
            face(pt(a, 0.009), rib(a), rib(b), pt(b, 0.009), mix(tiles, gold, 0.16));
          }
        }
        face(pt(0), next(0), next(0, -0.056), pt(0, -0.056), gold);
        face(pt(0, -0.056), next(0, -0.056), next(0, -0.12), pt(0, -0.12), lacquer);
        face(
          pt(0, -0.12),
          next(0, -0.12),
          next(0.49, -0.24 - peak * 0.41),
          pt(0.49, -0.24 - peak * 0.41),
          shadow,
        );
      }
    }
  }
  block(x, top - 0.11, z, 7.53, 0.19, 3.24, shadow);
  roof(top + 0.09, 4.64, 2.08, 0.36, 3.35, 1.31, false);
  block(x, top + 0.425, z, 6.92, 0.47, 2.72, shadow);
  block(x, top + 0.49, z, 6.99, 0.064, 2.79, green);
  for (let i = -13; i <= 13; i++) block(x + i * 0.25, top + 0.54, z - 1.38, 0.046, 0.22, 0.068, red);
  // Main roof with a recessed triangular gable at each end.
  const spring = top + 0.91,
    peak = 1.26;
  roof(spring, 4.37, 1.98, peak, 3.12, 0.036, true);
  block(x, spring + peak - 0.036, z, 6.38, 0.104, 0.11, tiles);
  block(x, spring + peak + 0.068, z, 6.41, 0.046, 0.125, gold);
  for (const sign of [-1, 1]) {
    const end = x + sign * 3.12;
    const cap: P = [end + sign * 0.233, spring + peak + 0.245, z];
    face(
      [end - sign * 0.13, spring + peak - 0.02, z - 0.048],
      [end, spring + peak + 0.06, z - 0.048],
      cap,
      [end + sign * 0.151, spring + peak + 0.017, z - 0.048],
      gold,
    );
    for (let j = 0; j < 3; j++) {
      const xx = x + sign * (3.14 + j * 0.017),
        w = 1.12 - j * 0.214,
        yy = spring + 0.27 + j * 0.06;
      const tip: P = [xx, spring + peak - 0.03 - j * 0.16, z];
      face([xx, yy, z - w], tip, tip, [xx, yy, z + w], [lacquer, green, gold][j]);
    }
  }
}

export function shinKong({ face, block, line }: CityPainter, x: number, base: number, z: number) {
  const rose = tone('#bc9189', '#73506b'),
    copper = tone('#9c756f', '#563b5d'),
    ivory = tone('#efdbbc', '#cfa275'),
    glazing = tone('#86a6af', '#254867'),
    navy = tone('#435267', '#17243e'),
    gold = tone('#ffe2a4', '#ffd37a'),
    light = tone('#c6d5d7', '#a3d2e4');
  const shaft = base + 8.14;
  block(x, base, z, 2.37, 8.14, 2.12, rose);
  block(x, base, z - 1.073, 1.89, 8.22, 0.149, ivory);
  for (const s of [-1, 1]) {
    block(x + s * 1.038, base, z - 1.061, 0.099, 8.15, 0.147, copper);
    for (const k of [0.47, 0.922]) block(x + s * k, base, z - 1.179, 0.037, 8.14, 0.055, rose);
  }
  for (let row = 0; row < 29; row++) {
    const y = base + 0.064 + row * 0.278;
    const band = row % 6 === 2 ? light : mix(navy, glazing, 0.42 + row * 0.016);
    line(x - 0.914, y, x + 0.914, y, z - 1.154, 0.076, band);
    const start = -0.9 + ((row * 11) % 7) * 0.228;
    if (row % 3 !== 1) line(x + start, y, x + start + 0.185, y, z - 1.166, 0.065, row % 4 ? light : gold);
    for (const s of [-1, 1]) {
      const xx = x + s * 1.192;
      face(
        [xx, y - 0.06, z - 1.06],
        [xx, y + 0.06, z - 1.06],
        [xx, y + 0.06, z + 0.975],
        [xx, y - 0.06, z + 0.975],
        navy,
      );
      line(x + s * 0.967, y, x + s * 1.166, y, z - 1.067, 0.041, copper);
    }
    if (row % 3 !== 0) {
      const left = x - 0.87 + ((row * 7) % 11) * 0.128;
      line(left, y, left + 0.244, y, z - 1.167, 0.042, gold);
    }
  }
  block(x, base, z, 3.25, 1.07, 2.94, copper);
  block(x, base + 1.07, z, 2.84, 0.52, 2.55, ivory);
  // Recessed strip between the two pink stepped shoulders.
  block(x, shaft, z, 0.54, 2.38, 0.96, navy);
  for (const s of [-1, 1]) {
    for (const [level, w, h, d] of [
      [0, 1.078, 0.94, 2.08],
      [0.94, 0.793, 0.59, 1.78],
      [1.53, 0.488, 0.84, 1.23],
    ]) {
      const cx = x + s * (0.084 + w / 2);
      block(cx, shaft + level, z, w, h, d, rose);
      for (let k = 1; k < 5; k++)
        line(
          cx - w * 0.5,
          shaft + level + (k * h) / 5,
          cx + w * 0.5,
          shaft + level + (k * h) / 5,
          z - d * 0.5 - 0.012,
          0.015,
          copper,
        );
      block(cx, shaft + level + h - 0.045, z, w + 0.04, 0.055, d + 0.054, gold);
    }
    block(x + s * 0.677, shaft + 1.08, z - 0.92, 0.582, 0.08, 0.264, ivory);
  }
  for (let i = 0; i < 3; i++) {
    const y = shaft + i * 0.32,
      w = 1.67 - 0.39 * i;
    block(x, y, z - 1.07, w, 0.32, 0.207, ivory);
    line(x - w * 0.46, y + 0.135, x + w * 0.46, y + 0.135, z - 1.184, 0.073, glazing);
  }
  for (const s of [-1, 1])
    line(x - 0.32, shaft + 0.804 + s * 0.17, x + 0.32, shaft + 0.804 - s * 0.17, z - 1.202, 0.018, gold);
  const cap = shaft + 2.394;
  for (const sign of [-1, 1]) {
    const apex: P = [x, cap + 0.44, z];
    face([x - 0.41, cap, z + sign * 0.41], [x + 0.41, cap, z + sign * 0.41], apex, apex, ivory);
    face([x + sign * 0.41, cap, z + 0.41], [x + sign * 0.41, cap, z - 0.41], apex, apex, copper);
  }
  for (let k = 0; k < 4; k++) block(x, cap + 0.44 + k * 0.068, z, 0.18, 0.03, 0.18, gold);
  return cap + 0.44;
}
