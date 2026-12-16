import * as T from 'three';
const V = T.Vector3;
export function armSolver(elbowOut = 0.38) {
  const axis = new V(0, -1, 0),
    direction = new V(),
    pole = new V(),
    upper = new V(),
    lower = new V();
  const inverse = new T.Quaternion(),
    q = new T.Quaternion();
  // Keep the wrist on the handle or biscuit edge. The elbow bends down and
  // slightly outwards rather than crossing the jacket when the hand comes up.
  function reach(arm: T.Object3D[], wristTarget: T.Vector3, side: number, weight: number, lift: number) {
    const [shoulder, elbow, wrist] = arm;
    const a = -elbow.position.y,
      b = -wrist.position.y;
    direction.subVectors(wristTarget, shoulder.position);
    const span = T.MathUtils.clamp(direction.length(), 0.08, a + b - 0.001);
    direction.normalize();
    const along = (a * a - b * b + span * span) / (2 * span);
    pole.set(elbowOut * side, -1, 0);
    pole.addScaledVector(direction, -pole.dot(direction)).normalize();
    upper
      .copy(direction)
      .multiplyScalar(along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, a * a - along * along)));
    lower.copy(direction).multiplyScalar(span).sub(upper).normalize();
    q.setFromUnitVectors(axis, upper.normalize());
    shoulder.quaternion.slerp(q, weight);
    inverse.copy(q).invert();
    lower.applyQuaternion(inverse);
    q.setFromUnitVectors(axis, lower);
    elbow.quaternion.slerp(q, weight);
    inverse.premultiply(q.invert());
    // The palm turns upward as the fingers come to the face.
    direction.set(-0.18 * side, -0.32 + 1.1 * lift, 1 - 0.85 * lift).normalize();
    q.setFromUnitVectors(axis, direction).premultiply(inverse);
    wrist.quaternion.slerp(q, weight);
  }
  return reach;
}

// Work in hip space. Tilting the torso to reach the table must not also
// tilt the resting hand through the leg. +Z points from the hip to the knee.
export function lapPose() {
  const reach = armSolver();
  const target = new V();
  const counterTilt = new T.Quaternion();
  const lateral = new V(1, 0, 0);
  return (arm: T.Object3D[], hip: T.Object3D, side: number, slim: boolean, weight: number, lean = 0) => {
    const height = slim ? 0.148 : 0.154;
    const depth = 0.194;
    target.set(
      hip.position.x + side * 0.052,
      hip.position.y + height * Math.cos(lean) + depth * Math.sin(lean),
      depth * Math.cos(lean) - height * Math.sin(lean),
    );
    reach(arm, target, side, weight, 0);
    if (lean) {
      const [shoulder, elbow, wrist] = arm;
      // Apply the inverse torso pitch around the wrist in forearm space.
      lateral
        .set(1, 0, 0)
        .applyQuaternion(counterTilt.copy(shoulder.quaternion).multiply(elbow.quaternion).invert());
      wrist.quaternion.premultiply(counterTilt.setFromAxisAngle(lateral, -lean));
    }
  };
}
