import * as T from 'three';
import type { Rig } from './actor';
import type { world } from './world';
import { type Point, route, stoolZ } from './navigation';
import { armSolver } from './reach';

type Host = { base: T.Group; pos: Point; path: Point[]; look: number; rig: Rig };
const smooth = T.MathUtils.smoothstep;

// Use the meal's own meshes during service. A drink received at the counter
// travels with the visitor, so Jack brings just the plate on that trip.
export function tableService({ refreshments: tray, cupSetting, mug }: ReturnType<typeof world>, host: Host) {
  const reach = armSolver(0.51);
  const centre = new T.Vector3(),
    destination = new T.Vector3(),
    offset = new T.Vector3();
  const startCup = new T.Vector3(),
    saucer = mug.position.clone();
  const wrist = new T.Vector3(),
    inverse = new T.Quaternion();
  const seat = { pos: [0, 0] as Point, path: [], moved: 0, dir: 0, look: 0 };
  let dock: Point;
  let collecting = false,
    putAway = Infinity;
  let serving = false,
    ordered = false,
    started = 0,
    arrived = Infinity,
    yaw = 0;
  function start(time: number, bench: boolean, left: boolean, hasCup: boolean, guest: Rig, barX?: number) {
    serving = true;
    collecting = false;
    ordered = hasCup;
    started = time;
    arrived = Infinity;
    yaw = tray.rotation.y;
    destination.copy(tray.position);
    offset.set(ordered ? 0.174 : 0, 0, 0);
    centre.copy(offset).applyQuaternion(tray.quaternion).add(destination);
    dock =
      barX !== undefined
        ? [barX, 0.48]
        : bench
          ? [-9.47, 8.09]
          : [left ? 10.49 : 11.11, ordered && !left ? 8.28 : 5.72];
    // Plan against the occupied chair, not the empty spot in the aisle
    // that the visitor will return to when standing up.
    seat.pos = barX !== undefined ? [barX, stoolZ] : bench ? [-10.18, 6.8] : [left ? 9.61 : 11.99, 7];
    host.path = route(host.pos, dock, seat.pos);
    if (ordered && guest.cup) {
      guest.cup.getWorldPosition(startCup);
      cupSetting.worldToLocal(startCup);
    }
  }
  function faceTable(time: number) {
    if (host.path.length) return;
    host.look = Math.atan2(centre.x - host.pos[0], centre.z - host.pos[1]);
    if (!Number.isFinite(arrived)) arrived = time;
  }
  // Return to the same serving side, then reverse the reach. This time
  // Jack takes both dishes, including any cup the guest brought along.
  function collect(time: number) {
    if (!tray.visible || serving || collecting) return;
    ordered = false;
    centre.copy(destination);
    collecting = true;
    putAway = Infinity;
    started = time;
  }
  function update(time: number, guest: Rig, reduced: boolean, greeting = false) {
    const age = time - started;
    const t = collecting ? (reduced ? 0 : Math.max(0, 2.4 - age)) : reduced ? 2 : time - arrived;
    if (collecting) {
      if (t > 0) faceTable(time);
      if (!greeting && !host.path.length && t === 0 && !Number.isFinite(putAway)) putAway = time;
      if (time >= putAway + (reduced ? 0 : 0.46)) {
        collecting = tray.visible = cupSetting.visible = false;
        return false;
      }
    }
    const { base, rig } = host;
    const { group, joints } = rig;
    const lower = smooth(t, 0.32, 1.22);
    const release = smooth(t, 1.27, 1.87);
    const lean = smooth(t, 0.28, 1.13) * (1 - smooth(t, 1.44, 2));
    // Take a short last step into the space reserved around the furniture.
    const dx = centre.x - host.pos[0],
      dz = centre.z - host.pos[1];
    const step = Math.max(0, 1 - 0.73 / Math.max(0.001, Math.hypot(dx, dz))) * lean;
    base.position.x += dx * step;
    base.position.z += dz * step;
    const angle = base.rotation.y;
    const delta = yaw - angle;
    tray.rotation.y = lower === 1 ? yaw : angle + Math.atan2(Math.sin(delta), Math.cos(delta)) * lower;
    // Keep the tray above the taller counter lip while turning in the aisle.
    const highBar = destination.y > 1;
    tray.position.set(0, (highBar ? 1.205 : 1.087) + 0.009 * Math.sin(age * 9), highBar ? 0.39 : 0.435);
    tray.position.applyQuaternion(base.quaternion).add(base.position).lerp(centre, lower);
    tray.position.y += 0.06 * Math.sin(Math.PI * lower);
    if (Number.isFinite(putAway) && collecting)
      tray.position.y -= (highBar ? 0.018 : 0.19) * smooth(time - putAway, 0, 0.46);
    tray.visible = true;
    if (joints && !reduced) {
      const pitch = 0.41 * lean;
      group.rotation.x = pitch;
      group.position.z = -0.78 * Math.sin(pitch);
      group.position.y += 0.78 * (1 - Math.cos(pitch));
      for (const [hip] of joints.legs) hip.rotation.x -= pitch;
      joints.head.rotation.x += 0.08 + 0.13 * lean;
      inverse.copy(group.quaternion).invert();
      for (const [i, arm] of joints.arms.entries()) {
        const side = i ? 1 : -1;
        wrist.set(side * (ordered ? 0.136 : 0.182), ordered ? -0.025 : -0.062, -0.083);
        wrist.applyQuaternion(base.quaternion).add(tray.position);
        base.worldToLocal(wrist);
        wrist.sub(group.position).applyQuaternion(inverse);
        reach(arm, wrist, side, 1 - release, 0.3);
      }
    }
    if (ordered) {
      // Keep the cup on the visitor's side throughout the handoff.
      if (guest.cup) guest.cup.visible = false;
      const put = reduced ? 1 : smooth(age, 0.08, 0.89);
      mug.position.copy(startCup).lerp(saucer, put);
      mug.position.y += 0.14 * Math.sin(Math.PI * put);
      if (put < 1 && guest.joints) {
        wrist.set(0.087, 0.084, 0).add(mug.position);
        cupSetting.localToWorld(wrist);
        guest.group.worldToLocal(wrist);
        wrist.z -= 0.076;
        reach(guest.joints.arms[1], wrist, 1, 1 - smooth(put, 0.8, 1), 0.37);
      }
      tray.position.sub(wrist.copy(offset).applyQuaternion(tray.quaternion));
    } else {
      cupSetting.position.copy(tray.position);
      cupSetting.quaternion.copy(tray.quaternion);
    }
    cupSetting.visible = true;
    if (collecting || t < 2) return false;
    tray.position.copy(destination);
    serving = false;
    return true;
  }
  return {
    start,
    collect,
    get clearing() {
      return collecting;
    },
    get pickup() {
      return tray.visible && !serving && !collecting ? dock : undefined;
    },
    faceTable,
    update,
    seat,
    get active() {
      return serving;
    },
    get phase() {
      if (collecting) return 'clearing';
      return !serving ? undefined : Number.isFinite(arrived) ? 'placing' : 'carrying';
    },
    stop() {
      serving = collecting = false;
      putAway = Infinity;
    },
  };
}
