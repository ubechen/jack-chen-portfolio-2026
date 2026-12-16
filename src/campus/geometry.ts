import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Bake only opaque, fixed parts. Preserve screen textures, moving wheels and both character rigs.
export function batchSolids(root: T.Group) {
  root.updateWorldMatrix(true, true);
  const inverse = root.matrixWorld.clone().invert();
  const parts: T.Mesh[] = [];
  root.traverse((o) => {
    if (
      o instanceof T.Mesh &&
      !(o instanceof T.InstancedMesh) &&
      o.material instanceof T.MeshStandardMaterial &&
      !o.material.transparent &&
      !o.material.map &&
      !o.material.emissive.getHex()
    )
      parts.push(o);
  });
  if (parts.length < 2) return;
  const groups = [[], []] as T.BufferGeometry[][];
  for (const o of parts) {
    const m = o.material as T.MeshStandardMaterial;
    const geo: T.BufferGeometry = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, o.matrixWorld));
    for (const k of Object.keys(geo.attributes))
      if (!['normal', 'position'].includes(k)) geo.deleteAttribute(k);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) m.color.toArray(colors, i);
    geo.setAttribute('color', new T.BufferAttribute(colors, 3));
    groups[+(m.metalness > 0.34)].push(geo);
    o.removeFromParent();
    o.geometry.dispose();
  }
  groups.forEach((items, metal) => {
    if (!items.length) return;
    const merged = mergeGeometries(items);
    const surface = metal
      ? new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.48 })
      : new T.MeshLambertMaterial({ vertexColors: true });
    const mesh = new T.Mesh(merged, surface);
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
    items.forEach((g) => g.dispose());
  });
}
