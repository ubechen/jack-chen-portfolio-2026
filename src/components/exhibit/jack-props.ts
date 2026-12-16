import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { batchModel } from './models';

// Articulated, low-poly props for Jack. Each static subassembly is merged by material.
const geometryCache = new Map<string, THREE.BufferGeometry>();
const materialCache = new Map<string, THREE.MeshStandardMaterial>();
const tones = { black: '#20242b', rubber: '#141a21', graphite: '#414a55', silver: '#b2bcc4', blue: '#1679bd', blueLight: '#3195d1', white: '#f5f1e8', glass: '#3b788b' };
type Tone = keyof typeof tones | string;
function material(tone: Tone, metalness = 0, roughness = .6) {
  const color = tones[tone as keyof typeof tones] ?? tone, key = `${color}/${metalness}/${roughness}`;
  if (!materialCache.has(key)) materialCache.set(key, new THREE.MeshStandardMaterial({ color, metalness, roughness }));
  return materialCache.get(key)!;
}
function mesh(parent: THREE.Object3D, key: string, geometry: () => THREE.BufferGeometry, tone: Tone, metalness = 0, roughness = .6) {
  if (!geometryCache.has(key)) geometryCache.set(key, geometry());
  const object = new THREE.Mesh(geometryCache.get(key), material(tone, metalness, roughness));
  object.castShadow = true; object.receiveShadow = true; parent.add(object); return object;
}
function box(parent: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, tone: Tone, radius = .007, metalness = 0) {
  const object = mesh(parent, `b/${w}/${h}/${d}/${radius}`, () => new RoundedBoxGeometry(w, h, d, 1, Math.min(radius, w / 3, h / 3, d / 3)), tone, metalness);
  object.position.set(x, y, z); return object;
}
function cylinder(parent: THREE.Object3D, x: number, y: number, z: number, radius: number, height: number, tone: Tone, segments = 16, metalness = 0) {
  const object = mesh(parent, `c/${radius}/${height}/${segments}`, () => new THREE.CylinderGeometry(radius, radius, height, segments), tone, metalness);
  object.position.set(x, y, z); return object;
}
function rod(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, radius: number, tone: Tone, metalness = 0) {
  const object = cylinder(parent, 0, 0, 0, radius, a.distanceTo(b), tone, 8, metalness);
  object.position.copy(a).add(b).multiplyScalar(.5);
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); return object;
}
function ring(parent: THREE.Object3D, x: number, y: number, z: number, radius: number, thickness: number, tone: Tone, segments = 32) {
  const object = mesh(parent, `t/${radius}/${thickness}/${segments}`, () => new THREE.TorusGeometry(radius, thickness, 6, segments), tone);
  object.position.set(x, y, z); return object;
}
function frontDisk(parent: THREE.Object3D, x: number, y: number, z: number, radius: number, depth: number, tone: Tone, metalness = 0) {
  const object = cylinder(parent, x, y, z, radius, depth, tone, 16, metalness); object.rotation.x = Math.PI / 2; return object;
}

/** +Z is the lens direction. Origin is the right-hand grip centre; body extends to -X. */
export function buildHandCamera(): THREE.Group {
  const group = new THREE.Group(); group.name = 'Jack-hand-camera';
  box(group, -.10, .005, -.005, .35, .195, .125, 'black', .014);
  box(group, .025, -.003, .025, .09, .19, .125, 'rubber', .015);
  // Prism housing, shutter button and a ridged mode dial make the compact DSLR legible.
  box(group, -.11, .114, -.018, .13, .06, .09, 'graphite', .008);
  box(group, -.11, .135, -.02, .083, .025, .067, 'black', .004);
  cylinder(group, -.224, .112, -.014, .027, .019, 'graphite', 12, .3);
  cylinder(group, .027, .102, .031, .018, .012, 'silver', 12, .3);
  box(group, -.11, .132, -.026, .039, .006, .033, 'silver', .001, .4);
  frontDisk(group, -.117, -.005, .089, .084, .079, 'graphite');
  frontDisk(group, -.117, -.005, .139, .075, .046, 'rubber');
  frontDisk(group, -.117, -.005, .168, .068, .016, 'graphite', .3);
  frontDisk(group, -.117, -.005, .178, .052, .008, 'glass', .4);
  frontDisk(group, -.117, -.005, .184, .033, .005, '#123747', .35);
  frontDisk(group, -.136, .014, .188, .012, .002, '#77b6c2', .15);
  // Physical ribs around the focus ring read from side and front angles.
  for (let i = 0; i < 16; i++) {
    const angle = i * Math.PI / 8;
    const rib = box(group, -.117 + Math.cos(angle) * .075, -.005 + Math.sin(angle) * .075, .14, .012, .012, .036, 'black', .001);
    rib.rotation.z = angle;
  }
  box(group, -.125, -.008, -.071, .19, .125, .009, 'graphite', .005);
  box(group, -.125, -.008, -.077, .163, .10, .004, '#172e3a', .003);
  for (let i = 0; i < 3; i++) frontDisk(group, -.005, .046 - i * .036, -.077, .008, .008, 'silver');
  box(group, -.24, .06, .06, .029, .009, .006, 'white', .001);
  return batchModel(group);
}

/** Ceramic cup: base y=0, rim y=.16, body diameter .13; handle extends toward +X. */
export function buildCoffeeCup(): THREE.Group {
  const group = new THREE.Group(); group.name = 'Jack-coffee-cup';
  const profile = [new THREE.Vector2(.041, 0), new THREE.Vector2(.050, .008), new THREE.Vector2(.063, .138), new THREE.Vector2(.064, .151), new THREE.Vector2(.059, .16), new THREE.Vector2(.053, .153), new THREE.Vector2(.052, .03), new THREE.Vector2(0, .023)];
  mesh(group, 'coffee-cup-profile', () => new THREE.LatheGeometry(profile, 16), 'white', 0, .3);
  cylinder(group, 0, .146, 0, .054, .004, '#6d4028', 20);
  const rim = ring(group, 0, .154, 0, .058, .005, 'white', 24); rim.rotation.x = Math.PI / 2;
  const handle = ring(group, .068, .085, 0, .034, .009, 'white', 20); handle.scale.set(.85, 1.18, 1);
  box(group, .057, .117, 0, .022, .018, .019, 'white', .004);
  box(group, .055, .051, 0, .022, .018, .019, 'white', .004);
  return batchModel(group);
}

/** Blue compact road frame. +Z forward, wheel axles X. No static support or floor stand.
 * Animate wheels and crank with rotation.x. Wheel centres y=.4, z=±.725.
 * Saddle centre (0,1.1,-.3), bar grip (±.18,1.12,.65), crank centre (0,.38,-.08).
 */
// Contact dimensions in the bike's local frame, shared with the rider rig.
export const roadBike = { barY: 1.12, barZ: .65, seatZ: -.3, halfPad: .0225,
  crankY: .38, crankZ: -.08, crankRadius: .14, wheelRadius: .4 };
export function buildRideBike(saddleY = 1.1, { bottleCage = true } = {}): { group: THREE.Group; frontWheel: THREE.Group; rearWheel: THREE.Group; crank: THREE.Group } {
  const group = new THREE.Group(); group.name = 'Jack-ride-bike';
  const frame = new THREE.Group(); frame.name = 'Jack-bike-frame'; group.add(frame);
  const rear = new THREE.Vector3(0, .4, -.725), front = new THREE.Vector3(0, .4, .725);
  const wheel = (name: string, position: THREE.Vector3) => {
    const part = new THREE.Group(); part.name = name; part.position.copy(position); group.add(part);
    for (const [r, thickness, tone] of [[.377, .023, 'rubber'], [.350, .015, 'graphite'], [.334, .004, 'silver']] as const) {
      const object = ring(part, 0, 0, 0, r, thickness, tone, 40); object.rotation.y = Math.PI / 2;
    }
    const hub = cylinder(part, 0, 0, 0, .035, .13, 'silver', 12, .45); hub.rotation.z = Math.PI / 2;
    for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8, side = i % 2 ? -.023 : .023;
      rod(part, new THREE.Vector3(side, 0, 0), new THREE.Vector3(0, Math.sin(angle) * .336, Math.cos(angle) * .336), .0026, 'silver', .45);
    }
    if(!bottleCage) {
      const rotor = ring(part, -.047, 0, 0, .073, .009, 'silver', 18);
      rotor.rotation.y = Math.PI / 2;
      for(let i=0;i<6;i++){
        const angle=i*Math.PI/3;
        rod(part, new THREE.Vector3(-.047,0,0), new THREE.Vector3(-.047,.073*Math.cos(angle),.073*Math.sin(angle)),.005,'graphite');
      }
    }
    // Valve makes rotation visibly readable without dense moving geometry.
    rod(part, new THREE.Vector3(0, .315, 0), new THREE.Vector3(0, .344, 0), .005, 'black');
    batchModel(part); return part;
  };
  const frontWheel = wheel('Jack-bike-front-wheel', front), rearWheel = wheel('Jack-bike-rear-wheel', rear);
  const { barY, barZ, seatZ, halfPad, crankY, crankZ, crankRadius } = roadBike;
  const bottom = new THREE.Vector3(0, crankY, crankZ), seat = new THREE.Vector3(0, bottleCage ? saddleY - .115 : .88, bottleCage ? -.29 : -.231), head = new THREE.Vector3(0, 1.01, .49);
  const cobalt = bottleCage ? 'blue' : '#1255ca';
  // Sloping top tube and broad down tube follow a compact TCR road-frame silhouette.
  rod(frame, bottom, seat, .031, cobalt, .22);
  rod(frame, seat, head, .027, cobalt, .22);
  rod(frame, bottom, head, .040, cobalt, .22);
  for (const side of [-1, 1]) {
    const dropout = rear.clone().add(new THREE.Vector3(side * .055, 0, 0));
    rod(frame, dropout, seat, .015, cobalt, .22);
    rod(frame, dropout, bottom, .017, cobalt, .22);
    rod(frame, head.clone().add(new THREE.Vector3(side * .034, -.11, .025)), front.clone().add(new THREE.Vector3(side * .055, 0, 0)), .021, cobalt, .22);
  }
  rod(frame, new THREE.Vector3(0, .89, .51), new THREE.Vector3(0, 1.06, .47), .029, cobalt, .22);
  rod(frame, seat, new THREE.Vector3(0, saddleY - .02, seatZ), .018, 'graphite');
  box(frame, 0, saddleY, seatZ, .18, halfPad * 2, .27, 'rubber', .017);
  box(frame, 0, saddleY + .006, seatZ + .105, .092, .027, .15, 'rubber', .009);
  rod(frame, head, new THREE.Vector3(0, 1.12, .5), .019, 'graphite');
  rod(frame, new THREE.Vector3(0, 1.12, .5), new THREE.Vector3(0, barY, barZ), .018, 'graphite');
  rod(frame, new THREE.Vector3(-.18, barY, barZ), new THREE.Vector3(.18, barY, barZ), .017, 'rubber');
  for (const side of [-1, 1]) {
    const points = [[side * .18, barY, barZ], [side * .18, 1.095, .72], [side * .18, 1.015, .745], [side * .18, .94, .70], [side * .18, .935, .60], [side * .18, .95, .55]].map(p => new THREE.Vector3(...p));
    for (let i = 1; i < points.length; i++) rod(frame, points[i - 1], points[i], .019, 'rubber');
    if(!bottleCage){
      rod(frame,new THREE.Vector3(side*.18,1.147,.722),new THREE.Vector3(side*.18,1.06,.705),.025,'black');
      rod(frame,new THREE.Vector3(side*.18,1.107,.735),new THREE.Vector3(side*.18,1.017,.768),.009,'graphite');
      rod(frame,new THREE.Vector3(side*.18,1.08,.688),new THREE.Vector3(side*.07,.93,.629),.004,'black');
      rod(frame,new THREE.Vector3(side*.07,.93,.629),head,.004,'black');
    }
    box(frame, side * .18, 1.09, .69, .038, .083, .055, 'black', .009);
  }
  if (bottleCage) {
    const bottle = cylinder(frame, 0, .64, .115, .034, .20, 'white', 12); bottle.rotation.x = -.42;
    rod(frame, new THREE.Vector3(-.038, .55, .06), new THREE.Vector3(-.038, .72, .14), .005, 'graphite');
  }
  const crank = new THREE.Group(); crank.name = 'Jack-bike-crank'; crank.position.copy(bottom); group.add(crank);
  const chainring = cylinder(crank, .073, 0, 0, .105, .018, 'graphite', 20, .3); chainring.rotation.z = Math.PI / 2;
  const ringCut = cylinder(crank, .084, 0, 0, .068, .020, 'silver', 16, .5); ringCut.rotation.z = Math.PI / 2;
  for (const side of [-1, 1]) {
    const end = new THREE.Vector3(side * .09, side * crankRadius, 0);
    rod(crank, new THREE.Vector3(side * .09, 0, 0), end, .012, 'graphite', .25);
    box(crank, side * .145, side * crankRadius, 0, .11, .028, .085, 'rubber', .006);
  }
  rod(frame, new THREE.Vector3(.085, .482, -.08), new THREE.Vector3(.085, .455, -.725), .005, 'graphite', .3);
  rod(frame, new THREE.Vector3(.085, .278, -.08), new THREE.Vector3(.085, .345, -.725), .005, 'graphite', .3);
  for (let i = 0; i < 4; i++) { const gear = cylinder(frame, .059 + i * .01, .4, -.725, .047 - i * .005, .009, 'silver', 16, .6); gear.rotation.z = Math.PI / 2; }
  box(frame, .075, .31, -.70, .041, .09, .055, 'graphite', .006);
  batchModel(frame); batchModel(crank);
  return { group, frontWheel, rearWheel, crank };
}
