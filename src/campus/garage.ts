import * as T from 'three';
import { contact, paint } from './world';
import type { Point } from './navigation';

const bays = [
  { name: 'ferrari-f40', code: 'F40', x: -1.93, yaw: 0.39 },
  { name: 'toyota-supra-mk4', code: 'A80', x: 1.93, yaw: 0.39 },
] as const;
export type GarageChoice = (typeof bays)[number]['code'] | 'both';

// Only the path beside the hedge is walkable. Orbiting the camera alone
// should never trigger a suggestion.
export function besideGarage([x, z]: Point) {
  return x <= -11.65 && z >= 0 && z <= 8.35;
}

// A display on the far side of the planted boundary, outside the walkable grid.
// One batch for the apron, markings, wheel stops, low rail and sign supports.
function forecourt() {
  const root = new T.Group();
  root.name = 'Sky Rush Garage';
  root.position.set(-18.85, 0, 3.95);
  root.rotation.y = Math.PI / 2;
  const navy = '#152c44',
    yellow = '#ffb71c',
    ivory = '#fff1cb';
  const blocks: [string, T.Matrix4][] = [];
  function box(color: string, x: number, y: number, z: number, w: number, h: number, d: number, angle = 0) {
    const matrix = new T.Matrix4().makeRotationY(angle);
    matrix.scale(new T.Vector3(w, h, d)).setPosition(x, y, z);
    blocks.push([color, matrix]);
  }
  box('#536273', 0, 0.015, 0, 8.95, 0.11, 6.95);
  // Stop the diagonal paint inside the concrete curbs.
  for (const x of [-3.35, 0, 3.35]) box(ivory, x, 0.072, 0, 0.062, 0.008, 5.02, 0.39);
  for (const { x, yaw } of bays) {
    box('#d9d4bc', x - 0.91, 0.143, -2.23, 1.45, 0.146, 0.2, yaw);
    const shadow = contact();
    shadow.position.set(x, 0.084, 0);
    shadow.rotation.order = 'YXZ';
    shadow.rotation.y = yaw;
    shadow.scale.set(2.52, 6.7, 1);
    shadow.material.color.set('#212b3a');
    root.add(shadow);
  }
  for (const side of [-1, 1]) {
    const x = side * 3.89;
    box(navy, x, 1.52, -3.22, 0.16, 2.95, 0.18);
    box(yellow, x, 0.36, -3.22, 0.21, 0.55, 0.25);
    box('#ced1c7', side * 4.41, 0.14, 0, 0.14, 0.14, 6.95);
    box(navy, side * 4.32, 0.44, 3.32, 0.12, 0.81, 0.12);
    box(yellow, side * 4.32, 0.87, 3.32, 0.135, 0.085, 0.135);
  }
  box(navy, 0, 0.44, 3.32, 0.12, 0.81, 0.12);
  box(yellow, 0, 0.87, 3.32, 0.135, 0.085, 0.135);
  box(navy, 0, 0.48, 3.32, 8.66, 0.065, 0.065);
  box(navy, 0, 0.37, -3.28, 8.86, 0.56, 0.17);
  for (const x of [-2, 2]) box(yellow, x, 0.6, -3.17, 3.28, 0.06, 0.05);
  box(navy, 0, 2.69, -3.22, 8.52, 0.99, 0.21);
  box(yellow, 0, 2.17, -3.22, 8.52, 0.055, 0.24);
  const structure = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), blocks.length);
  blocks.forEach(([color, matrix], i) => {
    structure.setMatrixAt(i, matrix);
    structure.setColorAt(i, new T.Color(color));
  });
  structure.receiveShadow = true;
  root.add(structure);
  const map = paint(1536, 172, (c) => {
    c.fillStyle = navy;
    c.fillRect(0, 0, 1536, 172);
    c.fillStyle = ivory;
    c.font = 'italic 900 112px Arial, sans-serif';
    c.textBaseline = 'middle';
    c.fillText('SKY RUSH', 229, 94);
    c.fillStyle = yellow;
    c.font = '700 92px Arial, sans-serif';
    c.fillText('GARAGE', 876, 94);
    for (const start of [36, 1372])
      for (let row = 0; row < 4; row++)
        for (let col = row % 2; col < 4; col += 2) c.fillRect(start + col * 32, 22 + row * 32, 32, 32);
  });
  const sign = new T.Mesh(new T.PlaneGeometry(8.4, 0.94), new T.MeshBasicMaterial({ map }));
  sign.position.set(0, 2.69, -3.105);
  root.add(sign);
  return { root, sign };
}

type Level = 'vista' | 'detail';
export function skyRushGarage(parent: T.Object3D, free: (o: T.Object3D) => void) {
  const { root, sign } = forecourt();
  const bounds = new WeakMap<T.Object3D, T.Box3>();
  root.visible = false;
  parent.add(root);
  const loaded: Partial<Record<Level, T.Group>> = {};
  const pending = new Map<Level, AbortController>();
  const retry = { vista: 0, detail: 0 };
  let disposed = false,
    close = false,
    lastNear = 0;
  async function load(level: Level) {
    if (loaded[level] || pending.has(level) || performance.now() < retry[level]) return;
    const controller = new AbortController();
    pending.set(level, controller);
    const timeout = setTimeout(() => controller.abort(), 20000);
    let group: T.Group | undefined;
    try {
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      if (disposed) return;
      const res = await fetch(import.meta.env.BASE_URL + 'campus/garage/' + level + '.glb?v=2', {
        signal: controller.signal,
      });
      if (!res.ok) throw Error('Garage model unavailable');
      const { scene: cars } = await new GLTFLoader().parseAsync(await res.arrayBuffer(), '');
      group = cars;
      if (disposed) return;
      for (const bay of bays) {
        const car = cars.getObjectByName(bay.name);
        if (!car) throw Error('Garage model incomplete');
        car.position.set(bay.x, 0.074, 0);
        car.rotation.y = bay.yaw;
      }
      cars.visible = false;
      root.add(cars);
      loaded[level] = cars;
      group = undefined;
    } catch {
      // Never gate entry on an optional asset, or uncover half a pair of cars.
      retry[level] = performance.now() + 60000;
    } finally {
      if (group) free(group);
      clearTimeout(timeout);
      pending.delete(level);
    }
  }
  void load('vista');
  return {
    pick(ray: T.Raycaster, hover: boolean, best: number) {
      const cars = loaded.detail?.visible ? loaded.detail : loaded.vista;
      if (!root.visible || !cars?.visible) return;
      let choice: GarageChoice | undefined;
      function test(target: T.Object3D, code: GarageChoice) {
        // Static models. Only test the detailed triangles on a tap inside the bounds.
        let box = bounds.get(target);
        if (!box) {
          box = new T.Box3().setFromObject(target);
          bounds.set(target, box);
        }
        const point = ray.ray.intersectBox(box, new T.Vector3());
        if (!point || point.distanceTo(ray.ray.origin) >= best) return;
        const distance = hover ? point.distanceTo(ray.ray.origin) : ray.intersectObject(target)[0]?.distance;
        if (distance < best) {
          best = distance;
          choice = code;
        }
      }
      test(sign, 'both');
      for (const bay of bays) test(cars.getObjectByName(bay.name), bay.code);
      return choice;
    },
    update([x, z]: Point, time: number, eye?: T.Vector3) {
      // Orbit and pan can bring the lens close while the visitor is still far away.
      const d2 = Math.min(
        (x - root.position.x) ** 2 + (z - root.position.z) ** 2,
        eye ? eye.distanceToSquared(root.position) : Infinity,
      );
      close = d2 < (close ? 13 : 11) ** 2;
      if (close) {
        lastNear = time;
        if (!loaded.detail) void load('detail');
        if (!loaded.vista && !loaded.detail) void load('vista');
      }
      const { vista, detail } = loaded;
      if (detail && vista && !close && time - lastNear > 15) {
        detail.removeFromParent();
        free(detail);
        delete loaded.detail;
      }
      const active = close && loaded.detail ? loaded.detail : vista || loaded.detail;
      root.visible = !!active;
      if (vista) vista.visible = active === vista;
      if (detail) detail.visible = active === detail;
    },
    get level() {
      return loaded.detail?.visible ? 'detail' : loaded.vista?.visible ? 'vista' : 'off';
    },
    dispose() {
      disposed = true;
      for (const controller of pending.values()) controller.abort();
      root.removeFromParent();
      free(root);
    },
  };
}
