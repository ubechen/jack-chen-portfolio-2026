import * as T from 'three';

// The permanent valley keeps its original blocks until both palettes and
// the entire replacement mesh are ready. No extra request on campus entry.
export function district(valley: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>, fixedCount: number) {
  const controller = new AbortController();
  const { signal } = controller;
  let phase: 'idle' | 'loading' | 'ready' | 'fallback' = 'idle';
  let model: T.BufferGeometry | undefined;
  let request: Promise<void> | undefined;
  let core = 0;
  let dark = false;
  let paint: (night: boolean) => void;

  async function load() {
    phase = 'loading';
    try {
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      if (signal.aborted) return;
      const response = await fetch(import.meta.env.BASE_URL + 'city/xinyi.glb?v=3', { signal });
      if (!response.ok) throw new Error('Missing district');
      const result = await new GLTFLoader().parseAsync(await response.arrayBuffer(), '');
      const mesh = result.scene.getObjectByName('Xinyi');
      if (!(mesh instanceof T.Mesh)) throw new Error('Invalid district');
      const geo: T.BufferGeometry = mesh.geometry;
      mesh.material.dispose();
      const day = geo.getAttribute('color');
      const night = geo.getAttribute('_night');
      core = mesh.userData.coreIndices;
      if (
        signal.aborted || !day || !night || day.count !== night.count ||
        day.itemSize !== 4 || night.itemSize !== 4 || day.count !== geo.getAttribute('position')?.count ||
        !Number.isInteger(core) || core <= 0 || core > (geo.index?.count ?? 0)
      ) {
        geo.dispose();
        throw new Error('Incomplete district');
      }

      // Store the daytime palette at 8 bits, retaining 16-bit linear precision
      // for the dark tones. Expand once, never while the camera is moving.
      const color = night.clone();
      const daylight = day.array instanceof Uint8Array
        ? Uint16Array.from(day.array, (value) => value * 257)
        : day.array;
      geo.setAttribute('color', color);
      geo.deleteAttribute('_night');
      paint = (nightMode) => {
        color.set(nightMode ? night.array : daylight);
        color.needsUpdate = true;
      };
      paint(dark);
      mesh.material = valley.material;
      mesh.layers.mask = valley.layers.mask;
      valley.add(mesh);
      valley.geometry.setDrawRange(0, fixedCount);
      model = geo;
      phase = 'ready';
    } catch {
      // Even offline or with an older deployment, the base city remains whole.
      phase = 'fallback';
    }
  }

  const prepare = () => (request ??= load());
  return {
    prepare,
    view(camera: T.Camera) {
      if (phase === 'idle' && camera.matrixWorld.elements[10] < -0.08) void prepare();
      if (model) {
        const small = camera instanceof T.PerspectiveCamera && camera.aspect < 1;
        model.setDrawRange(0, small ? core : model.index!.count);
      }
    },
    light(night: boolean) {
      dark = night;
      paint?.(dark);
    },
    status: () => ({ phase, triangles: model ? model.drawRange.count / 3 : 0 }),
    dispose: () => controller.abort(),
  };
}
