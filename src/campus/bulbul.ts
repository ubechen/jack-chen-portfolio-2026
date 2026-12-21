import * as T from 'three';
import { batchSolids } from './geometry';
import { type Point, gateZ } from './navigation';

const { sin, cos, PI } = Math;
const smooth = T.MathUtils.smoothstep;
const pitchBlack = 0x24232b,
  plumage = 0x86943e,
  cream = 0xfff3d3;
type Part = T.Group;
function plumagePatch(
  parent: Part,
  color: number,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number,
  pitch = 0,
  yaw = 0,
  sides = 10,
) {
  const mesh = new T.Mesh(
    new T.SphereGeometry(1, sides, Math.ceil(sides * 0.68)),
    new T.MeshStandardMaterial({ color }),
  );
  mesh.scale.set(rx, ry, rz);
  mesh.position.set(x, y, z);
  mesh.rotation.set(pitch, yaw, 0);
  parent.add(mesh);
  return mesh;
}

// Local +Z points towards the bill. Only the individual rigid parts are
// batched so the feet, shoulders and head can move independently.
function makeBulbul() {
  const torso = new T.Group(),
    head = new T.Group();
  plumagePatch(torso, plumage, 0, 0.237, -0.029, 0.127, 0.14, 0.215, -0.47);
  plumagePatch(torso, cream, 0, 0.216, 0.036, 0.118, 0.118, 0.167, -0.52);
  plumagePatch(torso, 0xe1d98b, 0, 0.16, -0.108, 0.085, 0.063, 0.13, 0.14);
  for (const side of [-1, 1]) {
    plumagePatch(torso, 0x384038, side * 0.027, 0.178, -0.281, 0.044, 0.02, 0.191, 0.17, side * 0.088, 8);
    plumagePatch(torso, 0x647232, side * 0.043, 0.193, -0.266, 0.026, 0.016, 0.153, 0.17, side * 0.11, 8);
  }
  batchSolids(torso);
  // A white band from the nape to just behind the black eye mask.
  plumagePatch(head, cream, 0, -0.037, 0.018, 0.096, 0.084, 0.11);
  plumagePatch(head, pitchBlack, 0, 0.012, 0.013, 0.114, 0.109, 0.123, -0.09, 0, 14);
  plumagePatch(head, 0xfffefa, 0, 0.041, -0.029, 0.122, 0.085, 0.098, -0.35, 0, 14);
  plumagePatch(head, pitchBlack, 0, 0.076, 0.029, 0.093, 0.043, 0.083, 0.08);
  const bill = new T.Mesh(
    new T.ConeGeometry(0.034, 0.119, 9),
    new T.MeshStandardMaterial({ color: pitchBlack }),
  );
  bill.rotation.x = PI * 0.52;
  bill.position.set(0, -0.008, 0.161);
  bill.scale.z = 0.76;
  head.add(bill);
  const limbs = [-1, 1].map((s) => {
    plumagePatch(head, pitchBlack, s * 0.083, 0.014, 0.056, 0.028, 0.04, 0.054);
    plumagePatch(head, cream, s * 0.087, -0.039, 0.047, 0.018, 0.019, 0.052, -0.21);
    plumagePatch(head, 0x976136, s * 0.103, 0.021, 0.071, 0.012, 0.024, 0.023);
    plumagePatch(head, 0x110f12, s * 0.11, 0.021, 0.072, 0.012, 0.021, 0.02);
    plumagePatch(head, 0xffffff, s * 0.121, 0.03, 0.078, 0.005, 0.006, 0.006, 0, 0, 7);
    const wing = new T.Group(),
      foot = new T.Group();
    // The leading edge folds back, with the longest pinions on the outside.
    for (let i = 0; i < 5; i++) {
      const r = 0.205 - i * 0.017;
      plumagePatch(
        wing,
        i % 2 === 0 ? 0x434936 : 0xa4aa4c,
        s * (r + 0.096),
        0,
        -0.018 - i * 0.04,
        r,
        0.017,
        0.033,
        0,
        s * (0.09 + i * 0.032),
        8,
      );
    }
    plumagePatch(wing, plumage, 0.134 * s, 0.005, -0.065, 0.182, 0.044, 0.098, 0, s * 0.13);
    plumagePatch(wing, 0xa4b44e, 0.136 * s, 0.031, -0.03, 0.137, 0.024, 0.061, 0, s * 0.11);
    batchSolids(wing);
    wing.position.set(s * 0.099, 0.282, 0.086);
    plumagePatch(foot, 0x493831, 0, -0.056, 0.012, 0.012, 0.066, 0.012, -0.22, 0, 7);
    for (const d of [-1, 1])
      plumagePatch(foot, 0x503f34, d * 0.012, -0.113, 0.052, 0.009, 0.009, 0.044, 0, d * 0.35, 7);
    batchSolids(foot);
    foot.position.set(s * 0.049, 0.128, -0.008);
    torso.add(wing, foot);
    return { wing, foot, s };
  });
  batchSolids(head);
  head.position.set(0, 0.367, 0.096);
  torso.add(head);
  torso.traverse((o) => {
    o.castShadow = false;
  });
  return { torso, head, limbs };
}

type Phase = 'away' | 'landing' | 'perched' | 'walking' | 'looking' | 'greeting' | 'departing';
const durations = {
  landing: 2.16,
  perched: 2.8,
  walking: 2.22,
  looking: 3.4,
  greeting: 2.3,
  departing: 2.06,
};
export function gateBird(shadow: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial>) {
  const group = new T.Group();
  const { torso, head, limbs } = makeBulbul();
  group.name = '白頭翁';
  group.visible = false;
  group.add(torso, shadow);
  let phase: Phase = 'away',
    time = 0,
    clock = 0,
    wait = 1.15,
    direction = 1,
    progress = 0,
    liftOff = 0,
    approachLeft = 0;
  let startZ: number, runIn: number;
  const change = (next: Phase) => {
    phase = next;
    time = 0;
  };
  function hide() {
    group.visible = false;
    change('away');
    wait = 1.2;
  }
  function approachable(guest: Point) {
    const { x, z } = group.position;
    return (
      (phase === 'perched' || phase === 'walking' || phase === 'looking') &&
      Math.hypot(guest[0] - x, guest[1] - z) < 4.2
    );
  }
  function update(dt: number, guest: Point, host: Point, allowed: boolean, portrait: boolean) {
    if (!allowed) {
      if (group.visible) hide();
      return;
    }
    if (phase === 'away') {
      wait -= dt;
      if (wait > 0 || Math.abs(guest[0]) > 4.6 || guest[1] < 7 || guest[1] > gateZ + 3.5) return;
      // Keep the landing in frame on a phone. Lock this route until takeoff
      // so resizing midway through a visit cannot move the bird.
      startZ = gateZ - (portrait ? 3.08 : 2.65);
      runIn = portrait ? 0.87 : 1.8;
      const clear = (sign: number) =>
        [guest, host].every(
          ([x, z]) =>
            Math.hypot(x - sign * T.MathUtils.clamp(x * sign, runIn - 1.26, runIn), z - startZ - 0.21) > 0.92,
        );
      if (!clear(-direction)) {
        if (!clear(direction)) return;
        direction *= -1;
      }
      progress = approachLeft = 0;
      group.visible = true;
      change('landing');
    }
    clock += dt;
    time += dt;
    const flightIn = phase === 'landing',
      flightOut = phase === 'departing';
    const t = Math.min(1, time / durations[phase]);
    if (phase === 'walking') progress = t - sin(12 * PI * t) / (12 * PI);
    // Keep the feet on the pavement while one leg swings through at a time.
    const step = phase === 'walking' ? sin(6 * PI * t) : 0;
    const incoming = flightIn ? 1 - t : 0,
      outgoing = flightOut ? t : 0;
    const greeting = phase === 'greeting';
    const hop = greeting ? Math.max(0, sin((t - 0.12) * PI * 4)) : 0;
    const flight = 0.58 * hop + smooth(incoming, 0, 0.16) + smooth(outgoing, 0, 0.14);
    const rise = incoming ** 2 * 7.6 + (flightOut ? liftOff + outgoing ** 1.52 * 7.6 : 0);
    const inPath = flightOut ? approachLeft : incoming;
    const x = direction * (-runIn + progress * 1.26 - 5.6 * inPath ** 1.55 + 7.1 * outgoing ** 1.73);
    const z = startZ + progress * 0.42 - 4.3 * inPath ** 2 - 3.4 * outgoing ** 2;
    group.position.set(x, 0, z);
    group.rotation.y = direction * (1.24 - 0.34 * incoming + 0.87 * smooth(outgoing, 0, 0.52));
    if (greeting) {
      const facing = Math.atan2(guest[0] - x, guest[1] - z);
      const turn = facing - group.rotation.y;
      group.rotation.y += Math.atan2(sin(turn), cos(turn)) * smooth(t, 0, 0.22) * (1 - smooth(t, 0.8, 1));
    }
    torso.position.y = rise + 0.17 * hop + 0.022 * Math.abs(step) + 0.018 * flight * sin(clock * 32);
    torso.rotation.x = 0.18 * incoming - 0.19 * flight - 0.31 * outgoing + 0.046 * Math.abs(step);
    const peck = phase === 'looking' ? Math.pow(Math.max(0, sin(t * PI * 2)), 4) : 0;
    torso.rotation.x += peck * 0.63;
    torso.position.y += peck * 0.032;
    head.rotation.set(
      0.055 * cos(clock * 4) + 0.72 * peck,
      (1 - flight) * (-0.21 + 0.47 * sin(clock * 3)) * direction,
      0.15 * sin(clock * 5) * (1 - flight),
    );
    if (greeting) head.rotation.z += 0.45 * sin(PI * t);
    head.position.z = 0.096 + 0.023 * Math.abs(step);
    for (const { s, wing, foot } of limbs) {
      const fold = 1 - flight;
      wing.rotation.set(-1.15 * fold, 1.46 * fold * s, s * flight * (0.12 + 0.89 * sin(clock * 32)), 'ZYX');
      wing.scale.x = 1 - 0.29 * fold;
      foot.rotation.x = 1.14 * flight + s * 0.52 * step - peck * 0.63;
      foot.position.z = -0.008 - 0.078 * peck;
      foot.position.y = 0.128 + 0.027 * Math.max(0, s * step);
    }
    shadow.scale.set(0.42, 0.49, 1);
    shadow.material.opacity = 0.8 * (1 - smooth(rise, 0, 1.8));
    shadow.visible = rise < 1.8;
    // Spook from the current footfall, without restarting at the end of the path.
    if (!flightOut && rise < 0.25 && [guest, host].some(([a, b]) => Math.hypot(a - x, b - z) < 0.68)) {
      liftOff = rise;
      approachLeft = incoming;
      change('departing');
    } else if (t >= 1) {
      if (flightIn) change('perched');
      else if (phase === 'perched') change('walking');
      else if (phase === 'walking') change('looking');
      else if (phase === 'looking' || greeting) {
        liftOff = 0;
        change('departing');
      } else {
        group.visible = false;
        change('away');
        direction *= -1;
        wait = 14 + Math.random() * 9;
      }
    }
  }
  return {
    group,
    update,
    hide,
    approachable,
    greet: () => change('greeting'),
    stats: () => ({ phase, x: group.position.x, y: torso.position.y, z: group.position.z, progress }),
  };
}
