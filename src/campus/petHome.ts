import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchSolids } from './geometry';
import { homes, type Pet } from './navigation';

// Local +Z is the doorstep. The two signs face across the path toward the plaza.
export function petHome(kind: Pet) {
  const {
    at: [x, z],
    name,
  } = homes[kind];
  const dog = kind === 'dog';
  const root = new T.Group();
  root.name = name;
  root.position.set(x, 0, z);
  root.rotation.y = Math.PI;
  const navy = '#183c55',
    vanilla = '#ffedca',
    wood = '#d08b54',
    trim = '#fbd49a';
  const material = new T.MeshStandardMaterial();
  function part(geo: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    const mesh = new T.Mesh(geo, material.clone());
    mesh.material.color.set(color);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  }
  function block(color: string, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.018) {
    return part(new RoundedBoxGeometry(w, h, d, 1, r), color, x, y, z);
  }
  function pillow(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    return part(new T.SphereGeometry(1, 24, 12).scale(w, h, d), color, x, y, z);
  }
  function piping(points: T.Vector3[], radius: number, color: string, closed = false) {
    part(
      new T.TubeGeometry(new T.CatmullRomCurve3(points, closed), closed ? 48 : 24, radius, 8, closed),
      color,
      0,
      0,
      0,
    );
  }
  if (dog) {
    // Gabled cedar kennel with an arched entrance cut all the way through the front.
    block('#91553b', 0, 0.153, 0, 1.45, 0.143, 1.36, 0.04);
    block(trim, 0, 0.214, 0, 1.49, 0.051, 1.39);
    const gable = new T.Shape();
    gable.moveTo(-0.693, 0.226);
    gable.lineTo(-0.693, 1.105);
    gable.lineTo(0, 1.539);
    gable.lineTo(0.693, 1.105);
    gable.lineTo(0.693, 0.226);
    gable.lineTo(0.483, 0.226);
    gable.lineTo(0.483, 0.584);
    gable.absarc(0, 0.584, 0.483, 0, Math.PI, false);
    gable.lineTo(-0.483, 0.226);
    gable.closePath();
    part(
      new T.ExtrudeGeometry(gable, { depth: 0.07, bevelEnabled: false, curveSegments: 16 }),
      wood,
      0,
      0,
      0.463,
    );
    const edging = [new T.Vector3(-0.498, 0.242, 0.539)];
    for (let i = 0; i <= 20; i++) {
      const a = Math.PI * (1 - i / 20);
      edging.push(new T.Vector3(0.498 * Math.cos(a), 0.584 + 0.498 * Math.sin(a), 0.539));
    }
    edging.push(new T.Vector3(0.498, 0.242, 0.539));
    piping(edging, 0.036, vanilla);
    block('#975838', 0, 0.665, -0.51, 1.35, 0.9, 0.09);
    for (const side of [-1, 1]) {
      for (let j = 0; j < 6; j++)
        block(j % 2 ? wood : '#e3a36b', 0.64 * side, 0.303 + 0.143 * j, -0.022, 0.105, 0.146, 1.003, 0.012);
      block(trim, 0.647 * side, 0.657, 0.534, 0.085, 0.875, 0.05);
      block(vanilla, 0.385 * side, 1.321, 0.564, 0.95, 0.107, 0.132, 0.024).rotation.z = -side * 0.562;
      block('#903c36', 0.393 * side, 1.357, -0.025, 0.982, 0.103, 1.309).rotation.z = -side * 0.562;
      for (let i = 0; i < 4; i++) {
        const u = 0.115 + i * 0.203;
        block(
          i % 2 ? '#ca523a' : '#d96243',
          side * u,
          1.67 - 0.64 * u,
          -0.014,
          0.283,
          0.071,
          1.344,
          0.025,
        ).rotation.z = -side * 0.49;
      }
    }
    block('#fe8e60', 0, 1.663, 0, 0.159, 0.105, 1.39, 0.05);
    pillow('#378785', 0, 0.273, 0.138, 0.531, 0.092, 0.527);
    pillow('#8bd0b7', 0, 0.295, 0.177, 0.494, 0.079, 0.5);
  } else {
    // Lower the front lip of the upholstered basket so Mi-chan's face and paws show.
    pillow('#9d5144', 0, 0.201, 0, 0.732, 0.124, 0.626);
    const rim = (a: number) =>
      new T.Vector3(0.666 * Math.sin(a), 0.388 - 0.117 * Math.cos(a), 0.559 * Math.cos(a));
    const points = Array.from({ length: 40 }, (_, i) => rim((2 * Math.PI * i) / 40));
    piping(points, 0.129, '#de7758', true);
    piping(
      points.map((p) => new T.Vector3(p.x * 1.108, p.y + 0.102, p.z * 1.13)),
      0.015,
      vanilla,
      true,
    );
    pillow('#ffd49b', 0, 0.321, 0, 0.641, 0.103, 0.534);
    pillow('#fff1cf', 0, 0.351, 0.014, 0.575, 0.083, 0.468);
    for (const s of [-1, 1]) {
      const ear = new T.ConeGeometry(0.149, 0.25, 12).scale(1, 1, 0.54);
      part(ear, '#de7758', s * 0.359, 0.654, -0.461).rotation.z = -s * 0.29;
      part(
        new T.ConeGeometry(0.083, 0.137, 10).scale(1, 1, 0.44),
        '#ffa782',
        s * 0.355,
        0.66,
        -0.405,
      ).rotation.z = -s * 0.29;
    }
  }
  // The open middle of the doorstep is the path to the cushion.
  for (const food of [true, false]) {
    const bx = dog ? (food ? 0.65 : 1.11) : food ? -0.79 : 0.47;
    const bz = dog ? 0.865 : food ? 0.64 : 0.87;
    const base = !dog && food ? 0.102 : 0.012,
      r = dog ? 0.197 : 0.19,
      height = dog ? 0.164 : 0.079;
    if (dog) part(new T.CylinderGeometry(0.206, 0.222, 0.036, 20), navy, bx, base + 0.018, bz);
    const profile = [
      [0, 0],
      [r * 0.86, 0],
      [r, height * 0.87],
      [r * 0.94, height],
      [r * 0.82, height],
      [r * 0.66, height * 0.42],
      [0, height * 0.42],
    ];
    part(
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        24,
      ),
      dog ? '#399f97' : vanilla,
      bx,
      base + (dog ? 0.029 : 0),
      bz,
    );
    const top = base + (dog ? 0.029 : 0) + height * 0.78;
    pillow(food ? '#8d4e27' : '#63c7e7', bx, top, bz, r * 0.76, 0.012, r * 0.76);
    if (food) {
      for (let i = 0; i < 13; i++) {
        const a = i * 2.4,
          d = 0.032 * Math.sqrt(i);
        pillow(
          i % 2 ? '#d79550' : '#b77434',
          bx + Math.sin(a) * d,
          top + 0.045 - d * 0.22,
          bz + Math.cos(a) * d,
          0.031,
          0.025,
          0.03,
        );
      }
    } else pillow('#c3f7ff', bx - 0.055, top + 0.013, bz + 0.038, 0.042, 0.004, 0.014);
  }
  // A small enamel nameplate with a paw emblem. Only its lettering needs a texture.
  const h = dog ? 0.212 : 0.181,
    w = dog ? 0.58 : 0.745;
  const y = dog ? 1.226 : 0.265,
    front = dog ? 0.627 : 0.681;
  block(vanilla, 0, y, front, w + 0.031, h + 0.033, 0.054, 0.024);
  const label = document.createElement('canvas');
  label.height = 128;
  label.width = Math.round((128 * w) / h);
  const c = label.getContext('2d')!;
  c.fillStyle = dog ? navy : '#914331';
  c.beginPath();
  c.roundRect(0, 0, label.width, 128, 22);
  c.fill();
  c.fillStyle = '#ffd37a';
  for (const [u, v, r] of [
    [67, 78, 21],
    [34, 63, 9],
    [50, 41, 10],
    [78, 38, 10],
    [99, 55, 9],
  ]) {
    c.beginPath();
    c.arc(u, v, r, 0, Math.PI * 2);
    c.fill();
  }
  c.font = 'bold 90px Arial, sans-serif';
  c.fillStyle = '#fffaf0';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(name, (label.width + 91) / 2, 69, label.width - 138);
  const map = new T.CanvasTexture(label);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const sign = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, alphaTest: 0.47 }));
  sign.position.set(0, y, front + 0.029);
  root.add(sign);
  batchSolids(root);
  // A little warm fill retains the colour of the bedding in the shade.
  for (const child of root.children)
    if (child instanceof T.Mesh && child.material instanceof T.MeshLambertMaterial) {
      child.material.emissive.set('#311909');
    }
  return root;
}
