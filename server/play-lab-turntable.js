import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { loadCar } from '../racing-cars.local/load-car.js';
import { trim, finishes } from '../racing-cars.local/race-trim.js';
import { lamps } from '../racing-cars.local/lamps.js';
import cars from '../racing-cars.local/manifest.json';

const canvas = document.querySelector('canvas');
const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(19, 1, .01, 12);
const pmrem = new T.PMREMGenerator(renderer);
const room = new RoomEnvironment();
room.traverse((o) => {
  if (o.material?.emissiveIntensity > 1) o.material.emissiveIntensity *= .48;
});
const environment = pmrem.fromScene(room, .04);
scene.environment = environment.texture;
room.dispose();
pmrem.dispose();
const sun = new T.DirectionalLight(0xfff8eb, 1.65);
sun.position.set(-.5, 1, .7);
scene.add(sun, new T.HemisphereLight(0xfffaff, 0xe3eeff, 1.6));

let car, applyLights, code, loadTimer;
let angle = -1.05, pitch = .24, height = .07;
const profile = new Map();
const point = new T.Vector3();
// A radial envelope of the visible body keeps wheels and roof inside the
// viewport through a full turn, without inspecting vertices on each frame.
function measure(model) {
  profile.clear();
  let top = 0;
  model.updateMatrixWorld(true);
  model.traverseVisible((part) => {
    if (!part.isMesh) return;
    const positions = part.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i).applyMatrix4(part.matrixWorld);
      const y = Math.round(point.y * 500) / 500;
      const r2 = point.x * point.x + point.z * point.z;
      if (r2 > (profile.get(y) || 0)) profile.set(y, r2);
      top = Math.max(top, y);
    }
  });
  for (const [y, square] of profile) profile.set(y, Math.sqrt(square));
  height = top * .43;
}
function framing() {
  const tan = Math.tan(T.MathUtils.degToRad(camera.fov / 2));
  const s = Math.sin(pitch), c = Math.cos(pitch);
  const horizontal = Math.hypot(c, 1 / (tan * camera.aspect * .92));
  const vertical = 1 / (tan * .91);
  let distance = 0;
  for (const [y, r] of profile) {
    const h = y - height;
    distance = Math.max(distance, h * s + r * horizontal,
      h * s + r * c + (r * s - h * c) * vertical,
      h * (s + c * vertical) + r * Math.abs(s * vertical - c));
  }
  return distance;
}
let lights = true, hovering = false, drag = null, visible = false, frame = 0, previous = 0;
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function draw() {
  if (!car || !visible || document.hidden) return;
  const distance = framing();
  const radius = distance * Math.cos(pitch);
  camera.position.set(radius * Math.sin(angle), height + distance * Math.sin(pitch), radius * Math.cos(angle));
  camera.lookAt(0, height, 0);
  renderer.render(scene, camera);
}
function rotate(now) {
  frame = requestAnimationFrame(rotate);
  const dt = now - previous;
  if (dt < 32) return;
  previous = now;
  angle += Math.min(dt, 80) * 2 * Math.PI / 32000;
  draw();
}
function resume() {
  cancelAnimationFrame(frame);
  if (!car || !visible || document.hidden || motion.matches || hovering || drag) return;
  previous = performance.now();
  frame = requestAnimationFrame(rotate);
}
function resize() {
  if (!innerWidth || !innerHeight) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(matchMedia('(pointer: coarse)').matches ? 1.6 : 2, devicePixelRatio));
  renderer.setSize(innerWidth, innerHeight, false);
  draw();
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  draw();
  resume();
}).observe(canvas);
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { draw(); resume(); });
motion.addEventListener('change', resume);

canvas.onpointerenter = (e) => {
  hovering = e.pointerType === 'mouse';
  resume();
};
canvas.onpointerleave = () => { hovering = false; resume(); };
canvas.onpointerdown = (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, pitch };
  resume();
};
canvas.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  angle = drag.angle - (e.clientX - drag.x) * 2 * Math.PI / innerWidth;
  pitch = T.MathUtils.clamp(drag.pitch + (e.clientY - drag.y) / innerHeight, .08, .43);
  draw();
};
canvas.onlostpointercapture = (e) => {
  if (drag?.id !== e.pointerId) return;
  drag = null;
  hovering = e.pointerType === 'mouse' && canvas.matches(':hover');
  resume();
};
canvas.onkeydown = (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  angle += e.key === 'ArrowLeft' ? .2 : -.2;
  draw();
};

function dispose(model) {
  model.removeFromParent();
  const resources = new Set();
  model.traverse((o) => {
    if (!o.isMesh) return;
    resources.add(o.geometry);
    resources.add(o.material);
    for (const value of [...Object.values(o.material), o.material.userData.sourceMap])
      if (value?.isTexture && value !== environment.texture) resources.add(value);
  });
  for (const resource of resources) {
    resource.dispose();
    if (resource.isTexture) resource.source.data?.close?.();
  }
}
const host = document.referrer ? new URL(document.referrer).origin : location.origin;
let revision = 0;
async function select(entry, version) {
  let model;
  try {
    model = await loadCar(entry, new URL('./', location.href), .49);
    if (version !== revision) return dispose(model);
    trim(model, entry);
    measure(model);
    applyLights = lamps(model, code);
    applyLights(lights);
    car = model;
    scene.add(car);
    angle = -1.05;
    pitch = .24;
    resize();
    resume();
    parent.postMessage({ type: 'turntable:ready', code }, host);
  } catch {
    if (model) dispose(model);
    if (version === revision) {
      car = applyLights = null;
      parent.postMessage({ type: 'turntable:lost' }, host);
    }
  }
}
window.addEventListener('message', (event) => {
  if (event.source !== parent || event.origin !== host || event.data?.type !== 'turntable:select') return;
  const entry = cars.find((item) => finishes[item.id]?.[0] === event.data.code);
  if (!entry) return;
  lights = !!event.data.lights;
  if (code === event.data.code) {
    applyLights?.(lights);
    draw();
    return;
  }
  code = event.data.code;
  clearTimeout(loadTimer);
  if (car) dispose(car);
  car = applyLights = null;
  resume();
  if (!revision) void select(entry, ++revision);
  else loadTimer = setTimeout(select, 90, entry, ++revision);
});
canvas.addEventListener('webglcontextlost', () => {
  cancelAnimationFrame(frame);
  parent.postMessage({ type: 'turntable:lost' }, host);
});
