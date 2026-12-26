import * as T from 'three';
import { hostProps } from './hostProps';
import { armSolver } from './reach';
import { readingPhone } from './phone';
import { cycleMotion, courses } from './cycling';
import {
  byId,
  distance,
  guideRoute,
  walkable,
  strollerSpot,
  stools,
  stoolZ,
  barDock,
  tree,
  type Point,
} from './navigation';
import { serveCup } from './cups';
import type { Rig, Pose } from './actor';
import type { world } from './world';
import type { companions, Pet } from './companions';

type Host = { pos: Point; path: Point[]; look: number; dir: number; moved: number; base: T.Group; rig: Rig };
type Pastime =
  | Pet
  | 'bike'
  | 'stroller'
  | 'phone'
  | 'coffee'
  | 'collection'
  | 'browse'
  | 'call'
  | 'tree'
  | 'arcade'
  | 'photo'
  | 'book'
  | 'meal'
  | 'laptop'
  | 'vacuum'
  | 'hose'
  | 'feed';
const choices: Pastime[] = [
  'cat',
  'dog',
  'coffee',
  'collection',
  'stroller',
  'bike',
  'phone',
  'browse',
  'call',
  'tree',
  'arcade',
  'photo',
  'book',
  'meal',
  'laptop',
  'vacuum',
  'hose',
];
const { smoothstep, lerp } = T.MathUtils;
const rack = byId('bike').target;
const docks: Partial<Record<Pastime, Point>> = {
  photo: [-0.67, 15.74],
  tree: [2.55, 3.25],
  arcade: [-1.76, 1.93],
  book: [-10.18, 8.13],
  meal: barDock(2),
  laptop: [9.61, 5.63],
  vacuum: [0.26, 6.47],
  hose: [-2.06, 9.48],
  feed: [-2.19, -7.28],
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
  fed = () => {},
) {
  let current: Pastime | undefined,
    t = 0,
    approach = 0,
    stroked = -1;
  const props = hostProps(jack.base, campus);
  const bag: Pastime[] = [];
  let last: Pastime | undefined,
    drank = false;
  const face = (p: Point) => Math.atan2(p[0] - jack.pos[0], p[1] - jack.pos[1]);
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
    props.hide(current === 'feed');
    last = current;
    drank = false;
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
    if (current === 'feed' && t) jack.pos = docks.feed;
    current = undefined;
    stroked = -1;
    t = approach = 0;
  }
  function start(guest: Point, strollerAvailable: boolean, feed = false) {
    if (current) return;
    if (!bag.length) bag.push(...choices);
    const options: { action: Pastime; path: Point[]; score: number }[] = [];
    const candidates: Pastime[] = feed ? ['feed'] : bag;
    for (const action of candidates) {
      if (action === last && !feed) continue;
      if (action === 'tree' && campus.ordinary.visible) continue;
      if ((action === 'stroller' || action === 'feed') && !strollerAvailable) continue;
      if (pets.asleep && (action === 'cat' || action === 'dog')) continue;
      if ((action === 'cat' || action === 'dog' || action === 'bike') && !pets.availableForJack) continue;
      if (action === 'bike' || action === 'stroller') {
        const path = action === 'bike' ? track : pushRoute;
        if (path.some((p) => Math.hypot(p.x - guest[0], p.z - guest[1]) < 1.35)) continue;
      }
      const dock = docks[action];
      let path: Point[] = [],
        length = 0;
      if (dock) {
        if (!walkable(dock, guest) || distance(dock, guest) < 1.23) continue;
        if (distance(jack.pos, dock) > 0.05) {
          path = guideRoute(jack.pos, dock, guest);
          if (!path.length || distance(path.at(-1), dock) > 0.05) continue;
          length = path.reduce((sum, p, i) => sum + distance(i ? path[i - 1] : jack.pos, p), 0);
        }
      }
      const away = distance(guest, dock || jack.pos);
      options.push({ action, path, score: length + 0.52 * away + Math.random() * 13 });
    }
    if (!options.length) {
      if (!feed) bag.length = 0;
      return;
    }
    const choice = options.reduce((a, b) => (a.score < b.score ? a : b));
    current = choice.action;
    jack.path = choice.path;
    if (!feed) bag.splice(bag.indexOf(current), 1);
    safe = jack.pos;
    jack.look = face(guest);
    if (current === 'cat' || current === 'dog') pets.invite(current);
    if (current === 'coffee' && jack.rig.cup) serveCup(jack.rig.cup, '美式咖啡', 'hot');
  }
  function update(dt: number) {
    if (!current) return;
    if (current === 'tree' && campus.ordinary.visible) return stop();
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
    } else if (current === 'feed') {
      jack.look = Math.PI - 0.21;
      if (t >= 3.75 && !drank) {
        drank = true;
        fed();
      }
      if (t > 11.72) stop();
    } else if (current === 'tree') {
      jack.look = face(tree);
      if (t > 7) stop();
    } else if (current === 'arcade' || current === 'photo' || current === 'hose' || current === 'vacuum') {
      jack.look =
        current === 'arcade'
          ? Math.PI
          : current === 'hose'
            ? -0.21
            : current === 'vacuum'
              ? 0.38
              : 0.07 + 0.18 * Math.sin(t * 0.82);
      if (t > 9) stop();
    } else if (current === 'book' || current === 'meal' || current === 'laptop') {
      jack.look = current === 'laptop' ? Math.PI / 2 : 0;
      if (t > 10.94) stop();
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
    if (current === 'feed') {
      const step = smoothstep(t, 0, 1.1) * (1 - smoothstep(t, 10.5, 11.7));
      jack.base.position.lerp(target.set(-1.984, 0, -8.046), step);
      // Turn out of the bay only after the baby has cleared the canopy.
      const turn = smoothstep(t, 2.21, 3.24) * (1 - smoothstep(t, 8.52, 9.56));
      jack.base.rotation.y -= 2.34 * turn;
      return ['idle', 0];
    }
    if (current === 'arcade')
      jack.base.position.z = lerp(jack.pos[1], 1.404, smoothstep(t, 0, 0.68) * (1 - smoothstep(t, 8.16, 9)));
    if (current === 'book' || current === 'meal' || current === 'laptop') {
      const sit = smoothstep(t, 0.18, 1.16) * (1 - smoothstep(t, 9.89, 10.93));
      const seat =
        current === 'meal'
          ? target.set(stools[2], 0.211, stoolZ)
          : current === 'book'
            ? target.set(-10.18, 0, 6.8)
            : target.set(9.61, 0, 7);
      jack.base.position.lerp(seat, sit);
      return ['sit', sit];
    }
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
    const lift = smoothstep(t, 0.17, 1.13) * (1 - smoothstep(t, 5.13, 6.06));
    if (current === 'browse') phone.read(rig, t, false, lift, 0);
    if (current === 'call' || current === 'photo')
      phone.use(
        rig,
        current === 'photo',
        current === 'photo' ? smoothstep(t, 1.04, 2.12) * (1 - smoothstep(t, 7.43, 8.46)) : lift,
      );
    if (current === 'tree') {
      head.rotation.x -= 0.31 + 0.17 * Math.sin(t);
      head.rotation.y += 0.23 * Math.sin(t * 1.4);
    }
    props.animate(current, rig, t);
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
