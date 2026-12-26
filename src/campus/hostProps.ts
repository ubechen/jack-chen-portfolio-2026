import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchSolids } from './geometry';
import { arcadeDemo } from './arcadeDemo';
import { armSolver } from './reach';
import type { Rig } from './actor';
import type { world } from './world';

type Campus = ReturnType<typeof world>;
type Item = 'book' | 'mug' | 'laptop' | 'meal' | 'vacuum' | 'hose' | 'bottle' | 'fries' | 'fry';
const { smoothstep, lerp } = T.MathUtils;
const navy = '#203551',
  cream = '#fff2ce',
  gold = '#ffbe36',
  teal = '#247b72',
  red = '#bf4832';
const wave = (t: number, start: number, end: number) =>
  smoothstep(t, start, start + 0.72) * (1 - smoothstep(t, end - 0.72, end));

// Only build a prop the first time Jack uses it. Keep each rigid assembly
// batched, hidden between visits and owned by the campus disposal tree.
function prop(item: Item) {
  const group = new T.Group();
  group.name = 'Jack ' + item;
  const materials = new Map<string, T.MeshStandardMaterial>();
  function part(g: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color }));
    const mesh = new T.Mesh(g, materials.get(color));
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }
  const box = (c: string, x: number, y: number, z: number, w: number, h: number, d: number, r = 0) =>
    part(r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d), c, x, y, z);
  const disc = (c: string, y: number, r: number, h: number, top = r) =>
    part(new T.CylinderGeometry(top, r, h, 18), c, 0, y, 0);
  const ball = (c: string, x: number, y: number, z: number, r: number) =>
    part(new T.SphereGeometry(r, 12, 8), c, x, y, z);
  if (item === 'book') {
    for (const s of [-1, 1]) {
      box(teal, s * 0.113, 0, 0.014, 0.236, 0.292, 0.02, 0.009).rotation.y = s * 0.31;
      box(cream, s * 0.107, 0, -0.01, 0.214, 0.272, 0.034, 0.008).rotation.y = s * 0.31;
      for (let i = 0; i < 7; i++)
        box(
          i ? navy : red,
          s * 0.109,
          0.096 - i * 0.028,
          -0.029,
          i ? 0.153 : 0.097,
          i ? 0.004 : 0.013,
          0.003,
        ).rotation.y = s * 0.31;
    }
    box(gold, 0.055, -0.144, -0.015, 0.021, 0.064, 0.005);
  } else if (item === 'mug') {
    disc('#fffaf0', 0.084, 0.072, 0.157, 0.087);
    disc('#512d1c', 0.164, 0.078, 0.003);
    part(new T.TorusGeometry(0.05, 0.012, 6, 16), '#fffaf0', 0.084, 0.085, 0);
  } else if (item === 'laptop') {
    const silver = '#b3bec6';
    box(silver, 0, 0.015, 0, 0.581, 0.03, 0.396, 0.014);
    box(navy, 0, 0.033, 0.047, 0.51, 0.005, 0.204);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 12; j++)
        box(silver, (j - 5.5) * 0.041, 0.037, i * 0.038 - 0.031, 0.035, 0.005, 0.031);
    box('#8796a5', 0, 0.032, -0.127, 0.176, 0.004, 0.089);
    box(navy, 0, 0.203, 0.216, 0.582, 0.374, 0.021, 0.01).rotation.x = 0.17;
    box('#dff2fe', 0, 0.204, 0.204, 0.542, 0.332, 0.009).rotation.x = 0.17;
    for (let i = 0; i < 4; i++)
      box(
        [red, teal, gold, navy][i],
        -0.11 + i * 0.078,
        0.13 + i * 0.023,
        0.182 + i * 0.004,
        0.05,
        0.1 + i * 0.042,
        0.012,
      ).rotation.x = 0.17;
    box(cream, 0, 0.2, 0.231, 0.081, 0.082, 0.012, 0.006).rotation.x = 0.17;
  } else if (item === 'meal') {
    disc('#ea9a41', -0.069, 0.109, 0.049, 0.128);
    disc('#68331e', -0.028, 0.132, 0.047);
    disc(gold, -0.001, 0.137, 0.018);
    disc('#639438', 0.016, 0.14, 0.026);
    ball('#e79a3e', 0, 0.033, 0, 0.132).scale.y = 0.53;
    for (let i = 0; i < 13; i++)
      ball(cream, Math.sin(i * 5) * 0.077, 0.094, Math.cos(i * 4) * 0.055, 0.008).scale.z = 0.6;
  } else if (item === 'fry') {
    box(gold, 0, 0, 0, 0.033, 0.142, 0.03, 0.007);
  } else if (item === 'fries') {
    disc(cream, 0.013, 0.23, 0.025);
    box(red, 0.079, 0.085, 0.012, 0.154, 0.125, 0.108, 0.015);
    box(cream, 0.079, 0.092, -0.043, 0.082, 0.024, 0.005);
    for (let i = 0; i < 9; i++)
      box(
        gold,
        0.037 + (i % 3) * 0.044,
        0.155 + Math.sin(i) * 0.024,
        (i % 4) * 0.019 - 0.022,
        0.028,
        0.165,
        0.028,
      ).rotation.z = 0.19 * Math.sin(i);
  } else if (item === 'vacuum') {
    box(navy, 0, 0.046, 0, 0.438, 0.086, 0.193, 0.03);
    disc('#db4e39', 0.072, 0.05, 0.363).rotation.z = Math.PI / 2;
    const stick = disc('#be6132', 0.508, 0.024, 1.12);
    stick.position.z = -0.289;
    stick.rotation.x = -0.53;
    box('#536f85', 0, 1, -0.612, 0.148, 0.23, 0.203, 0.036).rotation.x = -0.53;
    for (let i = 0; i < 7; i++)
      ball('#7562ac', 0.085 * Math.cos(i * 0.898), 1.091, -0.609 + 0.087 * Math.sin(i * 0.898), 0.042);
    box(navy, 0, 1.03, -0.765, 0.089, 0.176, 0.09, 0.028).rotation.x = 0.31;
    box(red, 0, 1.146, -0.651, 0.116, 0.068, 0.14, 0.024);
  } else if (item === 'hose') {
    const hose = new T.CatmullRomCurve3(
      [
        [0.04, 0.96, 0.363],
        [0.22, 0.25, 0.28],
        [0.51, 0.034, 0.32],
        [1.34, 0.034, 0.58],
        [1.68, 0.034, 0.87],
        [1.17, 0.034, 1.24],
        [0.97, 0.036, 0.69],
        [1.74, 0.036, 0.55],
        [2.31, 0.034, 0.62],
      ].map((a) => new T.Vector3(...a)),
    );
    part(new T.TubeGeometry(hose, 48, 0.023, 7), teal, 0, 0, 0);
    box(navy, 0.043, 1.032, 0.444, 0.081, 0.074, 0.245, 0.024).rotation.x = -0.29;
    box(gold, 0.043, 1.079, 0.575, 0.105, 0.097, 0.058, 0.012);
    for (let k = -2; k <= 2; k++) {
      const jet = new T.QuadraticBezierCurve3(
        new T.Vector3(0.04, 1.08, 0.59),
        new T.Vector3(0.04 + k * 0.105, 1.49, 1.13),
        new T.Vector3(k * 0.245, 0.38, 1.91),
      );
      part(new T.TubeGeometry(jet, 14, 0.008, 5), '#90def4', 0, 0, 0);
    }
  } else {
    disc('#ffc076', 0.025, 0.012, 0.05, 0.024);
    disc(teal, 0.058, 0.052, 0.034);
    disc('#fffaed', 0.162, 0.049, 0.18, 0.057);
    for (let i = 0; i < 4; i++) box('#d59a47', 0, 0.106 + i * 0.031, 0.053, 0.041, 0.006, 0.004);
  }
  batchSolids(group);
  for (const m of materials.values()) m.dispose();
  group.traverse((o) => (o.castShadow = false));
  return group;
}

export function hostProps(base: T.Group, campus: Campus) {
  let demo: ReturnType<typeof arcadeDemo> | undefined;
  const cache = new Map<Item, T.Group>();
  const reach = armSolver(),
    target = new T.Vector3(),
    center = new T.Vector3(0, 0.79, 0.037);
  const { pram, infant, straps, pacifier } = campus;
  const cradle = new T.Quaternion(),
    offset = new T.Vector3(),
    direction = new T.Vector3();
  // Head to Jack's left, back supported by the forearm, face tilted up.
  const upAxis = new T.Vector3(-0.9, 0.41, -0.06).normalize();
  const sideAxis = upAxis
    .clone()
    .cross(new T.Vector3(0.4, 0.85, 0.3))
    .normalize();
  const orientation = new T.Quaternion().setFromRotationMatrix(
    new T.Matrix4().makeBasis(sideAxis, upAxis, sideAxis.clone().cross(upAxis)),
  );
  const restYaw = pram.rotation.y;
  function show(item: Item, x: number, y: number, z: number, amount: number) {
    if (!cache.has(item)) {
      const g = prop(item);
      cache.set(item, g);
      base.add(g);
    }
    const g = cache.get(item)!;
    g.visible = amount > 0.005;
    g.position.set(x, y, z);
    g.rotation.set(0, 0, 0);
    g.scale.setScalar(amount);
    return g;
  }
  function hide(feeding: boolean) {
    demo?.stop();
    cache.forEach((g) => (g.visible = false));
    if (feeding) {
      infant.position.set(0, 0, 0);
      infant.quaternion.identity();
      straps.visible = pacifier.visible = true;
      pram.rotation.y = restYaw;
    }
  }
  function animate(action: string, rig: Rig, t: number) {
    if (!rig.joints) return;
    const { arms, head } = rig.joints;
    function hand(side: number, x: number, y: number, z: number, w: number, lift = 0) {
      target.set(x, y, z).sub(rig.group.position);
      reach(arms[side > 0 ? 1 : 0], target, side, w, lift);
    }
    const up = wave(t, 0.99, 9.9);
    const sip = wave(t, 5.65, 8.21);
    if (action === 'book' || action === 'laptop') {
      const laptop = action === 'laptop';
      const reading = up * (1 - sip);
      head.rotation.x += 0.33 * reading - 0.12 * sip;
      if (laptop) {
        show('laptop', 0, 0.861, 0.658, up);
        for (const s of [-1, 1]) hand(s, s * 0.134, 0.932 + 0.021 * Math.sin(t * 11 + s), 0.456, reading);
      } else {
        show('book', -0.027 - 0.105 * sip, 1.011 - 0.146 * sip, 0.4, up).rotation.x = 0.44;
        hand(-1, -0.22 - 0.08 * sip, 0.94 - 0.107 * sip, 0.334, up, 0.52);
        hand(1, 0.161, 0.94, 0.334, reading, 0.49);
      }
      const x = lerp(0.338, 0.044, sip),
        y = lerp(laptop ? 0.861 : 0.806, 1.183, sip),
        z = lerp(laptop ? 0.719 : 0.45, 0.317, sip);
      show('mug', x, y, z, up).rotation.x = -0.54 * sip;
      hand(1, x + 0.078, y + 0.062, z - 0.056, wave(t, 5.2, 8.63), 0.47 * sip);
    } else if (action === 'meal') {
      const bite = wave(t, 1.9, 4.75),
        fry = wave(t, 5.21, 7.94);
      const y = lerp(1.04, 1.29, bite),
        z = lerp(0.54, 0.358, bite);
      show('fries', 0, 0.928, 0.611, up);
      show('meal', -0.07, y, z, up * (1 - smoothstep(t, 4.2, 4.75)));
      for (const s of [-1, 1])
        hand(s, -0.065 + s * 0.148, y - 0.025, z - 0.071, wave(t, 1.32, 5), 0.53 * bite);
      show(
        'fry',
        0.123 - 0.103 * fry,
        1.115 + 0.16 * fry,
        0.55 - 0.25 * fry,
        wave(t, 4.97, 6.92),
      ).rotation.x = -0.39;
      hand(1, 0.143 - 0.09 * fry, 1.076 + 0.152 * fry, 0.51 - 0.218 * fry, wave(t, 4.8, 8.4), fry);
      head.rotation.x += 0.17 * up;
    } else if (action === 'vacuum') {
      const w = wave(t, 0.03, 8.85),
        sweep = Math.sin(t * 3.3);
      const z = 1.103 + 0.126 * sweep;
      show('vacuum', 0.283, 0, z, w);
      hand(1, 0.283, 1.01, z - 0.824, w);
      head.rotation.x += 0.37 * w;
    } else if (action === 'hose') {
      const w = wave(t, 0.12, 8.87);
      show('hose', 0, 0, 0, w).rotation.y = 0.16 * Math.sin(t * 1.89);
      hand(-1, -0.035, 1.017, 0.371, w);
      hand(1, 0.129, 0.953, 0.29, w);
      head.rotation.x += 0.23 * w;
    } else if (action === 'arcade') {
      demo ??= arcadeDemo(campus.targets.get('media')!);
      demo.play(t);
      const w = wave(t, 0.52, 8.78);
      for (const side of [-1, 1]) {
        hand(side, side > 0 ? 0.5 : -0.32, 1.093 + 0.029 * Math.sin(t * 11 + side), 0.411, w);
      }
      head.rotation.y += 0.12 * Math.sin(t * 1.7);
    } else if (action === 'feed') {
      const pickup = wave(t, 1.43, 10.36),
        drink = wave(t, 3, 8.92);
      pram.rotation.y = lerp(restYaw, -0.21, wave(t, 0, 11.63));
      // Transfer the one passenger from the seat to a cradle in Jack's
      // coordinates. First slide past the hood, then lift above the rail.
      const carry = smoothstep(pickup, 0.22, 1);
      offset.copy(center);
      offset.z += 0.384 * smoothstep(pickup, 0, 0.52);
      offset.y += 0.078 * Math.sin(Math.PI * pickup);
      target.set(-0.024, 1.026 + 0.011 * Math.sin(t * 3), 0.361);
      offset.lerp(pram.worldToLocal(base.localToWorld(target)), carry);
      pram.getWorldQuaternion(cradle).invert().multiply(base.quaternion).multiply(orientation);
      infant.quaternion.identity().slerp(cradle, carry);
      infant.position.copy(offset).sub(target.copy(center).applyQuaternion(infant.quaternion));
      straps.visible = pickup < 0.05;
      pacifier.visible = drink < 0.05;
      head.rotation.x += 0.29 * wave(t, 0.48, 11.17);
      const holding = wave(t, 0.74, 10.92);
      hand(-1, -0.176, 0.888 + 0.079 * carry, 0.451 - 0.15 * carry, holding, 0.18);
      hand(1, 0.165, 0.881 + 0.097 * carry, 0.447 - 0.113 * carry, holding, 0.24);
      target.set(0, 0.869, 0.11);
      base.worldToLocal(infant.localToWorld(target));
      direction.set(0.89, 0.46, 0.12).normalize();
      const bottle = show('bottle', target.x, target.y, target.z, drink);
      bottle.quaternion.setFromUnitVectors(offset.set(0, 1, 0), direction);
      hand(1, target.x + 0.153, target.y + 0.045, target.z - 0.032, drink, 0.73);
    }
  }
  return { hide, animate };
}
