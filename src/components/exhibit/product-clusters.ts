import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { batchModel, buildRobot } from './models';

// Static product families: +Z is the visitor-facing side; local ground is y = 0.
// The forms follow Jack's product references. Screen graphics are illustrative,
// except the robot management display, whose texture is the supplied dashboard.
const materials = new Map<string, THREE.MeshStandardMaterial>();
const shapes = new Map<string, THREE.BufferGeometry>();
function material(color: string, metallic = 0, roughness = .55) {
  const key = `${color}/${metallic}/${roughness}`;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color, metalness: metallic, roughness }));
  return materials.get(key)!;
}
function box(parent: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, color: string, radius = .012) {
  const key = `b/${w}/${h}/${d}/${radius}`;
  if (!shapes.has(key)) shapes.set(key, radius ? new RoundedBoxGeometry(w, h, d, 1, Math.min(radius, w / 3, h / 3, d / 3)) : new THREE.BoxGeometry(w, h, d));
  const mesh = new THREE.Mesh(shapes.get(key), material(color));
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function cylinder(parent: THREE.Object3D, x: number, y: number, z: number, r: number, h: number, color: string, sides = 20) {
  const key = `c/${r}/${h}/${sides}`;
  if (!shapes.has(key)) shapes.set(key, new THREE.CylinderGeometry(r, r, h, sides));
  const mesh = new THREE.Mesh(shapes.get(key), material(color));
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function panel(parent: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, d: number, color: string, r = .08) {
  const key = `p/${w}/${h}/${d}/${r}`;
  if (!shapes.has(key)) {
    const shape = new THREE.Shape(), l = -w / 2, b = -h / 2;
    shape.moveTo(l + r, b); shape.lineTo(l + w - r, b); shape.quadraticCurveTo(l + w, b, l + w, b + r);
    shape.lineTo(l + w, b + h - r); shape.quadraticCurveTo(l + w, b + h, l + w - r, b + h);
    shape.lineTo(l + r, b + h); shape.quadraticCurveTo(l, b + h, l, b + h - r);
    shape.lineTo(l, b + r); shape.quadraticCurveTo(l, b, l + r, b);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 5 });
    geometry.translate(0, 0, -d / 2); shapes.set(key, geometry);
  }
  const mesh = new THREE.Mesh(shapes.get(key), material(color));
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function cabinet(parent: THREE.Object3D, y: number, w: number, h: number, d: number, color: string, radius = .13) {
  const mesh = panel(parent, 0, y, 0, w, d, h, color, radius); mesh.rotation.x = -Math.PI / 2; return mesh;
}
function screen(parent: THREE.Object3D, texture: THREE.Texture, x: number, y: number, z: number, w: number, h: number) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  mesh.position.set(x, y, z); parent.add(mesh); return mesh;
}
function canvasTexture(w: number, h: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h;
  draw(canvas.getContext('2d')!);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4; return texture;
}
function letterTexture(text: string, background: string, foreground = '#ffffff') {
  return canvasTexture(256, 256, c => {
    c.fillStyle = background; c.fillRect(0, 0, 256, 256);
    c.strokeStyle = '#ffffff80'; c.lineWidth = 7; c.beginPath(); c.arc(128, 128, 113, 0, Math.PI * 2); c.stroke();
    c.fillStyle = foreground; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 155px Arial, sans-serif'; c.fillText(text, 128, 137);
  });
}

function buildADR() {
  const g = new THREE.Group(); g.name = 'ADR two-door delivery robot';
  const white = '#e9ecec', seam = '#747d81', dark = '#282e32';
  for (const side of [-1, 1]) { const wheel = cylinder(g, side * .28, .065, -.05, .073, .095, '#151b20', 16); wheel.rotation.z = Math.PI / 2; }
  cabinet(g, .22, .73, .36, .76, dark, .13);
  cabinet(g, 1.12, .71, 1.55, .73, seam, .12);
  cabinet(g, .57, .75, .31, .77, white, .14);
  cabinet(g, .985, .751, .50, .772, white, .14);
  cabinet(g, 1.515, .751, .53, .772, white, .14);
  // Two full-width doors, crossed by the continuous black central fascia.
  panel(g, 0, 1.25, .389, .255, 1.075, .018, dark, .015);
  box(g, 0, 1.248, .401, .28, .012, .012, '#151c20', 0);
  for (const y of [1.04, 1.58]) box(g, 0, y, .407, .13, .012, .008, '#61dadc', .003);
  for (const y of [.73, 1.255, 1.785]) for (const side of [-1, 1]) box(g, side * .31, y, .348, .025, .043, .012, '#889195', .004);
  panel(g, 0, .52, .394, .12, .25, .014, '#444d51', .025);
  for (let row = 0; row < 5; row++) box(g, 0, .43 + row * .04, .408, .045, .018, .009, '#161c20', .003);
  for (const side of [-1, 1]) { const sensor = cylinder(g, side * .26, .20, .387, .028, .011, '#171e23', 16); sensor.rotation.x = Math.PI / 2; }
  box(g, 0, .10, .395, .27, .043, .025, '#667078', .005);
  cabinet(g, 1.86, .77, .14, .79, white, .15);
  const neck = panel(g, 0, 1.995, -.12, .62, .28, .25, white, .09); neck.rotation.x = -.4;
  const face = new THREE.Group(); face.position.set(0, 2.045, .045); face.rotation.x = -.49; g.add(face);
  panel(face, 0, 0, 0, .59, .40, .072, white, .06);
  panel(face, 0, 0, .044, .54, .35, .012, '#151c20', .032);
  const glow = new THREE.MeshStandardMaterial({ color: '#8de9ff', emissive: '#35bde1', emissiveIntensity: .9, roughness: .3 });
  for (const x of [-.09, .09]) { const eye = panel(face, x, .01, .054, .035, .068, .007, '#88ddeb', .015); eye.material = glow; }
  const emergency = cylinder(g, .378, .42, -.13, .035, .014, '#c63c36', 16); emergency.rotation.z = Math.PI / 2;
  return g;
}

/** Four-door SL100 and two-door ADR, with the actual management dashboard. */
export function buildRobotCluster(dashboardTexture: THREE.Texture): THREE.Group {
  const g = new THREE.Group(); g.name = 'Wifundity robot family';
  const sl100 = buildRobot(); sl100.scale.setScalar(.87); sl100.position.set(-1.13, .006, .32); sl100.rotation.y = .09; g.add(sl100);
  const adr = buildADR(); adr.position.set(-.10, .008, .20); adr.rotation.y = -.08; g.add(adr);
  const monitor = new THREE.Group(); monitor.position.set(1.03, 0, -.29); monitor.rotation.y = -.08; g.add(monitor);
  box(monitor, 0, .035, .04, .70, .07, .46, '#555f6a', .025);
  box(monitor, 0, .82, -.035, .095, 1.55, .10, '#a9b2b8', .018);
  box(monitor, 0, 1.25, -.005, .22, .22, .13, '#39434c', .02);
  panel(monitor, 0, 1.68, 0, 1.57, .94, .075, '#27323d', .04);
  panel(monitor, 0, 1.68, .043, 1.49, .86, .012, '#0e1a24', .018);
  screen(monitor, dashboardTexture, 0, 1.68, .052, 1.45, .816);
  box(monitor, 0, 1.233, .049, .09, .007, .003, '#c5d3dc', 0);
  const lamp = box(monitor, .70, 1.233, .049, .014, .007, .003, '#6ee4c0', .001); lamp.castShadow = false;
  return batchModel(g);
}

const laptopDisplayTextures = new Map<string, THREE.Texture>();
function laptopDisplay(kind: 'ai' | 'dual' | 'side' | 'fold' | 'touch') {
  if (laptopDisplayTextures.has(kind)) return laptopDisplayTextures.get(kind)!;
  const texture = canvasTexture(kind === 'side' ? 256 : 640, kind === 'fold' ? 900 : 420, c => {
    const w = c.canvas.width, h = c.canvas.height;
    const gradient = c.createLinearGradient(0, 0, w, h); gradient.addColorStop(0, kind === 'fold' ? '#cfe7e9' : '#17364b'); gradient.addColorStop(1, kind === 'fold' ? '#5b9ba9' : '#071927'); c.fillStyle = gradient; c.fillRect(0, 0, w, h);
    if (kind === 'fold') {
      // A continuous landscape emphasizes the bend in the single OLED panel.
      for (let i = 0; i < 5; i++) { c.fillStyle = ['#e8f4ed', '#d3e8e0', '#add0c9', '#77aaa8', '#4f8c91'][i]; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 64) c.lineTo(x, h * (.42 + i * .085) - Math.sin(x / 99 + i) * 50); c.lineTo(w, h); c.fill(); }
      c.fillStyle = '#0f202ddd'; c.fillRect(55, 58, w - 110, 245); for (let row = 0; row < 2; row++) for (let col = 0; col < 4; col++) { c.strokeStyle = '#cca568'; c.lineWidth = 3; c.strokeRect(85 + col * 120, 95 + row * 100, 60, 50); c.fillStyle = '#b6c2c7'; c.fillRect(80 + col * 120, 160 + row * 100, 70, 6); }
    } else {
      c.fillStyle = '#0b1720'; c.fillRect(12, 12, w - 24, 34);
      c.fillStyle = '#73d5df'; c.fillRect(28, 25, w * .18, 5);
      c.fillStyle = '#87a9b8'; for (let i = 0; i < 4; i++) c.fillRect(27, 73 + i * 40, w * .13, 5);
      if (kind === 'side') {
        for (let i = 0; i < 4; i++) { c.fillStyle = '#1e3b48'; c.fillRect(25, 70 + i * 82, w - 50, 62); c.strokeStyle = '#4dd0d7'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, 101 + i * 82, 19, 0, Math.PI * 1.6); c.stroke(); }
      } else {
        c.fillStyle = '#173444'; c.fillRect(w * .23, 70, w * .7, h * .44);
        for (let i = 0; i < 3; i++) { c.fillStyle = ['#499ca8', '#74b7c7', '#377c96'][i]; c.fillRect(w * (.27 + i * .22), 95, w * .16, h * .28); c.fillStyle = '#b5dce2'; c.fillRect(w * (.29 + i * .22), 112, w * .09, 6); }
        c.strokeStyle = '#74c4cb'; c.lineWidth = 4; c.beginPath(); c.moveTo(w * .26, h * .83); for (let i = 0; i < 8; i++) c.lineTo(w * (.26 + i * .09), h * (.8 - (i % 3) * .06 - i * .015)); c.stroke();
        c.fillStyle = '#8badbf'; c.fillRect(w * .26, h * .92, w * .55, 5);
      }
    }
  });
  laptopDisplayTextures.set(kind, texture); return texture;
}
function keyboard(parent: THREE.Object3D, w: number, d: number, color = '#7d8990') {
  box(parent, 0, .079, -.06, w * .88, .009, d * .49, '#15232c', .005);
  for (let row = 0; row < 4; row++) for (let col = 0; col < 11; col++) box(parent, -w * .38 + col * w * .076, .088, -d * .24 + row * d * .105, w * .060, .008, d * .072, color, .002);
  box(parent, 0, .088, d * .15, w * .42, .008, d * .075, color, .002);
  box(parent, 0, .080, d * .32, w * .28, .008, d * .17, '#89969c', .008);
}
function standardLaptop(sideDisplay = false) {
  const g = new THREE.Group(); const w = 1.30, d = .78;
  box(g, 0, .035, 0, w, .07, d, sideDisplay ? '#525c63' : '#a1acb2', .018); keyboard(g, w, d, sideDisplay ? '#7eaaa9' : '#8c9ca4');
  for (const x of [-.40, .40]) { const hinge = cylinder(g, x, .075, -.32, .031, .20, '#788991', 12); hinge.rotation.z = Math.PI / 2; }
  const lid = new THREE.Group(); lid.position.set(0, .08, -.34); lid.rotation.x = -.15; g.add(lid);
  panel(lid, 0, .42, 0, w, .84, .047, sideDisplay ? '#2e3b43' : '#526777', .025);
  screen(lid, laptopDisplay(sideDisplay ? 'dual' : 'ai'), 0, .43, .026, w - .075, .74);
  box(lid, 0, .812, .028, .015, .008, .003, '#a0aeb5', .002);
  if (sideDisplay) {
    // Right-side narrow pull-out display, as in the Apollo reference.
    for (const y of [.13, .67]) box(lid, .75, y, -.008, .33, .028, .025, '#9ca7ac', .003);
    panel(lid, .87, .44, .012, .42, .73, .04, '#59666c', .012);
    screen(lid, laptopDisplay('side'), .87, .44, .035, .365, .67);
  }
  return g;
}

function curvedFoldbook() {
  const g = new THREE.Group(); g.name = 'continuous curved Foldbook';
  // One uninterrupted sheet, from the front lip through a real quarter-circle bend.
  const positions: number[] = [], uvs: number[] = [], indices: number[] = [];
  const cross: { y: number; z: number }[] = [];
  for (let i = 0; i <= 3; i++) cross.push({ y: .075, z: .58 - i * .16 });
  const radius = .16;
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; cross.push({ y: .075 + radius * (1 - Math.cos(a)), z: .10 - radius * Math.sin(a) }); }
  for (let i = 1; i <= 6; i++) cross.push({ y: .235 + i * .12, z: -.06 - i * .009 });
  const distances = [0]; for (let i = 1; i < cross.length; i++) distances.push(distances[i - 1] + Math.hypot(cross[i].y - cross[i - 1].y, cross[i].z - cross[i - 1].z));
  const total = distances[distances.length - 1];
  for (let i = 0; i < cross.length; i++) for (const side of [-1, 1]) { positions.push(side * .58, cross[i].y, cross[i].z); uvs.push(side < 0 ? 0 : 1, distances[i] / total); }
  for (let i = 0; i < cross.length - 1; i++) { const a = i * 2; indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); geometry.computeVertexNormals();
  const display = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: laptopDisplay('fold'), side: THREE.DoubleSide, toneMapped: false })); g.add(display);
  // A thin gold edge follows the very same cross section; no seam between screens.
  for (let i = 0; i < cross.length - 1; i++) {
    const a = cross[i], b = cross[i + 1], length = Math.hypot(b.y - a.y, b.z - a.z);
    for (const x of [-.599, .599]) { const edge = box(g, x, (a.y + b.y) / 2, (a.z + b.z) / 2, .038, length + .008, .029, '#b4a282', .005); edge.rotation.x = Math.atan2(b.z - a.z, b.y - a.y); }
    const back = box(g, 0, (a.y + b.y) / 2 - .018, (a.z + b.z) / 2 - .018, 1.18, length + .006, .025, '#504d48', .004); back.rotation.x = Math.atan2(b.z - a.z, b.y - a.y);
  }
  box(g, 0, .953, -.114, 1.23, .03, .034, '#b4a282', .007);
  box(g, 0, .071, .593, 1.23, .035, .028, '#b4a282', .006);
  box(g, 0, .025, .23, .69, .05, .53, '#b1a58e', .012);
  return g;
}
function dualTouchLaptop() {
  const g = new THREE.Group(); g.name = 'two-panel touch laptop';
  box(g, 0, .038, .05, 1.28, .076, .84, '#868f99', .023);
  const bottom = screen(g, laptopDisplay('touch'), 0, .079, .05, 1.18, .74); bottom.rotation.x = -Math.PI / 2;
  const hinge = cylinder(g, 0, .084, -.35, .045, 1.12, '#bdc3c7', 20); hinge.rotation.z = Math.PI / 2;
  const top = new THREE.Group(); top.position.set(0, .095, -.35); top.rotation.x = -.23; g.add(top);
  panel(top, 0, .42, 0, 1.28, .84, .042, '#828e98', .025);
  screen(top, laptopDisplay('touch'), 0, .42, .024, 1.18, .74);
  const stylus = cylinder(g, .73, .058, .12, .013, .59, '#d7dde0', 12); stylus.rotation.x = Math.PI / 2; stylus.rotation.z = -.09;
  return g;
}

/** Four distinct form factors, with the rear pair raised to keep the silhouettes clear. */
export function buildLaptopCluster(): THREE.Group {
  const g = new THREE.Group(); g.name = 'laptop product family';
  box(g, 0, .105, -.56, 3.20, .21, .93, '#d9d9d3', .025);
  const devices: { model: THREE.Group; x: number; y: number; z: number; scale: number; angle: number }[] = [
    { model: standardLaptop(), x: -1.00, y: 0, z: .55, scale: .92, angle: .13 },
    { model: standardLaptop(true), x: .63, y: 0, z: .55, scale: .85, angle: -.06 },
    { model: curvedFoldbook(), x: -.88, y: .21, z: -.63, scale: .94, angle: .08 },
    { model: dualTouchLaptop(), x: .83, y: .21, z: -.59, scale: .94, angle: -.12 },
  ];
  for (const { model, x, y, z, scale, angle } of devices) { model.position.set(x, y, z); model.scale.setScalar(scale); model.rotation.y = angle; g.add(model); }
  return batchModel(g);
}

function boardTexture() {
  return canvasTexture(1024, 1024, c => {
    c.fillStyle = '#e9eceb'; c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = '#c2c8ca'; c.lineWidth = 3;
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) { c.fillStyle = '#d1d7d7'; c.fillRect(250 + col * 180, 210 + row * 200, 150, 177); }
    for (let i = 0; i < 6; i++) { c.save(); c.translate(512, 512); c.rotate(i * Math.PI / 3); c.fillStyle = '#dce1e0'; c.fillRect(-158, -486, 316, 137); c.fillStyle = '#7b888c'; for (let j = 0; j < 4; j++) c.fillRect(-133, -451 + j * 16, 265 - j * 22, 5); c.restore(); }
  });
}
function scoreTexture(color: string, numeral: string) {
  return canvasTexture(256, 320, c => { c.fillStyle = '#f5f1e5'; c.fillRect(0, 0, 256, 320); c.fillStyle = color; c.fillRect(0, 246, 256, 74); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 160px Arial'; c.fillText(numeral, 128, 130); });
}
function cardTexture(kind: number) {
  const colors = ['#507e82', '#71896a', '#687daa'];
  return canvasTexture(256, 360, c => {
    c.fillStyle = '#f6f3e9'; c.fillRect(0, 0, 256, 360); c.fillStyle = colors[kind % 3]; c.fillRect(10, 10, 236, 244);
    // Abstract illustrations stand in for printed artwork; the arrangement is real.
    c.fillStyle = '#d9e8d3'; c.beginPath(); c.arc(190, 60, 27, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 4; i++) { c.fillStyle = ['#324b60', '#71918d', '#b3c3af', '#456979'][i]; c.fillRect(20 + i * 55, 110 + (i % 2) * 28, 38, 144 - (i % 2) * 28); }
    c.fillStyle = '#7e8b8d'; for (let i = 0; i < 4; i++) c.fillRect(22, 282 + i * 14, 210 - (i % 2) * 40, 5);
  });
}
/** Physical ESG game components based on the supplied photographs. */
export function buildBoardGameCluster(): THREE.Group {
  const g = new THREE.Group(); g.name = 'ESG board game components';
  const hex = cylinder(g, -.30, .024, .12, 1.02, .048, '#e8ece8', 6); hex.rotation.y = Math.PI / 6;
  const top = new THREE.Mesh(new THREE.CircleGeometry(1.012, 6), new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: .9 })); top.rotation.x = -Math.PI / 2; top.rotation.z = Math.PI / 6; top.position.set(-.30, .049, .12); g.add(top);
  const cards = [0, 1, 2].map(cardTexture);
  for (let row = 0; row < 2; row++) for (let col = 0; col < 3; col++) {
    const x = -.66 + col * .35, z = -.15 + row * .43;
    box(g, x, .063, z, .29, .018, .39, '#f7f3e9', .009);
    const art = screen(g, cards[(row + col) % 3], x, .073, z, .272, .372); art.rotation.x = -Math.PI / 2;
  }
  // Three ring-bound flip leaves, matching the blue / ochre / pink score board.
  const score = new THREE.Group(); score.position.set(.42, .02, -.84); score.rotation.y = -.08; g.add(score);
  const support = box(score, 0, .34, -.12, 1.21, .68, .045, '#35434b', .005); support.rotation.x = .35;
  const colors = ['#4ba8be', '#d1a34f', '#c77797'];
  for (let col = 0; col < 3; col++) {
    const leaf = new THREE.Group(); leaf.position.set((col - 1) * .39, .34, .015); leaf.rotation.x = -.12; score.add(leaf);
    box(leaf, 0, 0, 0, .375, .62, .028, colors[col], .005);
    screen(leaf, scoreTexture(colors[col], ['1', '2', '1'][col]), 0, -.015, .017, .345, .57);
    for (const x of [-.11, .11]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.038, .006, 5, 14), material('#8a969e', .45, .35)); ring.position.set(x, .31, 0); ring.rotation.y = Math.PI / 2; leaf.add(ring); }
  }
  // A real-sized upright box, with a restrained ESG title rather than invented art.
  const gameBox = new THREE.Group(); gameBox.position.set(-1.28, .51, -.69); gameBox.rotation.y = .16; g.add(gameBox);
  box(gameBox, 0, 0, 0, .85, 1.02, .25, '#1d4356', .012);
  const boxCover = canvasTexture(512, 640, c => {
    c.fillStyle = '#153e53'; c.fillRect(0, 0, 512, 640); c.strokeStyle = '#609ba7'; c.lineWidth = 2;
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 120 + i * 48); c.lineTo(512, 40 + i * 48); c.stroke(); }
    c.fillStyle = '#f2ead0'; c.textAlign = 'center'; c.font = '700 115px Arial'; c.fillText('ESG', 256, 280); c.font = '500 36px Arial'; c.fillText('Wi-Thrive', 256, 349);
    for (const [i, color] of colors.entries()) { c.fillStyle = color; c.beginPath(); c.arc(145 + i * 111, 490, 32, 0, Math.PI * 2); c.fill(); }
  });
  screen(gameBox, boxCover, 0, 0, .128, .79, .96);
  // Stacks of action / scenario / event cards, with visible layered paper edges.
  for (let pile = 0; pile < 3; pile++) {
    const card = new THREE.Group(); card.position.set(1.17, 0, -.15 + pile * .44); card.rotation.y = -.10 + pile * .05; g.add(card);
    for (let layer = 0; layer < 4; layer++) box(card, 0, .018 + layer * .016, 0, .35, .014, .45, layer % 2 ? '#e7e6de' : '#f7f4e9', .006);
    const face = screen(card, cards[pile], 0, .076, 0, .33, .43); face.rotation.x = -Math.PI / 2;
  }
  const tokenTextures = [letterTexture('E', '#8eb764'), letterTexture('S', '#45a9c4'), letterTexture('G', '#dbad64'), letterTexture('1', '#728f9c'), letterTexture('2', '#728f9c')];
  const tokenColors = ['#8eb764', '#45a9c4', '#dbad64', '#728f9c', '#728f9c'];
  for (let i = 0; i < 10; i++) {
    const type = i % 5, x = -.91 + (i % 5) * .27, z = .93 + Math.floor(i / 5) * .19;
    cylinder(g, x, .029, z, .092, .028, tokenColors[type], 20);
    const face = new THREE.Mesh(new THREE.CircleGeometry(.087, 20), new THREE.MeshStandardMaterial({ map: tokenTextures[type], roughness: .8 })); face.rotation.x = -Math.PI / 2; face.position.set(x, .044, z); g.add(face);
  }
  return batchModel(g);
}
