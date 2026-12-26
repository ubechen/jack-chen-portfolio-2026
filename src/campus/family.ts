import * as T from 'three';
import { makeMother, type Rig } from './actor';
import { armSolver } from './reach';
import { strollerSpot } from './navigation';
import { contact, type world } from './world';

export function babyHours(hour: number) {
  const home = hour >= 21 || hour < 8;
  return { home, asleep: home || (hour >= 12 && hour < 15) };
}

// The clock determines the destination. The trip runs in real seconds,
// including when the visitor skips several hours on the time slider.
export function familyTrip(campus: ReturnType<typeof world>) {
  const { pram, parking } = campus;
  const [x, z] = strollerSpot,
    door = -19.64,
    parkedYaw = pram.rotation.y;
  const mother = new T.Group(),
    wrist = new T.Vector3(),
    reach = armSolver();
  mother.name = 'Mother';
  mother.visible = false;
  campus.root.add(mother);
  let rig: Rig;
  let home: boolean,
    desired: boolean,
    nap: boolean,
    delay = 0;
  let journey: 'pickup' | 'return' | undefined;
  let time = 0;
  const { smoothstep, lerp } = T.MathUtils;
  const onFoot = 3.95,
    turning = 1.38,
    pushing = 5.65;
  const length = onFoot + turning + pushing;
  function settle(atHome: boolean) {
    home = atHome;
    journey = undefined;
    mother.visible = false;
    parking.visible = home;
    pram.position.set(x, 0, z);
    pram.rotation.y = parkedYaw;
  }
  function clock(hour: number, reduced: boolean) {
    const schedule = babyHours(hour);
    nap = schedule.asleep;
    campus.sleep(nap);
    if (desired !== schedule.home) delay = 0.28;
    desired = schedule.home;
    if (home === undefined || (reduced && (journey || home !== desired))) settle(desired);
  }
  function advance(dt: number, reduced: boolean) {
    if (reduced && (journey || home !== desired)) settle(desired);
    if (!journey) {
      if (home === desired || (delay -= dt) > 0) return;
      // Build this rig only on a crossing, not on every campus load.
      if (!rig) {
        rig = makeMother();
        rig.group.traverse((o) => (o.castShadow = false));
        mother.add(rig.group, contact());
      }
      time = 0;
      journey = desired ? 'pickup' : 'return';
      mother.visible = true;
      parking.visible = false;
    }
    time += dt;
    const out = journey === 'pickup';
    const t = out ? time : length - time;
    const foot = smoothstep(t, onFoot - 0.52, onFoot + 0.04);
    const handle = smoothstep(t, onFoot, onFoot + turning);
    const road = T.MathUtils.clamp((t - onFoot - turning) / pushing, 0, 1);
    // Linear cruise with a short ease at each end.
    const ramp = 0.12;
    const s =
      (road < ramp
        ? (road * road) / (2 * ramp)
        : road > 1 - ramp
          ? 1 - ramp - (1 - road) ** 2 / (2 * ramp)
          : road - ramp / 2) /
      (1 - ramp);
    const yaw = lerp(parkedYaw, out ? Math.PI : 0, handle);
    pram.rotation.y = yaw;
    pram.position.z = lerp(z, door, s);
    const mx = x - Math.sin(yaw) * 0.968,
      mz = pram.position.z - Math.cos(yaw) * 0.968;
    const walk = Math.min(1, t / onFoot);
    const px = lerp(x - 0.11 - 0.46 * walk, mx, foot);
    const pz = lerp(lerp(door, z - 1.01, walk), mz, foot);
    const distance =
      mother.visible && time > dt ? Math.hypot(px - mother.position.x, pz - mother.position.z) : 0;
    mother.position.set(px, 0, pz);
    mother.rotation.y = lerp(out ? 0 : Math.PI, yaw, foot);
    rig.animate(dt, distance > 0.0001 ? 'walk' : 'idle', distance, 0);
    const grip = smoothstep(t, onFoot - 0.28, onFoot + 0.09);
    if (grip && rig.joints) {
      for (const side of [-1, 1]) {
        wrist.set(0.18 * side, 1.277, 0.359).sub(rig.group.position);
        reach(rig.joints.arms[side > 0 ? 1 : 0], wrist, side, grip, 0);
      }
      rig.joints.head.rotation.x += 0.15 * grip;
    }
    if (time >= length) settle(out);
  }
  return {
    clock,
    advance,
    get available() {
      return !desired && !nap && !home && !journey;
    },
    get moving() {
      return !!journey;
    },
    get away() {
      return home && !journey;
    },
    stats: () => ({
      state: journey || (home ? 'home' : 'parked'),
      time,
      sign: parking.visible,
      position: pram.position.toArray(),
      mother: mother.visible ? mother.position.toArray() : null,
      roll: campus.wheels.map((w) => w.rotation.x),
    }),
    dispose: () => rig?.dispose(),
  };
}
