import * as T from 'three';
import { district } from './district';
import { sunlight } from './lighting';
import { airportZone, songshan } from './songshan';
import { airliner } from './flight';
import { grandHotel, shinKong, mix, tone, type Tone, type P } from './landmarks';
import { expressZ, roads, portalX } from './viaducts';
import { taipei101, nanShanPlaza, skyTaipei, fubonTower } from './xinyi';
import { newYearLights } from './newYearLights';

function random(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

// Equirectangular dome. Only draw the sky texture on a lighting change.
// The seam is above the tree line at the side of the campus.
function skydome() {
  const canvas = document.createElement('canvas');
  canvas.width = 3072;
  canvas.height = 624;
  const c = canvas.getContext('2d')!;
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = T.RepeatWrapping;
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  const geo = new T.SphereGeometry(66, 56, 32);
  const uv = geo.attributes.uv;
  const unit = canvas.width / (2 * Math.PI);
  const horizon = 420;
  for (let i = 0; i < uv.count; i++)
    uv.setY(i, 1 - (horizon + (0.5 - uv.getY(i)) * Math.PI * unit) / canvas.height);
  const dome = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ map: texture, fog: false, side: T.BackSide, depthWrite: false }),
  );
  dome.name = 'Sky';
  dome.frustumCulled = false;
  // Keep the sky behind even the outer ridges on ultrawide displays.
  dome.renderOrder = -1;
  dome.onBeforeRender = (_renderer, _scene, camera) => dome.matrixWorld.copyPosition(camera.matrixWorld);
  function disk(x: number, y: number, r: number, fill: string | CanvasGradient) {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, 2 * Math.PI);
    c.fill();
  }
  function draw(hour: number) {
    const { warm, dark, high } = sunlight(hour);
    const dawn = hour < 12;
    const tint = (noon: string, dusk: string, midnight: string) =>
      '#' +
      new T.Color(noon)
        .lerp(new T.Color(dusk), warm + dark)
        .lerp(new T.Color(midnight), dark)
        .getHexString();
    const rand = random(421);
    const sky = c.createLinearGradient(0, 0, 0, 545);
    const shades = [
      tint('#2989d9', '#443a80', '#091432'),
      tint('#52b7f4', dawn ? '#9687c0' : '#875f9d', '#10214c'),
      tint('#9ad7fa', dawn ? '#ffb6a0' : '#ff9167', '#2a487d'),
      tint('#fff2db', dawn ? '#fff4c9' : '#ffda82', '#827395'),
      tint('#ffcf95', '#ff904a', '#fac498'),
    ];
    [0.05, 0.38, 0.64, 0.798, 1].forEach((t, i) => sky.addColorStop(t, shades[i]));
    c.fillStyle = sky;
    c.fillRect(0, 0, canvas.width, canvas.height);
    if (dark > 0) {
      for (let i = 0; i < 2950; i++) {
        const x = rand() * canvas.width,
          y = rand() * (horizon - 29);
        const r = 0.43 + rand() ** 5 * 1.46;
        c.globalAlpha = dark * (0.36 + 0.64 * rand()) * Math.min(1, (horizon - y - 20) / 75);
        disk(x, y, r, i % 4 ? '#fff8d7' : '#defaff');
        if (i % 31 === 0) {
          c.fillStyle = '#e4f5ff';
          c.fillRect(x - 3.2, y - 0.38, 6.4, 0.76);
          c.fillRect(x - 0.38, y - 3.2, 0.76, 6.4);
        }
      }
      c.globalAlpha = dark;
      const x = canvas.width / 4 - 49,
        y = horizon - 70;
      const halo = c.createRadialGradient(x, y, 13, x, y, 96);
      halo.addColorStop(0, '#fff5cbb5');
      halo.addColorStop(0.35, '#ffe6b63e');
      halo.addColorStop(1, '#ffedcf00');
      disk(x, y, 96, halo);
      disk(x, y, 22, '#fff6d9');
      for (const [dx, dy, r] of [
        [-11, -6, 5],
        [-5, -10, 3],
        [9, 7, 6],
        [13, -3, 2],
        [-7, 11, 2],
      ])
        disk(x + dx, y + dy, r, '#f2e4c3aa');
    }
    c.globalAlpha = 1;
    if (dark < 1) {
      c.globalAlpha = 1 - dark;
      const noon = high ** 3;
      const r = 17 + noon * 10;
      const x = canvas.width / 4 - 106 * Math.sin(((hour - 12) * Math.PI) / 12);
      const y =
        horizon -
        42 -
        79 * high -
        16 * Math.sin(high * Math.PI) ** 0.65 +
        Math.max(0, Math.abs(hour - 12) - 6) * 65;
      const glow = c.createRadialGradient(x, y, r * 0.65, x, y, r * (5.3 + warm * 2.4));
      glow.addColorStop(0, '#fff9dbe8');
      glow.addColorStop(0.26, warm > 0.35 ? '#ffcd74ab' : '#fefbd476');
      glow.addColorStop(1, '#ffca7600');
      disk(x, y, r * (5.3 + warm * 2.4), glow);
      disk(x, y, r, tint('#fffef2', '#fffbbe', '#ff8868'));
      // Soft scalloped silhouettes with a cool underside and ivory rim.
      function cloud(x: number, y: number, s: number) {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        const g = c.createLinearGradient(0, -34, 0, 8);
        g.addColorStop(0, tint('#ffffff', '#ffe4ae', '#a38fc5'));
        g.addColorStop(0.72, tint('#f5fbff', '#ef997d', '#574585'));
        g.addColorStop(1, tint('#cee7fc', '#a66479', '#2c3458'));
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(-75, 0);
        c.bezierCurveTo(-74, -7, -67, -10, -55, -10);
        c.bezierCurveTo(-49, -21, -40, -22, -32, -20);
        c.bezierCurveTo(-21, -51, 10, -49, 19, -23);
        c.bezierCurveTo(33, -31, 47, -20, 49, -11);
        c.bezierCurveTo(66, -13, 78, -5, 79, 0);
        c.bezierCurveTo(61, 10, -71, 8, -75, 0);
        c.fill();
        c.restore();
      }
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 16; i++) {
          const x = 192 * i + 28 + rand() * 105;
          const y = horizon - 25 - j * 84 - rand() * 36;
          const s = 0.38 + 0.23 * j + rand() * 0.38;
          // Keep a clear band for the solar arc.
          if (Math.abs(x - canvas.width / 4) < 174 && y > horizon - 173) continue;
          for (const v of [x, x - canvas.width, x + canvas.width]) cloud(v, y, s);
        }
    }
    c.globalAlpha = 1;
    texture.needsUpdate = true;
  }
  return { dome, draw };
}

// Local Date.getDay() starts on Sunday. The time slider only changes the sky.
const crownColors = ['#c353ff', '#ff3441', '#ff8720', '#ffdf36', '#32ed89', '#319fff', '#6154ff'];

function towerLights(x: number, z: number, tips: P[]) {
  // The crown and all the spire lights share one falloff texture.
  const tile = document.createElement('canvas');
  tile.width = tile.height = 64;
  const ctx = tile.getContext('2d')!;
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, '#fff');
  glow.addColorStop(0.17, '#ffffffca');
  glow.addColorStop(0.46, '#ffffff49');
  glow.addColorStop(1, '#ffffff00');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  const map = new T.CanvasTexture(tile);
  const glowOptions = {
    map,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    fog: false,
  } as const;
  const crown = new T.Sprite(new T.SpriteMaterial({ ...glowOptions, opacity: 0.64 }));
  crown.position.set(x, 3.33, z - 0.49);
  crown.scale.set(2.04, 1.31, 1);
  crown.layers.enable(1);

  // One draw for all rooftop markers. Animate only their alpha values, keeping
  // the much larger building colour buffer and the daytime scene untouched.
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(tips.flat(), 3));
  const rgba = new T.BufferAttribute(new Float32Array(tips.length * 4).fill(1), 4);
  geometry.setAttribute('color', rgba.setUsage(T.DynamicDrawUsage));
  const beacons = new T.Points(
    geometry,
    new T.PointsMaterial({
      ...glowOptions,
      color: '#ff3024',
      vertexColors: true,
      size: 1.54,
    }),
  );
  beacons.layers.enable(1);
  crown.visible = beacons.visible = false;
  function blink(seconds: number, reduced: boolean) {
    for (let i = 0; i < tips.length; i++) {
      // Keep 101's original 1.65 s pulse. Neighbouring lights have independent phases.
      const phase = 2 * Math.PI * (seconds / (1.65 + i * 0.09) + i * 0.37);
      const level = reduced ? 1 : (0.5 + 0.5 * Math.cos(phase)) ** (i === 0 ? 4 : 2);
      rgba.setW(i, level);
    }
    rgba.needsUpdate = true;
  }
  const strength = (i: number) => (beacons.visible ? rgba.getW(i) : 0);
  return { crown, beacons, blink, strength, map };
}

// A miniature river valley below the terrace. Geometry is static. All buildings,
// roads, cables and water share one draw, swapping vertex colours at dusk.
function valley() {
  const rand = random(613);
  const positions: number[] = [],
    day: number[] = [],
    night: number[] = [],
    index: number[] = [];
  function face(a: P, b: P, c: P, d: P, color: Tone, upper = color) {
    const n = positions.length / 3;
    positions.push(...a, ...b, ...c, ...d);
    for (let j = 0; j < 4; j++) {
      const t = j < 2 ? color : upper;
      day.push(t[0].r, t[0].g, t[0].b);
      night.push(t[1].r, t[1].g, t[1].b);
    }
    index.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  const mist = tone('#b7d8e1', '#494c77');
  const ash = tone('#7993aa', '#0b142e');
  const pearl = tone('#fff8dd', '#8091b2');
  const amber = tone('#fff1c6', '#ffd385');
  const ruby = tone('#df5241', '#ff8b61');
  const steel = tone('#dbe7e9', '#678aba');
  const teal = tone('#57999f', '#217388');
  const water = tone('#50b7c9', '#195681');
  const park = tone('#69a681', '#163244');
  const road = tone('#afbdc0', '#273355');
  const ground = -9.6;
  function flat(x: number, y: number, z: number, w: number, d: number, t: Tone) {
    face(
      [x - w / 2, y, z - d / 2],
      [x + w / 2, y, z - d / 2],
      [x + w / 2, y, z + d / 2],
      [x - w / 2, y, z + d / 2],
      t,
    );
  }
  function block(x: number, y: number, z: number, w: number, h: number, d: number, t: Tone) {
    const a = x - w / 2,
      b = x + w / 2,
      f = z - d / 2,
      k = z + d / 2;
    const top = y + h;
    face([a, y, f], [b, y, f], [b, top, f], [a, top, f], t);
    for (const u of [a, b]) {
      face([u, y, f], [u, y, k], [u, top, k], [u, top, f], u === a ? mix(t, ash, 0.59) : mix(t, pearl, 0.26));
    }
    flat(x, top, z, w, d, mix(t, pearl, 0.47));
  }
  function line(x1: number, y1: number, x2: number, y2: number, z: number, w: number, color: Tone) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const dx = ((y2 - y1) * w) / len,
      dy = ((x1 - x2) * w) / len;
    face([x1 - dx, y1 - dy, z], [x1 + dx, y1 + dy, z], [x2 + dx, y2 + dy, z], [x2 - dx, y2 - dy, z], color);
  }
  // Layer the broad Datun ridgeline, the Qixing double summit and low,
  // round Shamao foothills. Use continuous slopes instead of a cutout skyline.
  const peak = (x: number, c: number, r: number) => Math.exp(-(((x - c) / r) ** 2));
  const ridge = (x: number, layer: number) => {
    const side = Math.abs(x);
    const outer = Math.min(1, side / 53);
    const ripple = 0.21 * Math.sin(0.85 * x + layer) + 0.105 * Math.sin(1.76 * x) + 0.08 * Math.cos(2.35 * x);
    const distant =
      4 +
      2.4 * peak(x, 40, 15) +
      4.25 * peak(x, 22, 11) +
      2.65 * peak(x, 14, 7) +
      6.12 * peak(x, -17.6, 7.5) +
      2.55 * peak(x, -24, 3.36) +
      1.2 * peak(x, -37, 11);
    const middle =
      1.56 +
      3.54 * peak(x, 32, 15) +
      2.52 * peak(x, 13, 8.24) +
      1.52 * peak(x, 8, 6) +
      3.4 * peak(x, -23, 13) +
      2.2 * peak(x, -38, 7);
    const near =
      -1.15 +
      2.81 * peak(x, 27, 11) +
      1.58 * peak(x, 11, 8) +
      3.88 * peak(x, -12, 5.68) +
      1.85 * peak(x, -36, 13);
    return (
      [distant, middle, near][layer] +
      ripple +
      outer * (1.36 + 1.03 * Math.sin(x * 0.176 + layer) + 0.59 * Math.sin(x * 0.42))
    );
  };
  for (let layer = 0; layer < 3; layer++) {
    const mountain = [tone('#98b9cd', '#465684'), tone('#659bab', '#2a4269'), tone('#4c8985', '#162f50')][
      layer
    ];
    const foot = mix(mountain, mist, 0.36);
    // Bend the outer ridges around both sides of the overlook. The return
    // slopes disappear below the plateau instead of ending on a vertical edge.
    const section = (u: number): P => {
      const run = Math.max(0, Math.abs(u) - 39);
      const a = (Math.PI * run) / 118;
      const x = run ? Math.sign(u) * (39 + (34 - layer * 5) * Math.sin(a)) : u;
      const z = 80 - 4 * layer - (49 - 2 * layer) * (1 - Math.cos(a));
      const fade = T.MathUtils.smoothstep(run, 79, 117);
      return [x, T.MathUtils.lerp(ridge(u, layer), ground - 1, fade), z];
    };
    let prev = section(-157);
    for (let i = -312; i <= 314; i += Math.abs(i) < 90 ? 1 : 2) {
      const current = section(i * 0.5);
      face([prev[0], ground - 1, prev[2]], prev, current, [current[0], ground - 1, current[2]], mountain);
      // Atmospheric light softens the base; keep the peaks distinct.
      for (const j of [day, night]) {
        const t = foot[j === day ? 0 : 1];
        t.toArray(j, j.length - 12);
        t.toArray(j, j.length - 3);
      }
      prev = current;
    }
  }
  // The last bend disappears behind the gondola ridge, beyond both bridges.
  const center = (z: number) =>
    3.9 * Math.sin((z - 43) * 0.224) - 0.041 * (z - 43) - 8.7 * T.MathUtils.smoothstep(z, 65, 72);
  const width = (z: number) => 3.34 - 0.024 * (z - 40);
  // Extend the floor beneath all three ridges, including the side slopes.
  flat(0, ground, 32, 154, 108, park);
  for (let i = 0; i < 110; i++) {
    const z = 18 + i * 0.5;
    const ribbon = (offset: number, w: number, y: number, color: Tone) => {
      const a = center(z) + offset,
        b = center(z + 0.5) + offset;
      face([a - w, y, z], [a + w, y, z], [b + w, y, z + 0.5], [b - w, y, z + 0.5], color);
    };
    const r = width(z);
    ribbon(0, r, ground + 0.09, mix(water, mist, 0.006 * i));
    for (const s of [-1, 1]) {
      ribbon(s * (r + 0.49), 0.31, ground + 0.13, road);
      ribbon(s * (r + 0.5), 0.033, ground + 0.14, amber);
      if (rand() < 0.6)
        flat(center(z) + s * (r + 0.66), ground + 0.16, z, 0.067, 0.26, rand() > 0.45 ? ruby : pearl);
    }
    for (let j = 0; j < 4; j++) {
      const x = center(z) + (rand() - 0.5) * r * 1.78;
      flat(
        x,
        ground + 0.1,
        z,
        0.09 + 0.46 * rand(),
        0.038 + rand() * 0.076,
        mix(water, j === 0 ? amber : pearl, rand() * 0.44),
      );
    }
  }
  const fronts = [
    tone('#dfd8c9', '#233358'),
    tone('#91aec1', '#253954'),
    tone('#71a5b7', '#172544'),
    tone('#c5c2bc', '#3b4164'),
    tone('#ebd0b7', '#28365d'),
  ];
  const lamps = [amber, tone('#a0b7c0', '#fee2b5'), tone('#7492ae', '#90d4ed'), tone('#6895ae', '#ffc181')];
  const tx = 6.88,
    tz = 55.62;
  const nanShan = [-4.48, 50.3],
    skyTower = [2.8, 60.78],
    fubon = [-9.15, 54.6];
  const shinKongSite: [number, number] = [9.95, tz];
  const sites = [[tx, tz], nanShan, skyTower, fubon, shinKongSite];
  const painter = { face, block, line };
  const routes = roads(painter, ground, center, random(434));
  const harbour = (x: number, z: number) => x > 19 && z > 40 && z < 61;
  const wheelX = -13.65,
    wheelZ = 42;
  const hotelX = 14.75,
    hotelZ = 48;
  // A low second skyline on the distant bank, in the narrow strip between
  // the runway and the first ridge. Keep the approach and hotel vista open.
  const distantBlocks = random(174);
  const hazyGlass = tone('#87adbd', '#293c60');
  const hazyWindows = [tone('#a5c3ca', '#8ba3c8'), tone('#dee6dd', '#d5a979')];
  for (const z of [69.62, 70.67, 71.6]) {
    for (let x = -8.34; x < 8.15; x += 0.59 + distantBlocks() * 0.44) {
      if (Math.abs(x - center(z - 0.3)) < width(z) + 1.27) continue;
      const w = 0.41 + distantBlocks() * 0.16;
      const h = 0.67 + distantBlocks() ** 2 * 2.89 + (z - 69.62) * 0.56;
      const glass = mix(hazyGlass, mist, 0.17 + distantBlocks() * 0.62);
      block(x, ground, z, w, h, 0.59, glass);
      if (distantBlocks() > 0.38) block(x + 0.05, ground + h, z, w * 0.66, 0.29, 0.46, glass);
      for (let j = 0; j < 5; j++) {
        const y = ground + h - 0.19 - j * 0.29;
        if (y < ground || distantBlocks() < 0.37) continue;
        const a = x + (distantBlocks() - 0.8) * w * 0.56;
        line(
          a,
          y,
          Math.min(x + w * 0.46, a + 0.11 + distantBlocks() * 0.16),
          y,
          z - 0.31,
          0.04,
          hazyWindows[j % 2],
        );
      }
    }
  }
  // The central stand-ins occupy the tail of the index buffer. Preserve
  // their random calls and vertex offsets so outlying blocks and 101 stay put.
  const fallback: number[] = [];
  for (let row = 0; row < 24; row++) {
    const z = 21 + row * 2.1;
    const haze = Math.max(0, (z - 32) / 65);
    for (let col = -Math.floor((z - 14) * 0.68); col <= Math.floor((z - 14) * 0.68); col++) {
      const x = col * 2.05 + 0.36 * rand();
      if (
        Math.abs(center(z) - x) < width(z) + 2.05 ||
        harbour(x, z) ||
        airportZone(x, z) ||
        (z > 60 && x < -6) ||
        routes.reserved(x, z) ||
        (Math.abs(x - wheelX) < 4.72 && Math.abs(z - wheelZ) < 2.46) ||
        (Math.abs(x - hotelX) < 5.42 && Math.abs(z - hotelZ) < 3.45) ||
        sites.some(([a, b]) => Math.abs(x - a) < 2.12 && Math.abs(z - b) < 2.05)
      )
        continue;
      const w = 0.82 + rand() * 0.92,
        d = 0.82 + rand() * 0.84;
      const avenue = x / (z - 16.8);
      const clearView =
        (z < wheelZ && avenue < -0.35 && avenue > -0.77) ||
        (z < tz && avenue > 0.191 && avenue < 0.72) ||
        (z < 42 && avenue > 0.64);
      const h = Math.min(
        clearView ? 1.74 : 8,
        (0.75 + rand() * 2.1 + rand() ** 3 * 5.5) * Math.min(1, (z - 17) / 21),
      );
      const paint = mix(fronts[Math.floor(rand() * fronts.length)], mist, haze);
      const start = index.length;
      flat(x, ground + 0.05, z, 1.92, 1.97, road);
      flat(x - 0.1, ground + 0.07, z + 0.08, w + 0.15, d + 0.15, ash);
      block(x, ground, z, w, h, d, paint);
      if (rand() < 0.7) block(x + w * 0.11, ground + h, z, w * 0.49, 0.23, d * 0.42, paint);
      if (rand() < 0.19) flat(x, ground + h + 0.018, z - 0.32 * d, w * 0.76, 0.068, amber);
      const rows = Math.floor(h / 0.41),
        cols = rand() < 0.5 ? 3 : 4;
      const shade = mix(ash, paint, 0.49);
      for (let j = 0; j < rows; j++) {
        const y = ground + h - 0.29 - j * 0.41;
        const stripe = rand() > 0.88;
        if (stripe) {
          face(
            [x - w * 0.43, y, z - d / 2 - 0.009],
            [x + w * 0.43, y, z - d / 2 - 0.009],
            [x + w * 0.43, y + 0.114, z - d / 2 - 0.009],
            [x - w * 0.43, y + 0.114, z - d / 2 - 0.009],
            rand() > 0.56 ? amber : shade,
          );
        } else
          for (let u = 0; u < cols; u++) {
            if (rand() < 0.37) continue;
            const a = x + w * ((u + 0.19) / cols - 0.5),
              b = a + (w * 0.61) / cols;
            const f = z - d / 2 - 0.012;
            const window = rand() < 0.45 ? shade : lamps[Math.floor(rand() * lamps.length)];
            face([a, y, f], [b, y, f], [b, y + 0.16, f], [a, y + 0.16, f], window);
          }
      }
      if (Math.abs(x) < 19.8 && z < 59.5) fallback.push(...index.splice(start));
    }
  }
  const { crownStart, crownEnd, tip, panels } = taipei101(painter, tx, ground, tz, () => positions.length);
  // Stylised Xinyi landmarks. The river and skyline are composed for a
  // portrait view as well as a wide one; this is not a geographic map.
  const silver = tone('#c5dee5', '#91d5ed');
  const cobalt = tone('#5085a9', '#224679');
  const jade = tone('#48a19b', '#167672');
  const gold = tone('#e6d6aa', '#f9c474');
  const nanShanTip = nanShanPlaza(painter, nanShan[0], ground, nanShan[1]);
  const [sx, sz] = skyTower;
  const [fx, fz] = fubon;
  const skyRoof = skyTaipei(painter, sx, ground, sz);
  const fubonRoof = fubonTower(painter, fx, ground, fz);
  // The markers sit on the masts, slightly forward of the cap for depth testing.
  const tips: P[] = [[tx, tip, tz - 0.13]];
  function mast(x: number, base: number, z: number, height: number) {
    block(x, base - 0.045, z, 0.047, height + 0.045, 0.047, steel);
    block(x, base + height - 0.04, z, 0.086, 0.087, 0.086, ash);
    tips.push([x, base + height, z - 0.08]);
  }
  mast(nanShanTip.x, nanShanTip.y, nanShanTip.z, 0.31);
  mast(sx, skyRoof, sz - 0.54, 0.34);
  mast(fx, fubonRoof, fz - 0.84, 0.33);
  // Both towers have the same datum and depth. Apply a uniform scale
  // to the entire Shin Kong model, including its mast.
  const shinStart = positions.length;
  const spire = shinKong(painter, 0, 0, 0);
  const scale = ((tip - ground) * (244.8 / 508)) / (spire + 0.54);
  for (let i = shinStart; i < positions.length; i += 3) {
    positions[i] = shinKongSite[0] + positions[i] * scale;
    positions[i + 1] = ground + positions[i + 1] * scale;
    positions[i + 2] = shinKongSite[1] + positions[i + 2] * scale;
  }
  mast(shinKongSite[0], ground + spire * scale, shinKongSite[1], 0.54 * scale);
  songshan(painter, ground);
  routes.build();
  const crimson = tone('#bc4937', '#c24b35');
  const honey = tone('#edac44', '#ffc55b');
  const cream = tone('#fff2c6', '#ffefc0');
  const pink = tone('#d75678', '#ff88cb');
  // Lower wooded hills and suburbs flank the highway. Use a separate stream
  // so the skyline, river and lights don't move when adding foreground detail.
  const outskirts = random(728);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const shade = [tone('#598d77', '#1a3c4b'), tone('#619c74', '#1c4251'), tone('#6ba27d', '#204656')][j];
      let last: P, base: P;
      for (let i = 0; i <= 55; i++) {
        const z = -8 + i * 1.38;
        const wave = Math.sin(i * 0.31 + j + side) + 0.42 * Math.sin(i * 0.91);
        const x = side * (51 - j * 5 + wave * 1.6);
        const crest = (0.65 + 0.35 * Math.sin(i * 0.198 + side + j)) * (7 - j * 1.3) + wave * 0.5;
        const pass = 6.4 * Math.exp(-(((z - expressZ(side * portalX)) / 5) ** 2));
        const slope = side > 0 ? 1 - T.MathUtils.smoothstep(z, 56, 61) : 1;
        const shoulder: P = [x, ground + Math.max(crest, pass) * slope, z];
        const foot: P = [x - side * 8, ground - 0.1, z];
        if (i) {
          face(base, last, shoulder, foot, shade);
          face(
            last,
            [last[0] + side * 6, ground, last[2]],
            [x + side * 6, ground, z],
            shoulder,
            mix(shade, ash, 0.32),
          );
        }
        last = shoulder;
        base = foot;
      }
    }
    for (let row = 0; row < 19; row++) {
      const z = 20 + row * 2.12;
      for (let a = 6; a < 35; a += 2.05) {
        const x = side * (a + outskirts() * 0.43);
        if (
          a < (z - 14) * 0.68 + 1.6 ||
          harbour(x, z) ||
          airportZone(x, z) ||
          routes.reserved(x, z) ||
          outskirts() < 0.25
        )
          continue;
        const h = (0.66 + outskirts() ** 2 * 4.6) * Math.min(1, (z - 15) / 13);
        const paint = fronts[Math.floor(outskirts() * fronts.length)];
        block(x, ground, z, 1.34, h, 1.49, paint);
        if (h > 2 && Math.abs(x) < 26) {
          block(x, ground + h, z, 0.92, 0.29, 0.94, paint);
          for (let j = 1; j * 0.52 < h; j++) {
            const a = j % 3 === 1 ? -0.24 : -0.52;
            const y = ground + h - 0.52 * j;
            line(x + a, y, x + 0.48, y, z - 0.756, 0.065, (row + j) % 4 ? steel : amber);
          }
        }
        for (let y = 0.4; y < h - 0.1; y += 0.61) {
          if (outskirts() < 0.43) continue;
          const wall = x - side * 0.68;
          face(
            [wall, ground + y, z - 0.57],
            [wall, ground + y, z + 0.57],
            [wall, ground + y + 0.105, z + 0.57],
            [wall, ground + y + 0.105, z - 0.57],
            outskirts() > 0.5 ? amber : steel,
          );
        }
      }
    }
  }
  // Riverside observation wheel above its shopping arcade.
  const wy = -3.48,
    radius = 3.04;
  const atrium = tone('#3d6979', '#101d39'),
    fascia = tone('#e2c3a5', '#795265'),
    storefront = tone('#82b9c9', '#2c5080');
  // Recessed glass lobby flanked by stepped wings and planted terraces.
  block(wheelX, ground, wheelZ + 0.15, 6.96, 2.47, 2.41, atrium);
  for (let j = 0; j < 4; j++) {
    const x = wheelX + 3.496;
    const y = ground + j * 0.608;
    face(
      [x, y + 0.1, wheelZ - 1.02],
      [x, y + 0.1, wheelZ + 1.28],
      [x, y + 0.46, wheelZ + 1.28],
      [x, y + 0.46, wheelZ - 1.02],
      storefront,
      silver,
    );
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = wheelX + 2.12 * s;
      const y = ground + 0.61 * i;
      const w = 2.78 - i * 0.13;
      const z = wheelZ - 1.49 + i * 0.088;
      block(x, y, z + 0.39, w, 0.59, 0.78, i % 2 ? fascia : steel);
      block(x, y + 0.51, z + 0.38, w + 0.13, 0.1, 1.01, pearl);
      for (let j = -2; j <= 2; j++)
        block(
          x + j * w * 0.189,
          y + 0.103,
          z - 0.018,
          0.166 * w,
          0.319,
          0.049,
          [storefront, gold, atrium, storefront, silver][(j + 2 + i + s * 2 + 5) % 5],
        );
    }
    block(wheelX + 2.06 * s, -7.13, wheelZ - 0.11, 2.09, 0.158, 1.89, park);
    block(wheelX + 2.19 * s, -6.972, wheelZ + 0.26, 1.11, 0.267, 0.85, steel);
    block(wheelX + 2.19 * s, -6.705, wheelZ + 0.26, 1.21, 0.057, 0.96, pearl);
  }
  for (let i = -3; i <= 3; i++) {
    const d = Math.abs(i) * 0.052;
    block(wheelX + i * 0.228, ground, wheelZ - 1.34 + d, 0.203, 2.58 - d, 0.41, i % 2 ? storefront : cobalt);
    block(wheelX + i * 0.228, ground + 2.56 - d, wheelZ - 0.63, 0.228, 0.073, 2.06 - d, silver);
  }
  for (const y of [0.57, 1.19, 1.81]) block(wheelX, ground + y, wheelZ - 1.56, 1.68, 0.069, 0.38, gold);
  block(wheelX, -7.134, wheelZ + 0.53, 3.33, 0.184, 1.44, pearl);
  for (const s of [-1, 1]) line(wheelX, wy, wheelX + 1.22 * s, -6.96, wheelZ - 0.04, 0.095, pearl);
  for (let i = 0; i < 28; i++) {
    const a = (i * Math.PI) / 14,
      b = a + Math.PI / 14;
    const glow = [pink, honey, silver, jade][Math.floor(i / 2) % 4];
    for (const r of [radius, radius - 0.3])
      line(
        wheelX + r * Math.cos(a),
        wy + r * Math.sin(a),
        wheelX + r * Math.cos(b),
        wy + r * Math.sin(b),
        wheelZ,
        0.043,
        glow,
      );
    const x = wheelX + radius * Math.cos(a),
      y = wy + radius * Math.sin(a);
    line(wheelX, wy, x, y, wheelZ + 0.05, 0.016, i % 2 ? pearl : glow);
    block(x, y - 0.174, wheelZ - 0.08, 0.267, 0.226, 0.234, glow);
    block(x, y - 0.098, wheelZ - 0.205, 0.209, 0.087, 0.02, cream);
  }
  block(wheelX - 0.02, wy - 0.23, wheelZ - 0.1, 0.45, 0.45, 0.22, honey);

  // Grand Hotel on a wooded rise. Layered eaves with upturned corners.
  const base = -4.58;
  // A low, irregular tree line hides the cut edges of the plinth.
  const forest = tone('#327562', '#103143');
  function hill(x: number, y: number, z: number, rx: number, ry: number, rz: number, c: Tone) {
    const at = (a: number, h: number, r: number): P => [
      x + Math.cos(a) * rx * r,
      y + h * ry,
      z + Math.sin(a) * rz * r,
    ];
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI) / 5,
        b = ((k + 1) * Math.PI) / 5;
      const v = mix(c, forest, 0.28 + 0.27 * Math.cos(a));
      face(at(a, -1, 0.94), at(b, -1, 0.94), at(b, 0.32, 0.86), at(a, 0.32, 0.86), v);
      face(at(a, 0.32, 0.86), at(b, 0.32, 0.86), at(b, 0.85, 0.5), at(a, 0.85, 0.5), mix(v, park, 0.28));
      face(at(a, 0.85, 0.5), at(b, 0.85, 0.5), at(b, 1, 0), at(a, 1, 0), mix(c, park, 0.54));
    }
  }
  block(hotelX, base - 0.29, hotelZ, 7.78, 0.29, 3.5, park);
  hill(hotelX, -8.62, hotelZ, 7.2, 4, 6.1, forest);
  const foliage = random(413);
  const leaf = tone('#519744', '#226157');
  for (let i = -9; i <= 9; i++) {
    const x = hotelX + i * 0.5;
    hill(
      x,
      base - 0.44,
      hotelZ - 1.95 + foliage() * 0.18,
      0.53 + foliage() * 0.43,
      0.66 + foliage() * 0.6,
      0.74,
      mix(leaf, forest, foliage()),
    );
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++)
      hill(
        hotelX + s * 4.06,
        base - 0.5,
        hotelZ - 1.38 + i * 0.72,
        0.84,
        0.76 + foliage() * 0.94,
        0.97,
        mix(leaf, forest, foliage()),
      );
    const mouth = expressZ(s * portalX);
    // Set the rock face back from the concrete lip and bring the woods
    // forward on either side of the tunnel, clear of its mouth.
    hill(s * (portalX + 5.84), ground + 0.14, mouth, 4.26, 7.12, 6.52, forest);
    hill(s * (portalX - 0.17), ground - 0.49, mouth, 2.64, 2.46, 2.83, mix(forest, park, 0.43));
    hill(s * (portalX + 7.7), ground, mouth - 4.08, 5.58, 5.7, 5.0, mix(forest, park, 0.55));
    for (const edge of [-1, 1])
      for (let i = 0; i < 6; i++) {
        hill(
          s * (portalX - 1.1 + i * 0.82),
          ground - 0.05,
          mouth + edge * (2.69 + foliage() * 0.59),
          1.6,
          2.77 + 0.41 * i + foliage(),
          1.73,
          mix(forest, park, foliage() * 0.7),
        );
      }
  }
  for (let j = 0; j < 3; j++)
    for (let i = -8; i <= 8; i++) {
      const x = hotelX + i * 0.67,
        h = rand() * 0.5 + 0.89;
      hill(
        x,
        base - 1.16 - j * 1.06 - 0.054 * Math.abs(i),
        hotelZ - 1.95 - j * 1.35 + rand() * 0.5,
        1.09,
        h,
        1.16,
        mix(park, forest, rand() * 0.91),
      );
    }
  for (let i = 0; i < 38; i++) {
    const x = rand() * 31 - 15.5;
    const z = expressZ(x) + 1.04;
    const height = 0.43 + rand() * 0.72;
    const shade = mix(park, forest, rand() * 0.96);
    if (Math.abs(x - center(z)) < width(z) + 1.54) continue;
    hill(x, ground + 0.37, z, 0.57, height, 0.59, shade);
  }
  grandHotel(painter, hotelX, base, hotelZ);

  // Maokong gondolas run between two hillside stations behind the city.
  const cableZ = 68.9;
  const towers = [
    [-47, 4.75],
    [-39.8, 4.06],
    [-32.4, 2.99],
    [-25.6, 1.68],
    [-18.75, 0.48],
  ];
  for (const [i, [x, top]] of towers.entries()) {
    const terminus = i === 0 || i === towers.length - 1;
    const level = top - (terminus ? 1.16 : 2.53);
    // Overlapping, broad shoulders form a ridge under the entire line.
    // Flatten each crest enough to carry a platform or a pylon.
    const color = mix(forest, park, 0.13 + i * 0.062);
    hill(x, ground, cableZ + 0.16, terminus ? 8.35 : 9.13, level - ground + 0.17, 4.14, color);
    hill(x + 2.8, ground, cableZ - 0.36, 7.41, level - ground - 1.18, 4.89, mix(color, forest, 0.46));
    if (terminus) block(x, level - 0.96, cableZ, 2.85, 0.69, 1.84, color);
    if (terminus) {
      block(x, level - 0.32, cableZ, 3.06, 0.36, 2.02, ash);
      block(x, level + 0.04, cableZ + 0.09, 2.74, 1.05, 1.62, cobalt);
      for (const s of [-1, 1]) {
        block(x + s * 1.372, level + 0.11, cableZ, 0.042, 1.12, 0.79, tone('#163139', '#091738'));
        block(x + s * 1.33, level + 0.039, cableZ - 0.762, 0.096, 1.28, 0.124, cream);
      }
      for (let k = -3; k <= 3; k++)
        block(x + k * 0.353, level + 0.33, cableZ - 0.741, 0.3, 0.59, 0.063, k % 3 ? steel : amber);
      block(x, level + 1.094, cableZ, 2.77, 0.27, 1.62, cobalt);
      block(x, level + 1.37, cableZ, 3.13, 0.075, 2.09, cream);
      block(x, level + 1.445, cableZ, 3.2, 0.111, 2.15, crimson);
      block(x, level + 1.554, cableZ, 2.87, 0.097, 1.88, crimson);
      continue;
    }
    for (const s of [-1, 1]) line(x + s * 0.42, level - 0.48, x + s * 0.095, top, cableZ, 0.069, ash);
    line(x - 0.53, top, x + 0.53, top, cableZ, 0.1, steel);
    block(x, top + 0.05, cableZ, 0.18, 0.17, 0.18, ruby);
  }
  for (let j = 0; j < towers.length - 1; j++) {
    const [x0, h0] = towers[j],
      [x1, h1] = towers[j + 1];
    const cable = (u: number) => h0 + (h1 - h0) * u - 1.41 * u * (1 - u);
    for (let i = 0; i < 24; i++) {
      const t = i / 24,
        x = x0 + (x1 - x0) * t,
        y = cable(t);
      line(x, y, x + (x1 - x0) / 24, cable(t + 1 / 24), cableZ, 0.033, ash);
      if (i % 8 === 4 && !(j === 0 && i === 4) && !(j === towers.length - 2 && i === 20)) {
        line(x, y, x, y - 0.27, cableZ, 0.047, steel);
        block(x, y - 0.91, cableZ, 0.84, 0.69, 0.51, i === 12 ? honey : ruby);
        block(x, y - 0.726, cableZ - 0.269, 0.746, 0.373, 0.035, cobalt);
        block(x, y - 0.313, cableZ - 0.03, 0.91, 0.097, 0.57, cream);
        block(x, y - 0.713, cableZ - 0.304, 0.036, 0.393, 0.036, steel);
      }
    }
  }
  // Port basin, stacked containers, gantry cranes and a freighter.
  flat(32, ground + 0.12, 50.5, 26, 20.3, water);
  for (let i = 0; i < 150; i++)
    flat(
      19.4 + rand() * 23,
      ground + 0.13,
      41 + rand() * 19,
      0.18 + rand() * 0.64,
      0.077,
      i % 7 ? steel : gold,
    );
  block(31, ground + 0.15, 55.3, 22, 0.52, 4.69, ash);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 25; i++) {
      block(
        20.73 + i * 0.78,
        ground + 0.67,
        54 + j * 0.68,
        0.75,
        0.36 + Math.floor(rand() * 3) * 0.37,
        0.57,
        [jade, ruby, cobalt, honey][i % 4],
      );
    }
  for (let i = 0; i < 3; i++) {
    const x = 21.8 + i * 4.06,
      z = 52.8,
      y = -3.3 + (i % 2) * 0.73;
    for (const s of [-1, 1]) {
      line(x + 0.72 * s, ground + 0.43, x + 0.64 * s, y, z, 0.113, ruby);
      line(x + s * 0.64, y - 0.22, x, y + 1.91, z, 0.087, ruby);
    }
    line(x - 2.3, y, x + 3.72, y, z, 0.119, cream);
    line(x - 2.3, y, x, y + 1.95, z, 0.033, steel);
    line(x, y + 1.95, x + 3.72, y, z, 0.041, steel);
    line(x - 0.81, y - 1, x + 0.81, y - 1, z, 0.09, ruby);
    block(x, y + 1.85, z, 0.14, 0.18, 0.13, amber);
    line(x - 1.76, y, x - 1.76, y - 1.79, z, 0.029, ash);
    block(x - 1.76, y - 1.81, z, 0.51, 0.17, 0.27, honey);
    for (let k = 0; k < 8; k++)
      flat(x + rand() * 0.2, ground + 0.149, z - 0.51 - k * 0.48, 0.09 + rand() * 0.28, 0.106, amber);
  }
  block(25.8, ground + 0.18, 49.1, 5.68, 0.58, 1.02, ash);
  block(25.8, ground + 0.54, 49.1, 5.86, 0.24, 1.06, crimson);
  block(27.85, ground + 0.78, 49.1, 0.83, 1.06, 0.97, pearl);
  block(27.85, ground + 1.59, 49.1, 0.9, 0.16, 1.03, teal);
  for (let k = 0; k < 6; k++)
    block(
      23.48 + k * 0.626,
      ground + 0.78,
      49.1,
      0.602,
      k % 3 ? 0.58 : 0.3,
      0.91,
      [jade, honey, ruby][k % 3],
    );
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  const colors = [day, night].map((a) => new Float32Array(a));
  const color = new T.BufferAttribute(colors[0].slice(), 3);
  geometry.setAttribute('color', color);
  geometry.setIndex(index.concat(fallback));
  const mesh = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false }),
  );
  mesh.name = 'River valley';
  const blocks = district(mesh, index.length);
  const { crown, beacons, blink, strength, map } = towerLights(tx, tz, tips);
  mesh.add(crown, beacons);
  // The installation stays up until retired, independent of Christmas and the calendar.
  let celebration: ReturnType<typeof newYearLights> | undefined;
  let weekday = -1;
  let nextClockCheck = 0;
  function tintCrown() {
    const day = new Date().getDay();
    if (day === weekday) return;
    weekday = day;
    const tint = crown.material.color.set(crownColors[day]);
    // Match the front, sides and top emitted by block().
    const faces = [1, 0.57, 0.85, 1];
    for (let k = crownStart; k < crownEnd; k += 3) {
      const shade = faces[Math.floor((k - crownStart) / 12) % faces.length];
      color.setXYZ(k / 3, tint.r * shade, tint.g * shade, tint.b * shade);
    }
    color.needsUpdate = true;
  }
  return {
    mesh,
    blocks,
    light(dark: boolean) {
      blocks.light(dark);
      color.set(colors[+dark]);
      crown.visible = beacons.visible = dark;
      weekday = -1;
      if (dark) {
        tintCrown();
        if (!celebration) {
          celebration = newYearLights(panels, tips[0], map);
          mesh.add(celebration.lights);
        }
      }
      if (celebration) celebration.lights.visible = dark;
      color.needsUpdate = true;
    },
    advance(elapsed: number, reduced: boolean) {
      if (!crown.visible) return;
      // Also follow date changes when the user has locked the scene to night.
      if (elapsed >= nextClockCheck || elapsed < nextClockCheck - 1) {
        nextClockCheck = elapsed + 1;
        tintCrown();
      }
      if (celebration) {
        celebration.beams.material.opacity = reduced ? 0.8 : 0.8 + 0.12 * Math.sin(elapsed * 1.4);
      }
      blink(elapsed, reduced);
    },
    rooftopLevels: () => tips.map((_, i) => strength(i)),
    tower: () => ({
      color: crown.visible ? crown.material.color.getHexString() : null,
      beacon: strength(0),
      ...(celebration?.lights.visible && { newYear: true }),
    }),
  };
}

export function landscape(root: T.Group) {
  const sky = skydome(),
    city = valley();
  // A clean skyline layer for the virtual front camera, without campus props.
  sky.dome.layers.enable(1);
  city.mesh.layers.enable(1);
  const flight = airliner();
  root.add(sky.dome, city.mesh, flight.plane);
  let night: boolean | undefined;
  city.mesh.geometry.computeBoundingBox();
  // The panorama folds around the lookout. Split its bounds so the hollow
  // area inside the ring doesn't count as a visible city from the campus.
  const bounds = city.mesh.geometry.boundingBox!;
  const skyline = bounds.clone(),
    west = bounds.clone(),
    east = bounds.clone();
  skyline.min.z = 16;
  west.max.x = -30;
  east.min.x = 30;
  const frustum = new T.Frustum();
  const matrix = new T.Matrix4();
  function view(camera: T.Camera) {
    frustum.setFromProjectionMatrix(
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    city.mesh.visible =
      frustum.intersectsBox(skyline) || frustum.intersectsBox(west) || frustum.intersectsBox(east);
    if (city.mesh.visible) city.blocks.view(camera);
  }
  let previousHour = -1;
  function light(dark: boolean, hour: number) {
    if (night === dark && previousHour === hour) return;
    if (night !== dark) city.light(dark);
    night = dark;
    previousHour = hour;
    sky.draw(hour);
    const { warm, day } = sunlight(hour);
    city.mesh.material.color.setRGB(1, 1, 1).lerp(new T.Color(dark ? '#ffb09a' : '#ffa175'), warm * 0.81);
    flight.plane.material.color.setRGB(1, 1, 1).lerp(new T.Color('#d7dafb'), 1 - day);
  }
  function advance(elapsed: number, reduced: boolean, hour: number) {
    flight.advance(elapsed, reduced, hour);
    city.advance(elapsed, reduced);
  }
  return {
    light,
    view,
    flight,
    advance,
    tower: city.tower,
    rooftopLevels: city.rooftopLevels,
    district: city.blocks.status,
    prepareDistrict: city.blocks.prepare,
    dispose: city.blocks.dispose,
  };
}
