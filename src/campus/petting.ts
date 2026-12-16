import * as T from 'three';
import { armSolver } from './reach';
import type { Rig } from './actor';
import type { Point } from './navigation';

const { smoothstep } = T.MathUtils;
export const strokeDuration = 2.45;

// A small camera-facing heart rises from the animal's head, never a UI overlay.
export function happyHeart() {
  const shape = new T.Shape();
  shape.moveTo(0, -0.115);
  shape.bezierCurveTo(-0.275, 0.071, -0.077, 0.162, 0, 0.067);
  shape.bezierCurveTo(0.077, 0.162, 0.275, 0.071, 0, -0.115);
  const heart = new T.Mesh(
    new T.ShapeGeometry(shape, 8),
    new T.MeshBasicMaterial({ color: '#f34e62', side: T.DoubleSide }),
  );
  heart.visible = false;
  return heart;
}

// The visitor turns, bends both knees, then strokes the crown twice. Run after
// the normal pose so a step or a new interaction releases the arm immediately.
export function pettingPose() {
  const reach = armSolver();
  const wrist = new T.Vector3();
  const inverse = new T.Quaternion();
  return (rig: Rig, base: T.Group, point: Point, seconds: number, sleeping = false) => {
    if (!rig.joints || seconds >= strokeDuration) return;
    const { head, arms, legs } = rig.joints;
    const dx = point[0] - base.position.x,
      dz = point[1] - base.position.z;
    const yaw = Math.atan2(dx, dz) - 0.11;
    const turn = yaw - base.rotation.y;
    const weight = smoothstep(seconds, 0.16, 0.68) * (1 - smoothstep(seconds, 1.86, strokeDuration));
    base.rotation.y +=
      Math.atan2(Math.sin(turn), Math.cos(turn)) *
      smoothstep(seconds, 0, 0.45) *
      (1 - smoothstep(seconds, 1.99, strokeDuration));
    const group = rig.group;
    const pitch = weight * (sleeping ? 0.62 : 0.47);
    const bend = weight * (sleeping ? 0.75 : 0.56);
    group.rotation.x = pitch;
    group.position.y += 0.78 * (1 - Math.cos(pitch)) - 0.65 * (1 - Math.cos(bend));
    group.position.z = -0.78 * Math.sin(pitch);
    for (const [hip, knee, ankle] of legs) {
      hip.rotation.x = -pitch - bend;
      knee.rotation.x = bend * 2;
      ankle.rotation.x = -bend;
    }
    head.rotation.x += 0.2 * weight;
    arms[0][0].rotation.x -= 0.53 * weight;
    const swing = Math.sin((seconds - 0.65) * 9.4);
    const height = sleeping ? (point[0] < 0 ? 0.816 : 0.865) : 0.861;
    const offset = sleeping ? 0.13 : 0.345;
    wrist.set(0.065, height + 0.018 * Math.cos(seconds * 9.4), Math.hypot(dx, dz) - offset + 0.058 * swing);
    wrist.sub(group.position).applyQuaternion(inverse.copy(group.quaternion).invert());
    reach(arms[1], wrist, 1, weight, 0);
  };
}
