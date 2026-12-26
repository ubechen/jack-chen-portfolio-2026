import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchSolids } from './geometry';
import { armSolver } from './reach';
import type { Rig } from './actor';

// The phone stays with the current visitor rig and shares its disposal lifecycle.
export function readingPhone() {
  const phone = new T.Group();
  phone.name = 'Visitor phone';
  const orientation = new T.Quaternion();
  const angles = new T.Euler(0, 0, 0, 'YXZ');
  let held: T.Object3D | undefined;
  let openPalm: T.Object3D | undefined;
  function hide() {
    phone.visible = false;
    if (held) held.visible = false;
    if (openPalm) openPalm.visible = true;
    held = openPalm = undefined;
  }
  const part = (geo: T.BufferGeometry, color: string, x: number, y: number, z: number) => {
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color }));
    m.position.set(x, y, z);
    phone.add(m);
  };
  part(new RoundedBoxGeometry(0.153, 0.297, 0.021, 2, 0.01), '#223c56', 0, 0, 0);
  part(new RoundedBoxGeometry(0.148, 0.293, 0.014, 2, 0.006), '#7bacb5', 0, 0, 0.006);
  part(new RoundedBoxGeometry(0.063, 0.061, 0.015, 2, 0.006), '#416885', -0.035, 0.107, 0.013);
  for (const [x, y] of [
    [-0.046, 0.121],
    [-0.025, 0.095],
  ]) {
    const lens = new T.CylinderGeometry(0.012, 0.012, 0.009, 12);
    lens.rotateX(Math.PI / 2);
    part(lens, '#132337', x, y, 0.022);
  }
  part(new T.BoxGeometry(0.13, 0.262, 0.002), '#effafa', 0, 0, -0.011);
  for (let i = 0; i < 3; i++) {
    part(
      new T.BoxGeometry(0.103, 0.044, 0.002),
      ['#7cbbc6', '#ecac5a', '#a7d0bf'][i],
      0,
      0.092 - 0.083 * i,
      -0.013,
    );
    part(new T.BoxGeometry(0.081, 0.009, 0.002), '#416181', 0, 0.059 - 0.083 * i, -0.013);
  }
  batchSolids(phone);
  phone.traverse((m) => (m.castShadow = false));
  phone.visible = false;
  const reach = armSolver(),
    grip = new T.Vector3();
  function read(rig: Rig, t: number, reduced: boolean, up: number, attention: number) {
    if (!rig.joints) return;
    if (phone.parent !== rig.group) rig.group.add(phone);
    const lift = reduced ? +(up > 0.5) : T.MathUtils.smoothstep(t, 0, 0.87) * up;
    const cycle = reduced || attention > 0 || up < 1 ? 0 : t % 3.2;
    const swipe = T.MathUtils.smoothstep(cycle, 1, 1.42) * (1 - T.MathUtils.smoothstep(cycle, 1.45, 2.13));
    const bob = reduced ? 0 : Math.sin(t * 1.7);
    phone.visible = lift > 0.04;
    phone.position.set(-0.14 + 0.102 * lift, 0.985 + lift * (0.14 + 0.009 * bob), 0.24 + 0.204 * lift);
    phone.rotation.set(0.86 - 0.49 * lift + swipe * 0.043, -0.04, 0.21 - 0.15 * lift);
    phone.scale.setScalar(Math.min(lift * 3, 1));
    const { head, arms } = rig.joints;
    head.rotation.x += lift * (0.42 + 0.018 * bob - 0.055 * swipe) * (1 - attention) - 0.086 * attention;
    head.rotation.y -= 0.11 * lift * (1 - attention);
    for (const [i, arm] of arms.entries()) {
      grip.set(i ? 0.092 : -0.083, i ? -0.105 + 0.108 * swipe : -0.075, i ? -0.088 : -0.025);
      grip.applyQuaternion(phone.quaternion).add(phone.position);
      reach(arm, grip, i ? 1 : -1, lift, i ? 0.65 : 0.58);
    }
  }
  return {
    read,
    use(rig: Rig, photo: boolean, lift: number) {
      if (!rig.joints) return;
      if (phone.parent !== rig.group) rig.group.add(phone);
      const { head, arms } = rig.joints;
      phone.visible = lift > 0.02;
      phone.scale.setScalar(Math.min(lift * 4, 1));
      phone.rotation.set(0.1, photo ? 0 : 1.52, photo ? 1.57 * lift : -0.12);
      phone.position.set(photo ? 0.24 * (1 - lift) : 0.373, 0.82 + lift * (photo ? 0.58 : 0.72), photo ? 0.23 + lift * 0.25 : 0.12);
      head.rotation.x += lift * (photo ? 0.08 : 0.04);
      if (!photo) head.rotation.z -= 0.105 * lift;
      for (const side of photo ? [-1, 1] : [1]) {
        grip.copy(phone.position);
        grip.x += photo ? side * 0.142 : 0.026;
        grip.y -= photo ? 0.057 : 0.103;
        grip.z -= photo ? 0.034 : 0;
        reach(arms[side > 0 ? 1 : 0], grip, side, lift, 0.8);
      }
    },
    extend(rig: Rig, progress: number, seated = false) {
      if (!rig.joints) return;
      const { head, arms } = rig.joints;
      const [shoulder, elbow, wrist] = arms[0];
      const ease = T.MathUtils.smoothstep;
      const grasp = ease(progress, 0.04, 0.24);
      const lift = ease(progress, 0.22, 0.76);
      const extend = ease(progress, 0.38, 0.84);
      // Clear the knee when seated. Move the elbow forward before lifting
      // the forearm so the phone passes outside the cheek.
      grip.set(
        -0.368 - 0.021 * lift,
        (seated ? 0.99 : 0.83) + (seated ? 0.433 : 0.593) * lift,
        (seated ? 0.26 : 0.072) + (seated ? 0.092 : 0.28) * ease(progress, 0.22, 0.51) + 0.122 * extend,
      );
      reach(arms[0], grip, -1, grasp, 0.25 * lift);
      head.rotation.x += 0.23 * grasp * (1 - lift);
      head.rotation.y = T.MathUtils.lerp(head.rotation.y, -0.35, grasp);
      if (progress < 0.195) return;
      if (!held) {
        held = wrist.getObjectByName('visitor-phone-hand');
        if (!held) return;
        openPalm = wrist.getObjectByName('visitor-palm');
        held.add(phone);
        phone.position.set(0, 0, 0);
        phone.rotation.set(0, 0, 0);
        phone.visible = true;
      }
      if (openPalm) openPalm.visible = false;
      held.visible = true;
      // The fingers and case share a rigid socket. Counter-rotate at the
      // wrist to turn the screen toward the face, independent of elbow bend.
      orientation.setFromEuler(angles.set(0.58 - 0.49 * lift, -1.37 + 0.92 * lift, -0.14 * extend));
      wrist.quaternion.copy(shoulder.quaternion).multiply(elbow.quaternion).invert().multiply(orientation);
    },
    hide,
  };
}
