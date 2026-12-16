import * as T from 'three';

export type Mood = 'neutral' | 'happy' | 'angry' | 'sad' | 'laugh';

// Jack's GLB has a single skin. The lip is a separate material but both
// brows share a draw call with the hair. Work in bind space, once per click.
export function expressions(group: T.Group, head: T.Object3D, eyes: T.Object3D) {
  let current: Mood = 'neutral';
  let lip: T.Mesh;
  const brows: { pos: T.BufferAttribute; i: number; x: number; y: number }[] = [];
  group.traverse((o) => {
    if (o instanceof T.Mesh && o.material.name === '8d4135') lip = o;
    if (!(o instanceof T.SkinnedMesh)) return;
    if (o.material.name !== 'hair') return;
    const pos = o.geometry.attributes.position as T.BufferAttribute;
    const joints = o.geometry.attributes.skinIndex;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      if (
        y > 1.702 &&
        y < 1.734 &&
        pos.getZ(i) > 0.16 &&
        Math.abs(x) < 0.172 &&
        o.skeleton.bones[joints.getX(i)] === head
      )
        brows.push({ pos, i, x, y });
    }
  });
  // Local neck coordinates for both the Blender rig and the procedural fallback.
  const accents = new T.Group();
  head.add(accents);
  accents.scale.set(1 / head.scale.x, 1 / head.scale.y, 1 / head.scale.z);
  const faces: Partial<Record<Mood, T.Group>> = {};
  function make(mood: Mood) {
    const g = new T.Group();
    const smile = mood === 'happy' || mood === 'laugh',
      wide = mood === 'laugh';
    const w = wide ? 0.087 : smile ? 0.079 : 0.055;
    // Subdivide across the smile so triangles follow the rounded cheeks.
    function ribbon(width: number, edge: number, top: number, base: number, color: string, depth: number) {
      const geo = new T.PlaneGeometry(1, 1, 32, 4);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const unit = pos.getX(i) * 2;
        const x = unit * width;
        const y = T.MathUtils.lerp(edge, T.MathUtils.lerp(base, top, pos.getY(i) + 0.5), 1 - unit * unit);
        pos.setXYZ(i, x, y, depth - 1.46 * x * x - 0.21 * Math.max(0, 0.106 - y));
      }
      geo.computeVertexNormals();
      g.add(new T.Mesh(geo, new T.MeshStandardMaterial({ color, side: T.DoubleSide })));
    }
    ribbon(
      w,
      smile ? 0.134 : 0.097,
      smile ? 0.125 : 0.118,
      wide ? 0.06 : smile ? 0.088 : 0.104,
      '#6f2926',
      0.223,
    );
    if (smile) ribbon(w * 0.84, 0.129, 0.123, wide ? 0.101 : 0.108, '#fff9ee', 0.225);
    if (wide) {
      ribbon(0.046, 0.082, 0.092, 0.067, '#ec8884', 0.226);
      const ink = new T.MeshStandardMaterial({ color: '#302127' });
      for (const s of [-1, 1]) {
        const curve = new T.CatmullRomCurve3([
          new T.Vector3(0.059 * s, 0.245, 0.227),
          new T.Vector3(0.099 * s, 0.263, 0.224),
          new T.Vector3(0.14 * s, 0.244, 0.21),
        ]);
        g.add(new T.Mesh(new T.TubeGeometry(curve, 16, 0.0058, 8, false), ink));
      }
    }
    if (mood === 'sad') {
      const tear = new T.Mesh(
        new T.SphereGeometry(1, 12, 10),
        new T.MeshStandardMaterial({ color: '#96d9ef', roughness: 0.18 }),
      );
      tear.position.set(0.132, 0.174, 0.198);
      tear.scale.set(0.014, 0.024, 0.012);
      g.add(tear);
    }
    accents.add(g);
    return g;
  }
  function set(mood: Mood) {
    if (current === mood) return;
    current = mood;
    if (lip) lip.visible = mood === 'neutral';
    for (const [key, face] of Object.entries(faces)) face.visible = key === mood;
    if (mood !== 'neutral') faces[mood] ??= make(mood);
    for (const { pos, i, x, y } of brows) {
      const u = (Math.abs(x) - 0.1) / 0.06;
      const offset =
        mood === 'angry'
          ? u * 0.017 + 0.002
          : mood === 'sad'
            ? 0.008 - u * 0.019
            : mood === 'laugh'
              ? 0.016
              : mood === 'happy'
                ? 0.008
                : 0;
      pos.setY(i, y + offset);
      pos.needsUpdate = true;
    }
  }
  function update(t: number) {
    if (current === 'neutral') return;
    if (current === 'laugh') {
      head.rotation.x -= 0.13 + 0.043 * Math.sin(t * 13);
      head.position.y += 0.011 * Math.sin(t * 13);
      eyes.scale.y = 0.001;
    } else if (current === 'angry') {
      head.rotation.x += 0.083;
      eyes.scale.y *= 0.72;
    } else if (current === 'sad') {
      head.rotation.x += 0.107;
      head.rotation.z -= 0.13;
      eyes.scale.y *= 0.88;
    } else {
      eyes.scale.y *= 0.83;
      head.rotation.z += 0.084;
    }
  }
  return { set, update };
}
