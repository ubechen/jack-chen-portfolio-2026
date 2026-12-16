import * as T from 'three';
import { armSolver } from './reach';
import { readingPhone } from './phone';
import { cycleMotion, courses } from './cycling';
import { byId, distance, guideRoute, walkable, strollerSpot, type Point } from './navigation';
import { serveCup } from './cups';
import type { Rig, Pose } from './actor';
import type { world } from './world';
import type { companions, Pet } from './companions';

type Host = { pos: Point; path: Point[]; look: number; dir: number; moved: number; base: T.Group; rig: Rig };
type Pastime = Pet | 'bike' | 'stroller' | 'phone' | 'coffee' | 'collection';
const choices: Pastime[] = ['cat', 'dog', 'coffee', 'collection', 'stroller', 'bike', 'phone'];
const { smoothstep, lerp } = T.MathUtils;
const rack = byId('bike').target;
const docks: Partial<Record<Pastime, Point>> = {
  phone: [-10.2, 8.13],
  collection: [7.96, 8.33],
  stroller: [-2.19, -7.28],
  bike: [-0.5, -6.31],
};
// Approach along the narrow path beside the rack. Turn around on the plaza,
// and roll the pushchair back to the same bay before releasing its handle.
const walk = new T.CatmullRomCurve3(
  [
    strollerSpot,
    [-2.02, -8.15],
    [-2.15, -6.95],
    [-1.89, -5.55],
    [-0.55, -3.91],
    [0.2, -2.49],
    [0.12, 0.65],
    [0.01, 3.59],
    [-1.28, 4.63],
    [-3.63, 4.33],
    [-4.03, 3.32],
    [-3.69, 1.5],
    [-3.66, -1.52],
    [-3.92, -3.4],
    [-3.54, -4.67],
    [-2.21, -6.46],
    [-2.12, -7.68],
    strollerSpot,
  ].map(([x, z]) => new T.Vector3(x, 0, z)),
);
const track = courses.leisure.path.getSpacedPoints(108);
const pushRoute = walk.getSpacedPoints(80);
export function leisureTime(
  jack: Host,
  campus: ReturnType<typeof world>,
  pets: ReturnType<typeof companions>,
) {
  let current: Pastime | undefined,
    t = 0,
    approach = 0,
    stroked = -1;
  const bag: Pastime[] = [];
  const phone = readingPhone(),
    reach = armSolver(),
    cycle = cycleMotion();
  const { pram, bike } = campus;
  const parking = pram.position.clone(),
    pramYaw = pram.rotation.y;
  const stand = bike.group.position.clone(),
    bikeYaw = bike.group.rotation.y;
  const pos = new T.Vector3(),
    forward = new T.Vector3(),
    target = new T.Vector3();
  const inv = new T.Quaternion();
  let safe: Point;
  const petVisit = () => current === 'cat' || current === 'dog';
  function stop() {
    if (!current) return;
    if (petVisit()) pets.release();
    phone.hide();
    if (current === 'stroller') {
      pram.position.copy(parking);
      pram.rotation.y = pramYaw;
    }
    if (current === 'bike') {
      bike.group.position.copy(stand);
      bike.group.rotation.y = bikeYaw;
      bike.rearWheel.rotation.x = bike.frontWheel.rotation.x = bike.crank.rotation.x = 0;
    }
    jack.path = [];
    if (!walkable(jack.pos)) jack.pos = safe;
    current = undefined;
    stroked = -1;
    t = approach = 0;
  }
  function start(guest: Point, strollerAvailable: boolean) {
    if (current) return;
    if (!bag.length) {
      bag.push(...choices);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    for (let i = bag.length - 1; i >= 0; i--) {
      const action = bag[i];
      if (action === 'stroller' && !strollerAvailable) continue;
      if (pets.asleep && (action === 'cat' || action === 'dog')) continue;
      if ((action === 'cat' || action === 'dog' || action === 'bike') && !pets.availableForJack) continue;
      if (action === 'bike' || action === 'stroller') {
        const path = action === 'bike' ? track : pushRoute;
        if (path.some((p) => Math.hypot(p.x - guest[0], p.z - guest[1]) < 1.35)) continue;
      }
      const dock = docks[action];
      if (dock) {
        if (!walkable(dock, guest)) continue;
        const path = guideRoute(jack.pos, dock, guest);
        if (!path.length || distance(path.at(-1), dock) > 0.05) continue;
        jack.path = path;
      }
      current = action;
      bag.splice(i, 1);
      safe = jack.pos;
      if (action === 'cat' || action === 'dog') pets.invite(action);
      if (action === 'coffee' && jack.rig.cup) serveCup(jack.rig.cup, '美式咖啡', 'hot');
      return;
    }
    // A visitor parked in the cycle lane must not block the rest of the loop.
    bag.length = 0;
  }
  function update(dt: number) {
    if (!current) return;
    if (jack.path.length) {
      approach += dt;
      if (approach > 16) stop();
      return;
    }
    t += dt;
    if (petVisit()) {
      if (stroked < 0 && pets.pet(jack.pos)) stroked = t;
      if ((stroked > 0 && t - stroked > 3.4) || t > 10) stop();
      return;
    }
    if (current === 'bike') {
      const seconds = Math.max(0, t - 0.62);
      cycle.sample('leisure', seconds);
      const blend = smoothstep(t, 0, 0.62);
      const [x, z] = docks.bike;
      bike.group.position.set(cycle.position.x - rack[0], stand.y, cycle.position.z - rack[1]);
      bike.group.rotation.y = cycle.yaw;
      bike.frontWheel.rotation.x = bike.rearWheel.rotation.x = cycle.roll;
      bike.crank.rotation.x = cycle.roll * 0.72;
      jack.pos = [lerp(x, cycle.position.x, blend), lerp(z, cycle.position.z, blend)];
      jack.look = cycle.yaw;
      if (seconds >= courses.leisure.seconds) {
        jack.pos = docks.bike;
        stop();
      }
    } else if (current === 'stroller') {
      const u = T.MathUtils.clamp((t - 1.65) / 21, 0, 1);
      walk.getPointAt(u, pos);
      walk.getTangentAt(u, forward);
      const angle = Math.atan2(forward.x, forward.z);
      const end = smoothstep(t, 22.65, 23.75);
      pram.position.copy(pos);
      pram.rotation.y = lerp(lerp(pramYaw, angle, smoothstep(t, 0.73, 1.65)), pramYaw, end);
      const yaw = pram.rotation.y;
      const blend = smoothstep(t, 0, 1.58) * (1 - end);
      const [x, z] = docks.stroller;
      const center = lerp(x, pos.x - Math.sin(yaw) * 0.968, blend);
      jack.pos = [center - 0.31 * Math.sin(blend * Math.PI), lerp(z, pos.z - Math.cos(yaw) * 0.968, blend)];
      jack.look = yaw;
      jack.moved = dt * (t < 1.65 || t > 22.65 ? 1.58 : 1.42);
      if (t > 23.75) {
        jack.pos = docks.stroller;
        stop();
      }
    } else if (current === 'collection') {
      jack.look = Math.PI + Math.sin(t * 1.32) * 0.13;
      if (t > 6.8) stop();
    } else if (current === 'phone') {
      jack.look = 0;
      if (t > 9.1) stop();
    } else if (t > 6.1) stop();
    if (current && walkable(jack.pos)) safe = jack.pos;
  }
  function pose(): [Pose, number] | undefined {
    if (!current || jack.path.length || !t) return;
    if (current === 'phone') {
      const sit = smoothstep(t, 0.34, 1.16) * (1 - smoothstep(t, 8.35, 9.08));
      jack.base.position.z = lerp(docks.phone[1], 6.8, sit);
      return ['sit', sit];
    }
    if (current === 'coffee') return ['coffee', 0];
    if (current === 'bike') {
      jack.base.rotation.y = cycle.yaw;
      return ['ride', bike.crank.rotation.x];
    }
  }
  function after() {
    const { rig } = jack;
    if (!current || jack.path.length || !t || !rig.joints) return;
    const { arms, head } = rig.joints;
    if (current === 'phone') phone.read(rig, t - 1.16, false, 1 - smoothstep(t, 7.6, 8.34), 0);
    if (current === 'collection') {
      head.rotation.x = 0.13 + 0.24 * Math.sin(1.24 * t);
      head.rotation.y = 0.18 * Math.sin(1.92 * t);
    }
    if (current === 'stroller') {
      const grip = smoothstep(t, 0.97, 1.65) * (1 - smoothstep(t, 22.63, 23.1));
      for (const s of [-1, 1]) {
        target.set(s * 0.18, 1.277, 0.359).sub(rig.group.position);
        reach(arms[s > 0 ? 1 : 0], target, s, grip, 0);
      }
      head.rotation.x += 0.16 * grip;
    }
    if (current === 'coffee' && rig.cup) {
      const phase = t % 3;
      const sip = smoothstep(phase, 0.54, 1.42) * (1 - smoothstep(phase, 1.78, 2.61));
      const cup = rig.cup;
      head.rotation.x -= sip * 0.145;
      arms[0][0].rotation.set(-0.14, 0, -0.14);
      arms[0][1].rotation.set(-0.24, 0, 0);
      target.set(0.132, 1.02 + 0.393 * sip, 0.402 - 0.106 * sip);
      reach(arms[1], target, 1, smoothstep(t, 0, 0.33), 0.6 * sip);
      const [shoulder, elbow, wrist] = arms[1];
      inv.copy(shoulder.quaternion).multiply(elbow.quaternion).multiply(wrist.quaternion).invert();
      cup.quaternion.copy(inv);
      cup.rotateX(-0.54 * sip);
      cup.position.set(-0.081, -0.041, 0.026).applyQuaternion(inv);
    }
  }
  return {
    get current() {
      return current;
    },
    get age() {
      return t;
    },
    petVisit,
    stop,
    start,
    update,
    pose,
    after,
  };
}
