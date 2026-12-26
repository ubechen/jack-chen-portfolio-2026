import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { world } from 'original-world';
import { finishWheels } from '../racing-cars.local/race-trim.js';
import { loadCar } from '../racing-cars.local/load-car.js';
import { displayRows } from '../racing-cars.local/model-types.js';
import cars from '../racing-cars.local/manifest.json';

// The public display uses all twelve slots, independent of private garage preferences.
const slots = [...displayRows, 'mazda-rx7-fd', 'nissan-skyline-gt-r-r34', 'audi-tt-roadster', 'mazda-mx5-na'];
const palette = {
  'ferrari-f40': '#ff1510',
  'jaguar-xj220': '#128061',
  'porsche-959': '#b5b9bf',
  'pagani-zonda-c12': '#a2b3c8',
  'toyota-supra-mk4': '#ffffff',
  'subaru-impreza-gc8': '#175ee6',
  'mini-cooper-s-f56': '#d40b13',
  'fiat-500-2016': '#ee4c00',
  'mazda-rx7-fd': '#ffbb00',
  'nissan-skyline-gt-r-r34': '#1449c1',
  'audi-tt-roadster': '#009cee',
  'mazda-mx5-na': '#06432e',
};
const roster = slots.map((id) => cars.find((car) => car.id === id));
const total = roster.length;
const staged = new Map();
const $ = (id) => document.getElementById(id);
const stage = $('stage');
const retry = $('retry');
const scene = new T.Scene();
const renderer = new T.WebGLRenderer({ antialias: true });
renderer.domElement.addEventListener('webglcontextlost', window.unavailable);
const touch = matchMedia('(pointer: coarse)').matches;
renderer.setPixelRatio(Math.min(touch ? 1.25 : 1.5, devicePixelRatio));
stage.prepend(renderer.domElement);
const cam = new T.PerspectiveCamera(40, 1, 0.05, 110);
const orbit = new OrbitControls(cam, renderer.domElement);
orbit.minDistance = 0.68;
orbit.maxDistance = 12;
orbit.maxPolarAngle = 1.79;
orbit.enabled = false;

// Build only the small front row. There are no low-detail cars behind the cover.
const campus = world({ detailedCabinet: true });
const cab = campus.cabinet;
const glass = cab.getObjectByName('Display case glass');
campus.landscape.light(false, 14);
const sun = new T.DirectionalLight(0xfff0df, 2.13);
sun.position.set(10, 19, 8);
scene.add(campus.root, new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76), sun);
scene.background = new T.Color(0xabe0f5);
scene.fog = new T.Fog(scene.background, 16, 47);
const gen = new T.PMREMGenerator(renderer),
  room = new RoomEnvironment();
const env = gen.fromScene(room, 0.02).texture;
gen.dispose();
room.dispose();

const center = new T.Vector3(cab.position.x, 1.2, cab.position.z);
let viewKey = 'front',
  frame;
function draw() {
  cam.updateMatrixWorld();
  // Clip nearby trees and pillars even on tall screens where the camera backs away.
  const depth = -center.clone().applyMatrix4(cam.matrixWorldInverse).z;
  cam.near = Math.max(0.05, depth - 2.85);
  cam.updateProjectionMatrix();
  campus.landscape.view(cam);
  renderer.render(scene, cam);
}
function schedule() {
  if (stage.dataset.ready !== 'true') return;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    draw();
  });
}
orbit.addEventListener('change', schedule);
function camera(key) {
  viewKey = key;
  const controls = Math.min(0.28, 70 / stage.clientHeight);
  const d = Math.max(3.95 / (1 - controls), 2.71 / cam.aspect);
  const offset =
    key === 'wide' ? [3.6, 2.1, 6.3] : key === 'angle' ? [0.39 * d, 0.19 * d, 0.94 * d] : [0, 0.14 * d, d];
  orbit.target.copy(center);
  orbit.target.y -= controls * 1.4;
  cam.position.copy(orbit.target).add(new T.Vector3(...offset));
  orbit.update();
  schedule();
}
function resize() {
  const w = stage.clientWidth,
    h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
  camera(viewKey);
}
new ResizeObserver(resize).observe(stage);
resize();
const views = document.querySelectorAll('[data-view]');
for (const button of views)
  button.onclick = () => {
    camera(button.dataset.view);
    views.forEach((view) => view.setAttribute('aria-pressed', String(view === button)));
  };
$('glass').onclick = () => {
  glass.visible = !glass.visible;
  $('glass').textContent = glass.visible ? '隱藏櫃門' : '顯示櫃門';
  schedule();
};
// A hint of grey and a soft reflection, without screen-space refraction.
const windowGlass = new T.MeshStandardMaterial({
  color: 0x859299, roughness: 0.19, metalness: 0.16, envMap: env,
  transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide,
});
windowGlass.forceSinglePass = true;
const cabinPanes = {
  'ferrari-f40': ['Object_22', 'Object_36'],
  'jaguar-xj220': ['Object_22'],
  'porsche-959': ['Object_73'],
  'toyota-supra-mk4': ['Object_41', 'Object_52', 'Object_74', 'Object_81', 'Object_84', 'Object_115'],
  'subaru-impreza-gc8': ['Object_25', 'Object_36', 'Object_45'],
  'mini-cooper-s-f56': ['body_28'],
  'fiat-500-2016': ['Glass_WindowBack_0', 'Glass_WindowFront_0', 'Glass_WindowSide_0'],
  'audi-tt-roadster': ['tt_cc15_exterior_glass_0'],
  'mazda-mx5-na': ['Cube001_Material010_0'],
};

function tintCabinGlass(mesh, id) {
  if (cabinPanes[id]?.includes(mesh.name)) {
    mesh.material = windowGlass;
    mesh.visible = true;
    return;
  }
  const rx7 = id === 'mazda-rx7-fd' && mesh.name === 'Object_11';
  const zonda = id === 'pagani-zonda-c12' && mesh.name === 'main_glass_glass_0';
  if (!rx7 && !zonda) return;

  // These panes share a mesh with the tail lights and instruments. Filter
  // once in loadCar's normalized coordinates, before shelf placement.
  const { index, attributes } = mesh.geometry;
  if (!index) return;
  const point = new T.Vector3();
  const keep = [], windows = [];
  for (let i = 0; i < index.count; i += 3) {
    point.fromBufferAttribute(attributes.position, index.getX(i)).applyMatrix4(mesh.matrixWorld);
    const pane = rx7
      ? point.y > 0.102 && point.z > -0.21 && point.z < 0.1
      : i >= 1467 * 3 && point.y > 0.09;
    (pane ? windows : keep).push(index.getX(i), index.getX(i + 1), index.getX(i + 2));
  }
  if (!windows.length) return;
  mesh.geometry.setIndex(keep);
  const panes = new T.BufferGeometry();
  panes.setAttribute('position', attributes.position);
  if (attributes.normal) panes.setAttribute('normal', attributes.normal);
  panes.setIndex(windows);
  mesh.add(new T.Mesh(panes, windowGlass));
}

// The TT uses untextured linear base colours. Under the cabinet's fill
// light the original 0.06–0.08 trim reads as grey. Keep rubber, plastic,
// upholstery and brushed metal distinct without changing the shared glass.
const roadsterTrim = {
  wheel_rubber: ['#16181d', 0.89, 0, 0.22],
  black_plastic: ['#20232b', 0.69, 0, 0.31],
  interior: ['#252831', 0.77, 0, 0.28],
  panel: ['#14171d', 0.69, 0, 0.28],
  sits_leather: ['#25242b', 0.55, 0, 0.39],
  brakes: ['#3a3e46', 0.53, 0.34, 0.51],
  metal_dark: ['#494e58', 0.38, 0.52, 0.62],
  metal: ['#b5bcc4', 0.36, 0.63, 0.69],
  chrome: ['#d5dce3', 0.24, 0.76, 0.74],
};
function place(car, c, index) {
  car.traverse((o) => {
    if (!o.isMesh) return;
    tintCabinGlass(o, c.id);
    finishWheels(o, c.id);
    const m = o.material;
    if (m.isMeshStandardMaterial) {
      m.envMap = env;
      m.envMapIntensity = 0.87;
    }
    // Avoid a second render of the campus for every transmissive window.
    if (m.transmission > 0) {
      m.opacity = Math.max(0.21, 1 - m.transmission);
      m.transmission = 0;
      m.transparent = true;
      m.depthWrite = false;
      m.forceSinglePass = true;
    }
    const roadster = c.id === 'audi-tt-roadster';
    if (roadster && Object.hasOwn(roadsterTrim, m.name)) {
      const [color, roughness, metalness, envMapIntensity] = roadsterTrim[m.name];
      m.color.set(color);
      Object.assign(m, { roughness, metalness, envMapIntensity });
    }
    if (![c.paintIndex].flat().includes(o.userData.garageSlot)) return;
    m.map = null;
    m.color.set(palette[c.id]);
    m.metalness = 0.29;
    m.roughness = 0.245;
    if (roadster) {
      m.envMapIntensity = 0.54;
      m.metalness = 0.41;
      m.roughness = 0.32;
    }
    if (c.id === 'jaguar-xj220') {
      m.aoMapIntensity = 0.48;
      m.roughnessMap = null;
      m.metalnessMap = null;
    }
    if (c.id === 'ferrari-f40') {
      m.emissive.set('#ff1000');
      m.emissiveIntensity = 0.22;
    }
  });
  const row = Math.floor(index / 2);
  car.rotation.y = ((index % 2 === row % 2 ? -1 : 1) * Math.PI) / 2 + 0.07;
  car.updateMatrixWorld(true);
  const size = new T.Box3().setFromObject(car, true).getSize(new T.Vector3());
  car.scale.multiplyScalar(Math.min(1, 0.249 / size.y, 0.315 / size.z, 0.59 / size.x));
  car.position.set(index % 2 ? 0.361 : -0.361, 0.235 + (5 - row) * 0.34, -0.126);
}
const base = new URL('./', location.href);
const attempts = new Map();
async function prepare(index) {
  const c = roster[index];
  const attempt = attempts.get(index) || 0;
  attempts.set(index, attempt + 1);
  const url = new URL(c.file, base);
  if (attempt) url.searchParams.set('retry', String(Date.now()));
  // A stalled transfer must not block the entire display. Consume the self-contained
  // GLB through the same garage decoder, releasing its temporary URL immediately.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  let objectURL;
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw Error('Model transfer failed');
    const blob = await response.blob();
    if (!blob.size) throw Error('Empty model');
    objectURL = URL.createObjectURL(blob);
  } finally {
    clearTimeout(timeout);
  }
  try {
    const car = await loadCar({ ...c, file: objectURL }, base, 0.535);
    place(car, c, index);
    staged.set(index, car);
  } finally {
    URL.revokeObjectURL(objectURL);
  }
}
function progress() {
  $('count').textContent = staged.size + ' / ' + total;
  $('fill').style.width = (100 * staged.size) / total + '%';
  stage.dataset.count = String(staged.size);
}
const paint = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
async function loadMissing() {
  retry.hidden = true;
  $('label').textContent = '正在載入模型車…';
  $('hint').textContent = staged.size
    ? '已保留載入完成的模型。'
    : '首次下載約 ' +
      Math.round(roster.reduce((sum, c) => sum + c.bytes, 0) / 1e6) +
      ' MB，完成後會一起展示。';
  progress();
  const missing = roster.map((_, index) => index).filter((index) => !staged.has(index));
  async function worker() {
    while (missing.length && !stage.dataset.error) {
      const index = missing.shift();
      try {
        await prepare(index);
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 600));
        try {
          await prepare(index);
        } catch {
          continue;
        }
      }
      progress();
    }
  }
  // Bound concurrent decoding on phones and keep the models off scene until all are ready.
  await Promise.all([worker(), worker()]);
  if (stage.dataset.error) return;
  if (staged.size !== total) {
    $('label').textContent = '還有 ' + (total - staged.size) + ' 台未載入';
    $('hint').textContent = '請確認網路連線，已完成的模型會保留。';
    retry.textContent = '重試未載入的模型';
    retry.hidden = false;
    return;
  }
  $('label').textContent = '正在準備展示…';
  $('hint').textContent = '拖曳旋轉視角，雙指或滾輪縮放。';
  $('fill').style.background = '#18755e';
  await paint();
  cab.add(...roster.map((_, index) => staged.get(index)));
  draw();
  await paint();
  if (stage.dataset.error || renderer.getContext().isContextLost()) return window.unavailable();
  orbit.enabled = true;
  stage.dataset.ready = 'true';
  schedule();
}
function load() {
  loadMissing().catch(window.unavailable);
}
retry.onclick = load;
T.DefaultLoadingManager.onLoad = schedule;
load();
