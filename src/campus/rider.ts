import * as T from 'three';
import { roadBike } from '../components/exhibit/jack-props';
import { armSolver } from './reach';

// Bike and rider share a local origin between the wheels, with +Z pointing forward.
export const cycleFit = { scale: 0.935, saddleY: 1.166, handX: 0.14 };
export function riderFit(arms: T.Object3D[][], legs: T.Object3D[][], root: T.Group) {
  const { scale, saddleY, handX } = cycleFit;
  const hipY = (saddleY + roadBike.halfPad) * scale + 0.055;
  const hipZ = roadBike.seatZ * scale;
  const hands = arms.map(([, , wrist]) => ({
    palm: wrist.getObjectByName('visitor-palm'),
    grip: wrist.getObjectByName('visitor-grip'),
  }));
  const palmOffset = new T.Vector3(0, -0.07, 0.025);
  const reach = armSolver();
  const target = new T.Vector3();
  const inverse = new T.Quaternion();
  return {
    showHands(riding: boolean, peace: boolean) {
      for (let i = 0; i < hands.length; i++) {
        const { palm, grip } = hands[i];
        if (palm && grip) {
          palm.visible = !riding && !(peace && i === 1);
          grip.visible = riding;
        }
      }
    },
    lean(phase: number) {
      const pitch = 0.989 + 0.012 * Math.sin(2 * phase);
      root.rotation.set(pitch, 0, 0);
      const height = legs[0][0].position.y;
      root.position.set(0, hipY - height * Math.cos(pitch), hipZ - height * Math.sin(pitch));
      inverse.copy(root.quaternion).invert();
    },
    contact(i: number, phase: number) {
      const side = i ? 1 : -1;
      const [shoulder, elbow, wrist] = arms[i];
      const grip = hands[i].grip;
      // Solve in shoulder-parent space and cancel the forearm's rotation at
      // the wrist so that fingers stay wrapped around the horizontal bar.
      target
        .set(side * handX, roadBike.barY, roadBike.barZ)
        .multiplyScalar(scale)
        .sub(grip?.position ?? palmOffset)
        .sub(root.position)
        .applyQuaternion(inverse);
      reach(arms[i], target, side, 1, 0);
      wrist.quaternion.copy(shoulder.quaternion).multiply(elbow.quaternion).invert().multiply(inverse);
      const [hip, knee, ankle] = legs[i];
      const crank = side * roadBike.crankRadius;
      const down = hipY - scale * (roadBike.crankY + crank * Math.cos(phase)) - 0.149;
      const forward = scale * (roadBike.crankZ + crank * Math.sin(phase)) - hipZ - 0.073;
      const a = -knee.position.y,
        b = -ankle.position.y;
      const bend = Math.acos(
        T.MathUtils.clamp((down * down + forward * forward - a * a - b * b) / (2 * a * b), -1, 1),
      );
      const flex = Math.atan2(forward, down) + Math.atan2(b * Math.sin(bend), a + b * Math.cos(bend));
      hip.rotation.set(-flex - root.rotation.x, 0, side * 0.047);
      knee.rotation.x = bend;
      ankle.rotation.x = flex - bend;
    },
  };
}
