import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { runway } from './songshan';

type Point = [number, number, number];

// One low-poly passenger jet, including swept wings and engine nacelles.
// Local +X points towards the nose, +Y is up.
export function airliner() {
  const positions: number[] = [],
    colors: number[] = [];
  const ivory = '#fffbef',
    blue = '#174570',
    gold = '#ffbb38',
    shaded = '#99b6cf';
  function panel(a: Point, b: Point, c: Point, d: Point, color: string) {
    const tint = new T.Color(color);
    for (const p of [a, b, c, c, d, a]) {
      positions.push(...p);
      colors.push(tint.r, tint.g, tint.b);
    }
  }
  const shell = [
    [-2.09, 0.055, 0.125],
    [-1.12, 0.234, 0],
    [1.18, 0.237, 0],
    [1.48, 0.2, -0.02],
    [1.74, 0.125, -0.057],
    [1.9, 0.045, -0.067],
    [1.925, 0, -0.067],
  ];
  function ring(i: number, j: number): Point {
    const [x, r, y] = shell[i],
      a = (Math.PI * j) / 6;
    return [x, y + Math.sin(a) * r, Math.cos(a) * r];
  }
  for (let i = 0; i < shell.length - 1; i++)
    for (let j = 0; j < 12; j++)
      panel(
        ring(i, j),
        ring(i, j + 1),
        ring(i + 1, j + 1),
        ring(i + 1, j),
        i === 3 && (j === 0 || j === 5) ? blue : j < 6 ? ivory : j === 6 || j === 11 ? blue : shaded,
      );
  panel([-1.94, 0.12, 0], [-2.15, 0.862, 0], [-1.856, 0.862, 0], [-1.083, 0.142, 0], blue);
  panel([-2.15, 0.862, 0], [-2.132, 0.78, 0], [-1.763, 0.78, 0], [-1.856, 0.862, 0], gold);
  for (const side of [-1, 1]) {
    const at = (x: number, y: number, z: number): Point => [x, y, side * z];
    panel(at(0.57, -0.02, 0.1), at(-0.68, 0.15, 1.91), at(-0.95, 0.16, 1.91), at(-0.49, -0.03, 0.1), shaded);
    panel(
      at(-0.68, 0.15, 1.91),
      at(-0.81, 0.35, 1.96),
      at(-0.96, 0.35, 1.96),
      at(-0.95, 0.16, 1.91),
      side > 0 ? '#e75739' : '#2ecf98',
    );
    panel(at(-1.35, 0.17, 0.04), at(-1.95, 0.24, 0.77), at(-2.14, 0.24, 0.77), at(-1.86, 0.16, 0.04), blue);
    for (let j = 0; j < 14; j++) {
      const x = -1.08 + j * 0.175;
      panel(
        at(x, 0.054, 0.233),
        at(x, 0.116, 0.212),
        at(x + 0.079, 0.116, 0.212),
        at(x + 0.079, 0.054, 0.233),
        blue,
      );
    }
    const pod = (x: number, k: number) =>
      at(x, -0.143 + 0.132 * Math.sin((Math.PI * k) / 4), 0.775 + 0.138 * Math.cos((Math.PI * k) / 4));
    for (let j = 0; j < 8; j++) {
      panel(pod(-0.28, j), pod(0.32, j), pod(0.32, j + 1), pod(-0.28, j + 1), blue);
      panel(pod(0.32, j), pod(0.365, j), pod(0.365, j + 1), pod(0.32, j + 1), gold);
      panel(pod(0.365, j), pod(0.365, j + 1), at(0.365, -0.14, 0.775), at(0.365, -0.14, 0.775), '#122f4d');
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  const plane = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({ vertexColors: true, fog: false, side: T.DoubleSide }),
  );
  plane.name = 'Songshan departure';
  const gearParts: T.BufferGeometry[] = [];
  for (const [x, z] of [
    [1.13, 0],
    [-0.34, 0.38],
    [-0.34, -0.38],
  ]) {
    gearParts.push(
      new T.CylinderGeometry(0.083, 0.083, 0.08, 8).rotateX(Math.PI / 2).translate(x, -0.403, z),
      new T.BoxGeometry(0.039, 0.34, 0.039).translate(x, -0.245, z),
    );
  }
  const gear = new T.Mesh(
    mergeGeometries(gearParts),
    new T.MeshBasicMaterial({ color: '#1e303e', fog: false }),
  );
  gearParts.forEach((part) => part.dispose());
  gear.layers.enable(1);
  plane.add(gear);
  plane.scale.setScalar(0.62);
  plane.layers.enable(1);
  plane.matrixAutoUpdate = false;
  // Local scene curfew. Finish only a departure already clear of the runway.
  let previous = -1,
    phase = 0,
    quiet = false;
  function advance(elapsed: number, reduced: boolean, hour = 12) {
    const closed = hour < 6 || hour >= 24;
    const reset = previous < 0 || elapsed < previous;
    if (closed) {
      phase = reset || reduced || phase <= 6 || phase >= 39 ? 42 : phase + elapsed - previous;
    } else if (reduced) phase = 17.4;
    else if (reset) phase = (elapsed + 6) % 42;
    else if (quiet && phase >= 39) phase = 0;
    else phase = (phase + elapsed - previous) % 42;
    previous = elapsed;
    quiet = closed;
    const t = phase;
    plane.visible = t < 39;
    if (!plane.visible) return;
    // Constant acceleration on the centreline. Round out the transition
    // to the climb, then ease the nose down once above the skyline.
    const roll = Math.min(6, t);
    const distance = 0.36 * roll + 0.18 * roll * roll + 2.52 * Math.max(0, t - 6);
    const climb = Math.max(0, distance - 8);
    const ease = (v: number, d: number) => (v < d ? (v * v) / (2 * d) : v - d / 2);
    const height = 0.608 * ease(climb, 2.6) - 0.39 * ease(Math.max(0, climb - 28), 6);
    const pitch =
      0.48 * T.MathUtils.smoothstep(climb, 0, 2.8) - 0.276 * T.MathUtils.smoothstep(climb, 28, 34);
    gear.scale.y = 1 - T.MathUtils.smoothstep(climb, 1.68, 4.3);
    gear.visible = gear.scale.y > 0.01;
    plane.position.set(runway.far - 1.81 - distance, runway.y + 0.486 * plane.scale.x + height, runway.z);
    plane.rotation.set(0, Math.PI, pitch, 'YXZ');
    plane.updateMatrix();
  }
  plane.visible = false;
  return { plane, advance };
}
