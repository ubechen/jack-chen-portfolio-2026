import * as T from 'three';
import type { P } from './landmarks';

// Five panels share a single texture. Keep the middle of each word clear even
// when the whole tower is only a few dozen pixels wide on a phone.
function projections() {
  const canvas = document.createElement('canvas');
  const w = 256, h = 160;
  canvas.width = w;
  canvas.height = 5 * h;
  const c = canvas.getContext('2d')!;
  function burst(x: number, y: number, radius: number, tint: string) {
    c.save();
    c.translate(x, y);
    c.lineCap = 'round';
    for (let i = 0; i < 18; i++) {
      c.rotate(Math.PI / 9);
      const r = i % 2 ? radius : radius * 0.68;
      c.strokeStyle = i % 3 ? tint : '#fff7be';
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(0, r * 0.26);
      c.lineTo(0, r * 0.77);
      c.stroke();
      c.fillStyle = '#fffcee';
      c.fillRect(-2, r, 4, 5);
    }
    c.restore();
  }
  for (const [index, word] of ['', 'HAPPY', 'NEW', 'YEAR', ''].entries()) {
    c.save();
    c.translate(0, index * h);
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    const wash = c.createLinearGradient(0, 0, 0, h);
    wash.addColorStop(0, '#1256ae');
    wash.addColorStop(0.28, word ? '#043967' : '#17547e');
    wash.addColorStop(0.7, word ? '#022754' : '#00a99c');
    wash.addColorStop(1, '#29ebaa');
    c.fillStyle = wash;
    c.fillRect(0, 0, w, h);
    if (word) {
      c.font = '900 132px Arial, sans-serif';
      const m = c.measureText(word);
      c.translate(w / 2, h / 2);
      c.scale((word === 'NEW' ? 198 : 246) / m.width, 112 / m.actualBoundingBoxAscent);
      c.textAlign = 'center';
      c.fillStyle = '#ecffff';
      c.shadowColor = '#20dfff';
      c.shadowBlur = 12;
      c.fillText(word, 0, m.actualBoundingBoxAscent / 2);
    } else {
      for (let k = 0; k < 3; k++) {
        c.fillStyle = ['#37e69e', '#a2ed53', '#ffda54'][k];
        c.beginPath();
        c.moveTo(0, 107 + k * 17);
        c.quadraticCurveTo(132, 156 - k * 11, w, 45 + k * 21);
        c.lineTo(w, h);
        c.lineTo(0, h);
        c.fill();
      }
      if (index === 0) {
        burst(129, 69, 74, '#ff5968');
        burst(24, 28, 28, '#94fcff');
        burst(221, 34, 23, '#ffe38a');
      } else {
        burst(70, 55, 47, '#ffe56d');
        burst(205, 33, 33, '#6afcff');
        c.fillStyle = '#053c62';
        for (let i = 0; i < 16; i++) c.fillRect(16 * i, 141 - (i * 17) % 27, 17, 50);
        c.fillRect(146, 71, 21, 67);
        c.fillRect(154, 46, 5, 28);
      }
    }
    c.restore();
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function newYearLights(panels: [P, P, P, P][], tip: P, glow: T.Texture) {
  const geometry = new T.BufferGeometry();
  const uv: number[] = [], indices: number[] = [];
  panels.forEach(([a, b, c, d], i) => {
    const top = 1 - (i + 0.02) / panels.length, bottom = 1 - (i + 0.98) / panels.length;
    // Extend the top UVs into the clamped margins so the sloped sides don't
    // skew the letters along the triangle diagonal.
    const overhang = ((a[0] - b[0]) / (d[0] - c[0]) - 1) / 2;
    uv.push(-overhang, top, 1 + overhang, top, 1, bottom, 0, bottom);
    const k = i * 4;
    indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
  });
  geometry.setAttribute('position', new T.Float32BufferAttribute(panels.flat(2), 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  const lights = new T.Mesh(geometry, new T.MeshBasicMaterial({
    map: projections(), fog: false, side: T.DoubleSide,
  }));
  lights.name = 'Taipei 101 · Happy New Year';
  lights.layers.enable(1);

  // A single batch of soft shafts and highlights, occluded by the city.
  const positions: number[] = [], uvs: number[] = [], colors: number[] = [];
  function ray([x, y, z]: P, dx: number, dy: number, width: number, tint: string) {
    const color = new T.Color(tint);
    // Keep the brightest texels centred while the shaft fans out.
    for (let half = 0; half < 2; half++) {
      for (const [s, v] of [[0, 0], [1, 0], [1, 1], [1, 1], [0, 1], [0, 0]]) {
        const u = (s + half) / 2;
        const spread = dx === 0 ? 0.7 : 0.33 + v;
        positions.push(x + dx * v + (u - 0.5) * width * spread, y + dy * v, z);
        uvs.push(u, 0.5 + v * 0.5);
        colors.push(color.r, color.g, color.b);
      }
    }
  }
  for (const panel of panels) {
    for (const i of [0, 1]) {
      const [x, y, z] = panel[i];
      const sign = i ? -1 : 1;
      const edge: P = [x + sign * 0.1, y, z - 0.09];
      ray(edge, sign * 0.62, 1.23, 1.38, '#539fff');
      ray(edge, sign * 0.19, 0.51, 0.69, '#ddffff');
    }
  }
  const [x, y, z] = tip;
  ray([x, y - 1.05, z], 0, 1.32, 0.28, '#bcf4ff');
  ray([x, y - 0.46, z], 0, 0.76, 0.84, '#ff831c');
  ray([x, y - 0.47, z], 0, 0.69, 0.28, '#ffdc72');
  const shafts = new T.BufferGeometry();
  shafts.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  shafts.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  shafts.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  const beams = new T.Mesh(shafts, new T.MeshBasicMaterial({
    map: glow, fog: false, vertexColors: true, blending: T.AdditiveBlending,
    transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  }));
  beams.layers.enable(1);
  lights.add(beams);
  return { lights, beams };
}
