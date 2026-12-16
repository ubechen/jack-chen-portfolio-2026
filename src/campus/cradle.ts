import * as T from 'three';
import { armSolver } from './reach';
import type { Rig } from './actor';
import type { world } from './world';

const smooth = T.MathUtils.smoothstep;
// One reversible timeline for lowering the rail, lifting the child and turning
// to the guest. Reversing midway puts the same swaddle back on the pillow.
export function cradle({ baby, rail }: ReturnType<typeof world>, { group, joints }: Rig) {
  const pillow = baby.position.clone(),
    railY = rail.position.y;
  const hold = new T.Vector3(),
    palm = new T.Vector3(),
    pose = new T.Euler();
  // Flare the elbows so the sleeves also clear the rail.
  const reach = armSolver(2.8);
  let progress = 0;
  function reset() {
    progress = 0;
    baby.position.copy(pillow);
    baby.quaternion.identity();
    rail.position.y = railY;
  }
  function update(dt: number, time: number, present: boolean, reduced: boolean) {
    if (!joints || (!present && progress === 0)) return;
    // Finish putting the baby back before the short walk to the next stand ends.
    progress = reduced ? +present : T.MathUtils.clamp(progress + (present ? dt / 3.15 : -dt / 1.4), 0, 1);
    const base = group.parent!;
    const faceBed = smooth(progress, 0, 0.17),
      raise = smooth(progress, 0.125, 0.305),
      reachIn = smooth(progress, 0.31, 0.49),
      under = smooth(progress, 0.38, 0.51),
      lift = smooth(progress, 0.52, 0.79),
      turn = smooth(progress, 0.78, 1);
    const taking = reachIn * (1 - smooth(progress, 0.55, 0.74));
    const rock = reduced ? 0 : turn * Math.sin(time * 2.42);
    // The front panel slides into the stand. Wait for clearance before
    // leaning in, and leave it down until both hands are back outside.
    rail.position.y = railY - 0.635 * smooth(progress, 0.01, 0.23);
    const facing = base.rotation.y;
    const delta = Math.atan2(Math.sin(Math.PI - facing), Math.cos(Math.PI - facing));
    base.rotation.y = facing + delta * faceBed * (1 - turn);
    base.position.z -= 0.32 * smooth(progress, 0.28, 0.48) * (1 - smooth(progress, 0.57, 0.75));
    group.rotation.x = 0.42 * taking;
    group.position.z = -0.78 * Math.sin(group.rotation.x);
    group.position.y += 0.78 * (1 - Math.cos(group.rotation.x));
    for (const [hip] of joints.legs) hip.rotation.x -= group.rotation.x;
    joints.head.rotation.x += 0.08 * taking + 0.17 * turn + rock * 0.06;
    joints.head.rotation.y += 0.18 * turn;
    if (!raise) return;
    // Stay above the front rail until both hands and the swaddle clear it.
    hold.set(0.026 * rock, 1.123 + 0.014 * rock, 0.362);
    base.localToWorld(hold);
    baby.parent!.worldToLocal(hold);
    baby.position.copy(pillow).lerp(hold, lift);
    baby.position.y += 0.19 * Math.sin(lift * Math.PI);
    baby.quaternion
      .copy(base.quaternion)
      .multiply(
        orientation.setFromEuler(pose.set(0.54 * lift, Math.PI, (0.22 + 0.035 * rock) * lift, 'XZY')),
      );
    if (!lift) baby.quaternion.identity();
    baby.updateWorldMatrix(true, false);
    for (const [i, arm] of joints.arms.entries()) {
      const side = i ? 1 : -1;
      palm.set(i ? -0.212 : 0.161, -0.124, 0.02);
      baby.localToWorld(palm);
      base.worldToLocal(palm);
      palm.z -= 0.094;
      palm.x += side * 0.026;
      // Raise both palms on Jack's side of the cot first. Advance above
      // the rim, then reach under the swaddle. Reverse on departure.
      palm.x = T.MathUtils.lerp(side * 0.263, palm.x, reachIn);
      palm.y = T.MathUtils.lerp(1.36, palm.y, smooth(progress, 0.33, 0.435));
      palm.z = T.MathUtils.lerp(0.32, palm.z, under);
      base.localToWorld(palm);
      group.worldToLocal(palm);
      reach(arm, palm, side, raise, 0.48 + taking * 0.045);
    }
  }
  const orientation = new T.Quaternion();
  return {
    reset,
    update,
    get progress() {
      return progress;
    },
  };
}
