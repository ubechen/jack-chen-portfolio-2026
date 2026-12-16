import {
  Fog,
  MathUtils,
  Mesh,
  Vector3,
  type Object3D,
  type Material,
  type PerspectiveCamera,
  type Scene,
} from 'three';

// The loading image uses this same lens at 5:2. Keep both the back row
// and the entrance in frame, even when the short axis changes on rotation.
const eye = new Vector3(0, 27, 32);
const centre = new Vector3(0, 1, 2.1);
const hold = 0.42;
const duration = 0.94;

export function campusArrival(canvas: HTMLCanvasElement, scene: Scene, arch: Object3D) {
  const mist = canvas.parentElement?.querySelector<HTMLElement>('.cp-overview');
  const lip = new Vector3();
  const layers = new Map<Material, { transparent: boolean; opacity: number }>();
  arch.traverse((object) => {
    if (object instanceof Mesh) {
      const m = object.material;
      layers.set(m, { transparent: m.transparent, opacity: m.opacity });
    }
  });

  let time = 0;
  let progress = 0;
  function finish() {
    if (progress === 1) return;
    progress = 1;
    delete canvas.dataset.opening;
    mist?.style.removeProperty('--vista');
    if (scene.fog instanceof Fog) {
      scene.fog.near = 16;
      scene.fog.far = 47;
    }
    layers.forEach((original, m) => Object.assign(m, original));
    layers.clear();
  }
  function pose(dt: number, aspect: number, dest: Vector3, aim: Vector3, fov: number) {
    time += dt;
    if (time >= hold + duration) {
      finish();
      return fov;
    }
    progress = MathUtils.smootherstep(time, hold, hold + duration);
    // Front-load some travel. The same distance covers many more pixels
    // near the visitor than it does at treetop height.
    const t = 1 - (1 - progress) ** 1.65;
    dest.lerp(eye, 1 - t);
    aim.lerp(centre, 1 - t);
    if (scene.fog instanceof Fog) {
      scene.fog.near = 16 + 19 * (1 - t);
      scene.fog.far = 47 + 26 * (1 - t);
    }
    const phase = progress < 0.72 ? 'wide' : 'landing';
    if (canvas.dataset.opening !== phase) canvas.dataset.opening = phase;
    const opacity = 1 - MathUtils.smoothstep(progress, 0.04, 0.39);
    layers.forEach((original, m) => {
      m.transparent = true;
      m.opacity = original.opacity * opacity;
    });
    const wide = Math.max(0.4, 0.5 / aspect);
    const end = Math.tan(MathUtils.degToRad(fov / 2));
    return MathUtils.radToDeg(2 * Math.atan(wide * (end / wide) ** progress));
  }
  function frameEdge(camera: PerspectiveCamera, height: number) {
    // Keep the valley beyond the foreground bank below the mist on tall
    // screens. Let the mist slide out of frame with the bank, not on a timer.
    const edge = Math.min(-lip.set(-6, 0, 17).project(camera).y, -lip.set(6, 0, 17).project(camera).y);
    // Both gradient axes must use the same *length* on portrait displays.
    mist?.style.setProperty('--vista', Math.round(Math.min(1.1, 0.413 * edge) * height) + 'px');
  }
  return {
    pose,
    frameEdge,
    finish,
    get progress() {
      return progress;
    },
  };
}
