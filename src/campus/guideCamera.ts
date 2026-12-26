import { OrthographicCamera, PerspectiveCamera, Vector3 } from 'three';

// The open map pauses the tour. A separate lens leaves the walking camera,
// orbit, zoom, and any in-progress ride exactly as the visitor left them.
const areas = {
  entrance: [0, 2.62, 11.84, 0, 1.17, 11.65, 4.98],
  lab: [-7.49, 1.52, -7.09, 3.65, 8.19, 8.82, 6.37],
  products: [7.14, 1.48, -6.74, -3.5, 8.91, 9.74, 7.39],
  studio: [-7.61, 1.35, 2.01, 3.62, 7.42, 8.36, 6.38],
  cafe: [9.04, 1.28, 3.23, -5.36, 8.47, 8.29, 6.44],
} as const;
export type GuideView = 'plan' | 'overlook' | keyof typeof areas;

export function guideCamera(view: GuideView, aspect: number) {
  if (view === 'overlook') {
    // Match the view over the railing. Keep the skyline above the controls.
    const cam = new PerspectiveCamera(aspect < 1 ? 68 : 55, aspect, 0.075, 125);
    cam.position.set(0, 2.56, 16.79);
    cam.lookAt(aspect < 1 ? 2 : 0, 2.56 - 10 * Math.tan(aspect < 1 ? 0.24 : 0.19), 26.79);
    return cam;
  }
  if (view === 'plan') {
    // North at the top, matching the plan, without perspective distortion.
    const half = Math.max(17.6, 15.9 / aspect);
    const cam = new OrthographicCamera(-half * aspect, half * aspect, half, -half, 0.1, 75);
    cam.position.set(0, 36, 3.12);
    cam.up.set(0, 0, -1);
    cam.lookAt(0, 0, 3.12);
    return cam;
  }
  const [x, y, z, dx, dy, dz, width] = areas[view];
  const cam = new PerspectiveCamera(48, aspect, 0.075, 125);
  const center = new Vector3(x, y, z);
  const ray = new Vector3(dx, dy, dz);
  // On a portrait screen a long pullback would put the entrance behind
  // the railing. Widen the lens there and stay near the gate.
  const needed = width / (aspect * ray.length());
  const limit = view === 'entrance' ? 1.2 : 2.65;
  const fit = Math.min(limit, Math.max(1, needed / Math.tan((Math.PI * cam.fov) / 360)));
  cam.fov = Math.max(cam.fov, (360 / Math.PI) * Math.atan(needed / fit));
  cam.updateProjectionMatrix();
  cam.position.copy(center).addScaledVector(ray, fit);
  cam.lookAt(center);
  return cam;
}
