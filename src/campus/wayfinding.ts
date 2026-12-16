import * as T from 'three';

// Measured in metres along the paint, not in spline parameters. The two
// branches in each aisle share the same bend and dash phase.
export function wayfinding() {
  const vertices: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const stripe = new T.Color('#f3db9e'),
    arrow = new T.Color('#e7ba65');
  const half = 0.037,
    dash = 0.78,
    gap = 0.32,
    pitch = dash + gap;
  const vertex = (p: T.Vector2, color: T.Color) => {
    colors.push(color.r, color.g, color.b);
    vertices.push(p.x, 0.026, p.y);
  };
  // Join two cross-sections of one flat strip. The arrow is a single chevron
  // with a mitred point so the two halves can't overlap at low camera angles.
  function join() {
    const i = vertices.length / 3 - 4;
    indices.push(i, i + 1, i + 2, i + 2, i + 1, i + 3);
  }
  function paint(path: T.Path, arrows: number[]) {
    const length = path.getLength();
    const sample = (s: number) => path.getPoint(s / length);
    for (let start = 0, i = 0; start + dash <= length + 0.0001; start += pitch, i++) {
      const mid = start + dash / 2;
      if (arrows.includes(i)) {
        const p = sample(mid),
          d = sample(mid + 0.04)
            .sub(sample(mid - 0.04))
            .normalize();
        const normal = new T.Vector2(-d.y, d.x);
        for (const side of [-1, 0, 1]) {
          const q = p
            .clone()
            .addScaledVector(normal, 0.19 * side)
            .addScaledVector(d, side === 0 ? 0.104 : -0.092);
          vertex(q.clone().addScaledVector(d, 0.052), arrow);
          vertex(q.clone().addScaledVector(d, -0.052), arrow);
          if (side !== -1) join();
        }
      } else {
        const steps = path.curves.length > 1 && i < 2 ? 6 : 1;
        for (let j = 0; j <= steps; j++) {
          const s = start + (dash * j) / steps;
          const p = sample(s);
          const tangent = sample(Math.min(length, s + 0.005))
            .sub(sample(Math.max(0, s - 0.005)))
            .normalize();
          const n = new T.Vector2(-tangent.y, tangent.x).multiplyScalar(half);
          vertex(p.clone().sub(n), stripe);
          vertex(p.clone().add(n), stripe);
          if (j) join();
        }
      }
    }
  }
  const spine = new T.Path();
  spine.moveTo(0, 12.8);
  spine.lineTo(0, -5.65);
  paint(spine, [2, 9, 15]);
  for (const side of [-1, 1]) {
    for (const z of [4.05, -5.32]) {
      const bend = new T.Path();
      const r = 2.15;
      const start = side > 0 ? Math.PI + 0.59 : -0.59;
      bend.absarc(side * r, z + r, r, start, side > 0 ? Math.PI * 1.5 : -Math.PI / 2, side < 0);
      bend.lineTo(side * (z > 0 ? 9.95 : 11.35), z);
      paint(bend, [3]);
    }
  }
  const mesh = new T.BufferGeometry();
  mesh.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  mesh.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  mesh.setIndex(indices);
  mesh.computeVertexNormals();
  const paintwork = new T.Mesh(mesh, new T.MeshLambertMaterial({ vertexColors: true }));
  paintwork.name = 'Campus wayfinding';
  paintwork.receiveShadow = true;
  return paintwork;
}
