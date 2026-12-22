import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Rig } from './actor';

// Local to the neck joint, which both the GLB and fallback character animate.
function makeCap() {
  const pieces: T.BufferGeometry[] = [];
  function add(geometry: T.BufferGeometry, color: number) {
    const c = new T.Color(color);
    const count = geometry.attributes.position.count;
    const colors = new T.Float32BufferAttribute(new Float32Array(3 * count), 3);
    for (let i = 0; i < count; ++i) colors.setXYZ(i, c.r, c.g, c.b);
    geometry.setAttribute('color', colors);
    pieces.push(geometry);
  }
  // Bend the tip over the right side, leaving the glasses and fringe clear.
  const rings = [
    [0, .296, .175, 0], [0, .364, .17, 0], [.01, .413, .143, .12],
    [.04, .465, .102, .38], [.09, .5, .068, .83], [.147, .506, .045, 1.76],
    [.19, .473, .026, 2.48], [.211, .422, .009, 2.9],
  ];
  const crown = new T.CylinderGeometry(1, 1, 1, 32, rings.length - 1, true);
  const p = crown.attributes.position;
  rings.reverse().forEach(([x, y, radius, tilt], row) => {
    for (let j = 0; j <= 32; j++) {
      const a = (j * Math.PI) / 16;
      const width = radius * Math.sin(a);
      p.setXYZ(row * 33 + j, x + width * Math.cos(tilt), y - width * Math.sin(tilt),
        1.06 * radius * Math.cos(a) - .012);
    }
  });
  crown.computeVertexNormals();
  add(crown, 0xd32737);
  const cream = 0xfff4dc;
  add(new T.TorusGeometry(.165, .027, 10, 40).rotateX(Math.PI / 2).scale(1, 1.38, 1.05).translate(0, .305, -.012), cream);
  add(new T.TorusGeometry(.168, .013, 8, 40).rotateX(Math.PI / 2).scale(1, 1.2, 1.05).translate(0, .349, -.012), 0x10654b);
  add(new T.SphereGeometry(.049, 16, 10).translate(.214, .411, -.01), cream);
  add(new T.SphereGeometry(.019, 12, 8).translate(-.105, .342, .139), 0xffbf35);
  const cap = new T.Mesh(mergeGeometries(pieces)!, new T.MeshStandardMaterial({ vertexColors: true, roughness: .88 }));
  for (const piece of pieces) piece.dispose();
  cap.name = 'Jack-holiday-cap';
  return cap;
}

export function dressJack(rig: Rig, enabled: boolean) {
  const head = rig.joints?.head;
  if (!head) return;
  const cap = head.getObjectByName('Jack-holiday-cap');
  if (cap) cap.visible = enabled;
  else if (enabled) {
    // The GLB bakes Jack's head scale into the skin. The procedural rig keeps it on the joint.
    const hat = makeCap();
    hat.scale.set(1.66, 1.54, 1.58).divide(head.scale);
    head.add(hat);
  }
}
