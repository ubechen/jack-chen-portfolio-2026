import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchSolids } from './geometry';

// Folding pushchair, in local coordinates with the foot end towards +Z.
// Keep each wheel on its own axle so the inner tyre travels less in a turn.
export function stroller() {
  const g = new T.Group();
  g.name = 'family-stroller';
  const tyre = '#191d22',
    steel = '#353b3f',
    leather = '#915936',
    cloth = '#969680',
    lining = '#b1ae95',
    piping = '#656450',
    shell = '#595d4b';
  const materials = new Map<string, T.MeshStandardMaterial>();
  function part(geo: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color }));
    const o = new T.Mesh(geo, materials.get(color));
    o.position.set(x, y, z);
    g.add(o);
    return o;
  }
  function cushion(color: string, y: number, z: number, w: number, h: number, d: number, r: number) {
    return part(new RoundedBoxGeometry(w, h, d, 2, r), color, 0, y, z);
  }
  type XYZ = [number, number, number];
  function tube(color: string, r: number, points: XYZ[]) {
    const line = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    return part(new T.TubeGeometry(line, points.length === 2 ? 1 : 16, r, 7), color, 0, 0, 0);
  }
  function disc(x: number, y: number, z: number, r: number, d: number, color: string) {
    part(new T.CylinderGeometry(r, r, d, 20), color, x, y, z).rotation.z = Math.PI / 2;
  }
  const wheels: T.Group[] = [];
  for (const side of [-1, 1]) {
    const x = side * 0.278;
    for (const [z, r] of [
      [-0.36, 0.159],
      [0.38, 0.115],
    ]) {
      const y = r + 0.013;
      const start = g.children.length;
      part(new T.TorusGeometry(r - 0.024, 0.024, 6, 24), tyre, x, y, z).rotation.y = Math.PI / 2;
      disc(x, y, z, 0.032, 0.078, steel);
      disc(x + side * 0.04, y, z, 0.019, 0.006, tyre);
      for (let i = 0; i < 9; i++) {
        const t = (2 * i * Math.PI) / 9;
        tube(steel, 0.008, [
          [x, y, z],
          [x, y + (r - 0.034) * Math.sin(t), z + (r - 0.034) * Math.cos(t)],
        ]);
      }
      disc(x + side * 0.021, y + r * 0.62, z, 0.012, 0.009, '#d5b884');
      const wheel = new T.Group();
      wheel.position.set(x, y, z);
      wheel.userData.radius = r;
      for (const part of g.children.slice(start)) {
        part.position.sub(wheel.position);
        wheel.add(part);
      }
      batchSolids(wheel);
      wheels.push(wheel);
      tube(tyre, 0.018, [
        [x - side * 0.036, y, z],
        [x - side * 0.036, y + 0.131, z - 0.027],
      ]);
    }
    tube(tyre, 0.021, [
      [x - side * 0.036, 0.175, -0.36],
      [x, 0.575, 0.12],
    ]);
    tube(tyre, 0.023, [
      [x - side * 0.036, 0.25, 0.35],
      [x, 0.56, 0.025],
      [x, 1.086, -0.435],
    ]);
    tube(tyre, 0.017, [
      [x, 0.55, 0.045],
      [x, 0.96, -0.262],
    ]);
    disc(x, 0.515, 0.057, 0.047, 0.049, tyre);
    disc(x + side * 0.027, 0.515, 0.057, 0.026, 0.01, steel);
    tube(shell, 0.012, [
      [x * 0.82, 0.38, -0.31],
      [x * 0.8, 0.322, 0.313],
    ]);
    tube(tyre, 0.019, [
      [x, 0.58, 0.117],
      [x, 0.493, 0.401],
    ]);
    tube(tyre, 0.013, [
      [x, 0.572, 0.028],
      [x, 0.714, 0.18],
    ]);
  }
  cushion(shell, 0.283, 0.012, 0.446, 0.134, 0.633, 0.048);
  cushion(piping, 0.348, 0.012, 0.455, 0.022, 0.642, 0.01);
  cushion(tyre, 0.36, 0.012, 0.39, 0.009, 0.561, 0.004);
  cushion(cloth, 0.557, 0.092, 0.465, 0.085, 0.39, 0.04);
  cushion(lining, 0.505, 0.326, 0.457, 0.063, 0.23, 0.028).rotation.x = 0.36;
  cushion(cloth, 0.793, -0.139, 0.474, 0.59, 0.091, 0.045).rotation.x = -0.54;
  for (const side of [-1, 1]) {
    tube(piping, 0.032, [
      [side * 0.199, 0.57, 0.034],
      [side * 0.205, 0.764, -0.054],
      [side * 0.197, 0.98, -0.188],
    ]);
  }
  tube(leather, 0.025, [
    [-0.278, 1.086, -0.435],
    [-0.242, 1.111, -0.465],
    [0.242, 1.111, -0.465],
    [0.278, 1.086, -0.435],
  ]);
  tube(leather, 0.017, [
    [-0.278, 0.714, 0.18],
    [-0.215, 0.736, 0.247],
    [0.215, 0.736, 0.247],
    [0.278, 0.714, 0.18],
  ]);
  // Tensioned canopy with a swept front lip and stitched ribs.
  const hood = (u: number, v: number): XYZ => [
    0.287 * Math.sin(u),
    0.962 + Math.cos(u) * (0.184 + 0.083 * Math.sin(v * Math.PI)),
    -0.332 + 0.476 * v + 0.052 * Math.cos(u),
  ];
  const vertices: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= 16; i++) {
    const seam: XYZ[] = [];
    for (let j = 0; j <= 16; j++) {
      const point = hood((j / 16 - 0.5) * Math.PI, i / 16);
      vertices.push(...point);
      seam.push(point);
      const k = i * 17 + j;
      if (i * j) indices.push(k - 18, k - 1, k, k - 18, k, k - 17);
    }
    if (i % 8 === 0) tube(piping, 0.006, seam);
  }
  const cover = new T.BufferGeometry();
  cover.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  cover.setIndex(indices);
  cover.computeVertexNormals();
  part(cover, cloth, 0, 0, 0);
  // Seated baby in a romper with a five-point harness.
  function oval(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    const o = part(new T.SphereGeometry(1, 14, 10), color, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  // Keep the actual passenger movable; straps belong to the seat.
  const childStart = g.children.length;
  const straps = new T.Group();
  const awake = new T.Group(),
    asleep = new T.Group();
  const skin = '#ffc69a',
    suit = '#f8b77b';
  oval(suit, 0, 0.724, 0.04, 0.123, 0.166, 0.091).rotation.x = -0.37;
  oval(skin, 0, 0.925, -0.031, 0.144, 0.143, 0.131);
  oval('#603b29', 0, 0.995, -0.059, 0.148, 0.093, 0.133);
  oval('#67402f', -0.038, 1.046, 0.028, 0.067, 0.039, 0.053);
  for (const side of [-1, 1]) {
    awake.add(oval('#322723', 0.057 * side, 0.931, 0.088, 0.012, 0.016, 0.01));
    // The lid follows the cheek so the outer end stays on the curved face.
    asleep.add(
      tube('#482c24', 0.0048, [
        [0.035 * side, 0.93, 0.097],
        [0.055 * side, 0.921, 0.091],
        [0.077 * side, 0.931, 0.08],
      ]),
    );
    oval('#ef8f76', 0.085 * side, 0.895, 0.066, 0.025, 0.012, 0.012);
    oval(suit, 0.067 * side, 0.642, 0.163, 0.054, 0.058, 0.103);
    oval('#fff4df', 0.067 * side, 0.633, 0.265, 0.048, 0.052, 0.046);
    oval(skin, 0.135 * side, 0.76, 0.158, 0.035, 0.036, 0.038);
    tube(suit, 0.036, [
      [0.094 * side, 0.788, 0.03],
      [0.135 * side, 0.746, 0.082],
      [0.136 * side, 0.757, 0.143],
    ]);
    straps.add(tube(steel, 0.014, [
      [0.095 * side, 0.856, -0.024],
      [0.081 * side, 0.79, 0.091],
      [0.02 * side, 0.687, 0.136],
    ]));
  }
  const infant = new T.Group(), pacifier = new T.Group();
  infant.add(...g.children.slice(childStart));
  pacifier.add(oval('#76c9bc', 0, 0.868, 0.09, 0.04, 0.03, 0.018));
  pacifier.add(oval('#fff7e2', 0, 0.866, 0.105, 0.018, 0.015, 0.009));
  batchSolids(infant);
  batchSolids(pacifier);
  batchSolids(straps);
  // The cradle rotates around the middle of the romper.
  infant.add(awake, asleep, pacifier);
  cushion(tyre, 0.69, 0.148, 0.063, 0.052, 0.022, 0.009);
  batchSolids(g);
  batchSolids(awake);
  batchSolids(asleep);
  for (const m of materials.values()) m.dispose();
  const baked = g.children[0] as T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>;
  baked.material.side = T.DoubleSide;
  g.add(infant, straps, ...wheels);
  asleep.visible = false;
  function sleep(night: boolean) {
    awake.visible = !night;
    asleep.visible = night;
  }
  let lastX: number, lastZ: number, lastYaw: number;
  function roll() {
    const { x, z } = g.position,
      yaw = g.rotation.y;
    const dx = x - lastX,
      dz = z - lastZ;
    const turn = Math.atan2(Math.sin(yaw - lastYaw), Math.cos(yaw - lastYaw));
    // Disregard discontinuities when an interrupted stroll resets the model.
    if ((dx || dz || turn) && Math.hypot(dx, dz) < 0.5 && Math.abs(turn) < 0.7) {
      const forward = (dx * Math.sin(yaw - turn / 2) + dz * Math.cos(yaw - turn / 2)) / g.scale.x;
      for (const wheel of wheels)
        wheel.rotation.x += (forward - turn * wheel.position.x) / wheel.userData.radius;
    }
    lastX = x;
    lastZ = z;
    lastYaw = yaw;
  }
  return { pram: g, sleep, asleep, wheels, roll, infant, straps, pacifier };
}
