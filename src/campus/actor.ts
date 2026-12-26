import * as T from 'three';
import { palettes, type FaceStyle, type Outfit } from './visitor';
export type { Outfit } from './visitor';
import { expressions, type Mood } from './expressions';
import { riderFit } from './rider';
import { lapPose } from './reach';
import { buildCoffeeCup } from '../components/exhibit/jack-props';
import { batchModel } from '../components/exhibit/models';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type Ring = [number, number, number, number?];
const V = T.Vector3;
function surface(rows: Ring[], segments = 24, shape?: (v: T.Vector3, a: number, t: number) => void) {
  const xyz: number[] = [],
    uv: number[] = [],
    idx: number[] = [];
  rows.forEach(([y, w, d, z = 0], i) => {
    for (let j = 0; j <= segments; j++) {
      const u = j / segments,
        a = (u - 0.5) * 2 * Math.PI,
        t = i / (rows.length - 1);
      const v = new V(w * Math.sin(a), y, z + d * Math.cos(a));
      shape?.(v, a, t);
      xyz.push(...v.toArray());
      uv.push(u, t);
      const k = i * (segments + 1) + j;
      if (i && j) idx.push(k - segments - 2, k - segments - 1, k, k - segments - 2, k, k - 1);
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function fabric(denim: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d')!;
  c.fillStyle = denim ? '#30343b' : '#294671';
  c.fillRect(0, 0, 256, 256);
  for (let i = -256; i < 512; i += 3) {
    c.fillStyle = '#ffffff0a';
    c.fillRect(0, i, 256, 1);
    c.strokeStyle = '#060d1950';
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i + 256, 256);
    c.stroke();
    if (!denim && i % 48 === 0) {
      c.fillStyle = '#7693b62b';
      c.fillRect(i, 0, 4, 256);
      c.fillRect(0, i, 256, 4);
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.name = denim ? 'pants' : 'coat';
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshStandardMaterial({ map, roughness: 0.94 });
}
export function sculpt(visitor: boolean, female = false, mother = false, style?: FaceStyle) {
  const group = new T.Group();
  group.userData.female = female;
  group.name = visitor ? 'Visitor' : 'Jack';
  const cloth = visitor ? new T.MeshStandardMaterial({ color: '#f9f3dc', roughness: 0.91 }) : fabric(false),
    pants = visitor ? new T.MeshStandardMaterial({ color: '#35516b', roughness: 0.91 }) : fabric(true);
  const mat = (color: string, roughness = 0.7) => new T.MeshStandardMaterial({ color, roughness });
  const skin = mat('#f1ae80'),
    frame = mat('#171b20', 0.34),
    white = mat('#f2eee4'),
    shoes = visitor ? white.clone() : white,
    sole = mat('#bab8b4');
  skin.emissive.set('#391c13');
  function mesh(parent: T.Object3D, g: T.BufferGeometry, m: T.Material) {
    const obj = new T.Mesh(g, m);
    obj.castShadow = true;
    parent.add(obj);
    return obj;
  }
  function oval(
    parent: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const o = mesh(parent, new T.SphereGeometry(1, 16, 12), m);
    o.scale.set(w, h, d);
    o.position.set(x, y, z);
    return o;
  }
  function line(parent: T.Object3D, m: T.Material, points: number[][], r: number, closed = false) {
    const curve = new T.CatmullRomCurve3(
      points.map((p) => new V(...p)),
      closed,
    );
    return mesh(parent, new T.TubeGeometry(curve, closed ? 40 : 12, r, 6, closed), m);
  }
  function bone(parent: T.Object3D, name: string, x: number, y: number) {
    const b = new T.Bone();
    b.name = name;
    b.position.set(x, y, 0);
    parent.add(b);
    return b;
  }
  const body = new T.Group();
  body.name = 'Jack-jacket';
  group.add(body);
  mesh(
    body,
    surface(
      [
        [0.72, 0.01, 0.01],
        [0.731, 0.237, 0.162],
        [0.82, 0.227, 0.155],
        [0.87, 0.216, 0.14],
        [0.94, 0.207, 0.13],
        [1.08, 0.219, 0.146],
        [1.19, 0.241, 0.152],
        [1.27, 0.263, 0.128],
        [1.315, 0.238, 0.109],
        [1.356, 0.103, 0.091],
        [1.36, 0.01, 0.01],
      ],
      40,
      (v, a) => {
        v.z += 0.002 * Math.sin(a * 13 + v.y * 25);
      },
    ),
    cloth,
  );
  mesh(
    body,
    surface([
      [1.28, 0.105, 0.085],
      [1.37, 0.084, 0.078],
      [1.46, 0.085, 0.084],
    ]),
    skin,
  );
  const tee = mat('#ede9df');
  if (!female) {
    mesh(
      body,
      surface([
        [0.738, 0.059, 0.017, 0.16],
        [0.94, 0.062, 0.016, 0.14],
        [1.19, 0.067, 0.016, 0.157],
        [1.28, 0.072, 0.022, 0.137],
        [1.319, 0.079, 0.016, 0.116],
        [1.34, 0.072, 0.012, 0.091],
      ]),
      tee,
    );
    for (const s of [-1, 1]) {
      line(
        body,
        cloth,
        [
          [s * 0.087, 1.36, 0.044],
          [s * 0.117, 1.315, 0.094],
          [s * 0.081, 1.23, 0.15],
        ],
        0.023,
      );
      line(
        body,
        cloth,
        [
          [s * 0.062, 0.74, 0.163],
          [s * 0.061, 0.95, 0.146],
          [s * 0.067, 1.19, 0.157],
          [s * 0.076, 1.28, 0.148],
          [s * 0.093, 1.31, 0.11],
        ],
        0.009,
      );
      line(
        body,
        mat('#526581'),
        [
          [s * 0.089, 1.173, 0.15],
          [s * 0.145, 1.17, 0.128],
          [s * 0.19, 1.17, 0.097],
        ],
        0.004,
      );
    }
  }
  mesh(
    body,
    surface([
      [0.658, 0.083, 0.084],
      [0.701, 0.176, 0.116],
      [0.763, 0.216, 0.133],
      [0.81, 0.203, 0.122],
    ]),
    pants,
  );
  function inset(
    parent: T.Group,
    m: T.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.008,
  ) {
    const item = mesh(parent, new RoundedBoxGeometry(w, h, d, 2, r), m);
    item.position.set(x, y, z);
    return item;
  }
  if (!female)
    line(
      body,
      tee,
      [
        [-0.067, 1.323, 0.115],
        [0, 1.302, 0.145],
        [0.067, 1.323, 0.115],
      ],
      0.009,
    );
  const brass = mat('#d9a75a', 0.32),
    trim = mat(female ? '#2b4760' : visitor ? '#af8952' : '#41608b');
  brass.metalness = 0.38;
  if (mother) {
    cloth.color.set('#22212a');
    trim.color.set('#37303b');
    pants.color.set('#3a2c34');
    // Soft waist band and a finely pleated rose skirt.
    const skirt = mat('#c88784');
    mesh(
      body,
      surface(
        [
          [0.446, 0.319, 0.275],
          [0.46, 0.32, 0.277],
          [0.72, 0.259, 0.192],
          [0.879, 0.227, 0.16],
        ],
        96,
        (v, a, t) =>
          v.multiply(
            new V(1 + 0.028 * Math.cos(24 * a) * (1 - t), 1, 1 + 0.048 * Math.cos(24 * a) * (1 - t)),
          ),
      ),
      skirt,
    );
    mesh(
      body,
      surface([
        [0.858, 0.234, 0.168],
        [0.904, 0.225, 0.158],
      ]),
      mat('#b47073'),
    );
  } else if (female) {
    // A zip-up hooded jacket with a ribbed hem, contrast piping and a knotted scarf.
    const scarf = mat('#c25343');
    scarf.name = 'visitor-scarf';
    mesh(
      body,
      surface(
        [
          [0.715, 0.19, 0.13],
          [0.725, 0.242, 0.169],
          [0.782, 0.239, 0.164],
          [0.793, 0.226, 0.157],
        ],
        36,
      ),
      trim,
    );
    oval(body, cloth, 0, 1.304, -0.076, 0.241, 0.101, 0.148);
    line(
      body,
      trim,
      [
        [0, 0.771, 0.161],
        [0, 0.941, 0.136],
        [0, 1.17, 0.16],
        [0, 1.31, 0.128],
      ],
      0.008,
    );
    for (const s of [-1, 1]) {
      line(
        body,
        trim,
        [
          [s * 0.084, 0.82, 0.15],
          [s * 0.124, 0.895, 0.121],
          [s * 0.159, 0.963, 0.092],
        ],
        0.011,
      );
      line(
        body,
        tee,
        [
          [s * 0.201, 1.28, 0.083],
          [s * 0.109, 1.224, 0.151],
          [0, 1.18, 0.16],
        ],
        0.013,
      );
      line(
        body,
        scarf,
        [
          [s * 0.074, 1.356, -0.068],
          [s * 0.122, 1.34, 0.055],
          [s * 0.078, 1.307, 0.117],
          [0, 1.265, 0.162],
        ],
        0.039,
      );
    }
    oval(body, scarf, 0.049, 1.275, 0.166, 0.036, 0.032, 0.029);
    oval(body, scarf, 0.078, 1.218, 0.17, 0.025, 0.079, 0.016).rotation.z = 0.52;
    oval(body, brass, 0.049, 1.273, 0.192, 0.013, 0.013, 0.009);
  } else {
    for (const s of [-1, 1]) {
      inset(body, cloth, 0.11, 0.115, 0.017, s * 0.13, 1.108, 0.126).rotation.y = s * 0.39;
      inset(body, trim, 0.116, 0.04, 0.026, s * 0.13, 1.154, 0.133).rotation.y = s * 0.39;
      oval(body, brass, s * 0.13, 1.151, 0.146, 0.007, 0.007, 0.004);
      const collar = inset(body, trim, 0.067, 0.115, 0.042, s * 0.112, 1.302, 0.094);
      collar.rotation.set(-0.58, 0.35 * s, 0.51 * s);
    }
    for (let i = 0; i < 5; i++)
      oval(body, brass, -0.068, 0.805 + 0.1 * i, 0.15 + 0.008 * Math.cos(i * 1.45), 0.009, 0.009, 0.009);
  }
  if (visitor && !mother) {
    for (const [slot, material] of Object.entries({ coat: cloth, tee, pants, trim, shoes, sole })) {
      material.name = 'visitor-' + slot;
    }
    const leather = mat('#703b24');
    if (female) {
      // One continuous shoulder strap, crossing the jacket in front and behind.
      const bag = new T.Group();
      bag.position.set(-0.175, 0.77, 0.169);
      bag.rotation.y = -0.62;
      bag.rotation.z = -0.09;
      body.add(bag);
      const tan = mat('#b15a29', 0.5),
        flap = mat('#da873d', 0.54);
      inset(bag, leather, 0.29, 0.218, 0.112, 0, 0, 0, 0.046);
      inset(bag, tan, 0.279, 0.204, 0.094, 0, -0.008, 0.024, 0.043);
      inset(bag, flap, 0.292, 0.14, 0.082, 0, 0.041, 0.04, 0.036);
      inset(bag, leather, 0.049, 0.088, 0.018, 0, -0.021, 0.082, 0.009);
      inset(bag, brass, 0.056, 0.034, 0.015, 0, -0.019, 0.094, 0.007);
      for (const side of [-1, 1]) {
        oval(bag, brass, 0.121 * side, 0.074, 0.066, 0.009, 0.009, 0.008);
      }
      const path = new T.CatmullRomCurve3([
        new V(-0.091, 0.845, 0.19),
        new V(-0.066, 0.947, 0.159),
        new V(0.015, 1.086, 0.163),
        new V(0.104, 1.218, 0.195),
        new V(0.164, 1.312, 0.11),
        new V(0.173, 1.362, 0.011),
        new V(0.163, 1.358, -0.127),
        new V(0.109, 1.273, -0.222),
        new V(0.02, 1.137, -0.177),
        new V(-0.116, 1, -0.14),
        new V(-0.222, 0.915, -0.081),
        new V(-0.258, 0.868, 0.002),
        new V(-0.259, 0.853, 0.077),
      ]);
      // Flatten the strap along the jacket, with a rounded edge on each side.
      const strap = new T.TubeGeometry(path, 48, 1, 8, false);
      const positions = strap.getAttribute('position');
      const widthAxis = new V(),
        depthAxis = new V();
      for (let i = 0; i <= 48; i++) {
        const t = i / 48,
          center = path.getPointAt(t),
          tangent = path.getTangentAt(t);
        // Turn the webbing smoothly as it passes the hip and joins the bag.
        const turn = T.MathUtils.smoothstep(t, 0.75, 0.95);
        depthAxis.set(1 - turn, -0.57 - 0.43 * turn, 0);
        widthAxis.crossVectors(tangent, depthAxis).cross(tangent).normalize();
        depthAxis.crossVectors(tangent, widthAxis);
        for (let j = 0; j <= 8; j++) {
          const a = (j * Math.PI) / 4;
          const vertex = center
            .clone()
            .addScaledVector(widthAxis, Math.cos(a) * 0.019)
            .addScaledVector(depthAxis, Math.sin(a) * 0.007);
          positions.setXYZ(i * 9 + j, vertex.x, vertex.y, vertex.z);
        }
      }
      strap.computeVertexNormals();
      leather.side = T.DoubleSide;
      mesh(body, strap, leather);
      inset(body, brass, 0.045, 0.027, 0.014, 0.013, 1.085, 0.173, 0.005).rotation.z = -0.56;
    } else {
      const yellow = mat('#ffb511'),
        amber = mat('#cd6722');
      for (const s of [-1, 1])
        line(
          body,
          leather,
          [
            [s * 0.16, 0.9, -0.2],
            [s * 0.194, 0.89, 0.036],
            [s * 0.164, 1.24, 0.127],
            [s * 0.15, 1.345, 0.02],
            [s * 0.15, 1.25, -0.18],
          ],
          0.031,
        );
      line(
        body,
        leather,
        [
          [-0.058, 1.2, -0.21],
          [0, 1.32, -0.21],
          [0.058, 1.2, -0.21],
        ],
        0.014,
      );
      inset(body, amber, 0.41, 0.47, 0.21, 0, 1.015, -0.186, 0.092);
      inset(body, yellow, 0.405, 0.469, 0.18, 0, 1.018, -0.222, 0.084);
      inset(body, amber, 0.334, 0.19, 0.092, 0, 0.924, -0.295, 0.044);
      inset(body, yellow, 0.334, 0.158, 0.088, 0, 0.908, -0.311, 0.04);
      inset(body, leather, 0.086, 0.055, 0.018, 0, 1.135, -0.31);
      inset(body, white, 0.053, 0.012, 0.018, 0, 1.135, -0.316);
    }
  }
  batchModel(body);
  const head = bone(group, 'neck', 0, 1.385);
  const skull = new T.Group();
  head.add(skull);
  // Keep all facial features in the same local space as the animated head.
  if (female) head.scale.set(1.61, 1.45, 1.56);
  else head.scale.set(1.66, 1.54, 1.58);
  const shape = style?.shape;
  if (shape === 'round') head.scale.x *= 1.08;
  if (shape === 'long') head.scale.x *= 0.94;
  const face = surface(
    [
      [0, 0.008, 0.009, 0.077],
      [0.005, 0.043, 0.045, 0.063],
      [0.014, 0.066, 0.069, 0.05],
      [0.027, 0.087, 0.092, 0.036],
      [0.047, 0.107, 0.112, 0.021],
      [0.075, 0.124, 0.126, 0.011],
      [0.115, 0.137, 0.134, 0.002],
      [0.151, 0.145, 0.137],
      [0.19, 0.145, 0.138],
      [0.23, 0.141, 0.133],
      [0.273, 0.13, 0.122],
      [0.315, 0.096, 0.093],
      [0.34, 0.001, 0.001],
    ],
    64,
    (v, a) => {
      if (shape === 'round' || shape === 'long')
        v.x *= 1 + (shape === 'round' ? 0.09 : -0.08) * (1 - T.MathUtils.smoothstep(v.y, 0.012, 0.115));
      if (female) {
        const jaw = 1 - T.MathUtils.smoothstep(v.y, 0.014, 0.114);
        v.x *= 1 - 0.14 * jaw + 0.038 * Math.exp(-((v.y - 0.118) ** 2 / 0.001));
        v.y += 0.005 * jaw;
      }
      if (Math.cos(a) > 0) {
        v.z += 0.015 * Math.sin(2 * a) ** 2;
        v.z += 0.009 * Math.exp(-((v.y - 0.14) ** 2 / 0.001 + (Math.abs(v.x) - 0.073) ** 2 / 0.0007));
      }
    },
  );
  const colors: number[] = [];
  const pos = face.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i),
      x = Math.abs(pos.getX(i));
    const blush = Math.exp(-((y - 0.12) ** 2 / 0.001 + (x - 0.081) ** 2 / 0.001));
    const shade = 0.8 + 0.2 * T.MathUtils.smoothstep(y, 0.025, 0.13);
    colors.push(
      shade,
      shade * (1 - (female ? 0.4 : 0.25) * blush),
      shade * (1 - (female ? 0.26 : 0.19) * blush),
    );
  }
  face.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  const complexion = skin.clone();
  complexion.name = 'cheeks';
  complexion.vertexColors = true;
  mesh(skull, face, complexion);

  oval(skull, skin, 0, 0.136, 0.132, female ? 0.009 : 0.013, female ? 0.019 : 0.03, 0.014);
  oval(skull, skin, 0, 0.119, 0.143, female ? 0.012 : 0.015, female ? 0.009 : 0.012, female ? 0.009 : 0.013);
  const iris = mat('#522f20', 0.35),
    ear = mat('#cc7658'),
    hair = mat(female ? '#36232c' : visitor ? '#572e27' : '#191b24', 0.53);
  const eyes = new T.Group();
  eyes.name = 'eyes';
  head.add(eyes);
  const shine = new T.MeshBasicMaterial({ color: 0xfffdf2 });
  for (const s of [-1, 1]) {
    oval(skull, skin, s * 0.14, 0.132, 0, 0.025, 0.039, 0.024);
    oval(skull, ear, s * 0.149, 0.134, 0.013, 0.011, 0.022, 0.011);
    const spacing = style?.eyes === 'wide' ? 0.006 : style?.eyes === 'narrow' ? -0.006 : 0;
    const x = s * ((female ? 0.064 : 0.061) + spacing);
    oval(eyes, white, x, 0, 0.132, 0.026, 0.019, 0.008);
    oval(eyes, iris, x - s * 0.001, 0, 0.138, 0.017, 0.018, 0.007);
    oval(eyes, frame, x - s * 0.001, 0.002, 0.142, 0.012, 0.015, 0.005);
    oval(eyes, shine, x - 0.006, 0.009, 0.146, 0.005, 0.005, 0.002);
    oval(eyes, shine, x + 0.007, -0.006, 0.146, 0.0019, 0.0019, 0.001);
    line(
      eyes,
      hair,
      [
        [x - 0.025 * s, 0, 0.135],
        [x - 0.014 * s, 0.016, 0.14],
        [x, 0.019, 0.138],
        [x + 0.016 * s, 0.015, 0.134],
        [x + 0.027 * s, 0.002, 0.128],
      ],
      0.0022,
    );
    if (female) {
      line(
        eyes,
        hair,
        [
          [x + 0.012 * s, 0.019, 0.135],
          [x + 0.024 * s, 0.013, 0.132],
          [x + 0.033 * s, 0.016, 0.126],
        ],
        0.0027,
      );
      line(
        skull,
        hair,
        [
          [s * 0.032, 0.212, 0.136],
          [s * 0.06, 0.222, 0.134],
          [s * 0.079, 0.223, 0.125],
          [s * 0.096, 0.214, 0.111],
        ],
        0.0037,
      );
    } else
      line(
        skull,
        hair,
        [
          [s * 0.026, 0.213, 0.136],
          [s * 0.059, 0.219, 0.133],
          [s * 0.082, 0.219, 0.123],
          [s * 0.096, 0.213, 0.111],
        ],
        0.0058,
      );
    if (visitor && !style?.glasses) continue;
    const rim = Array.from({ length: 40 }, (_, i) => {
      const a = (i * Math.PI) / 20,
        round = (n: number) => Math.sign(n) * Math.abs(n) ** 0.56;
      const dx = (0.055 + 0.003 * Math.cos(a)) * round(Math.sin(a));
      return [s * 0.061 + dx, 0.165 + 0.035 * round(Math.cos(a)), 0.157 - s * dx * 0.17];
    });
    line(skull, frame, rim, 0.0049, true);
    line(
      skull,
      frame,
      [
        [s * 0.115, 0.183, 0.148],
        [s * 0.145, 0.181, 0.08],
        [s * 0.15, 0.164, -0.009],
      ],
      0.0054,
    );
    oval(skull, brass, s * 0.116, 0.183, 0.153, 0.003, 0.002, 0.001);
  }
  eyes.position.y = female ? 0.16 : 0.165;
  if (female) eyes.scale.x = 1.05;
  batchModel(eyes);
  if (!visitor || style?.glasses)
    line(
      skull,
      frame,
      [
        [-0.008, 0.178, 0.158],
        [0, 0.181, 0.163],
        [0.008, 0.178, 0.158],
      ],
      0.005,
    );
  const lip = mat(female ? '#ad4d49' : '#8d4135');
  lip.name = '8d4135';
  if (female) oval(skull, lip, 0, 0.073, 0.137, 0.023, 0.0058, 0.0029);
  line(
    skull,
    lip,
    [
      [-0.041, 0.082, 0.133],
      [-0.024, 0.074, 0.137],
      [0, 0.071, 0.138],
      [0.025, 0.075, 0.137],
      [0.041, 0.084, 0.133],
    ],
    0.003,
  );
  // Layer a swept forelock over a continuous hair shell with a low hairline at the nape.
  const cap = surface(
    Array.from({ length: 22 }, () => [0, 0, 0] as Ring),
    64,
    (v, a, t) => {
      const front = Math.cos(a),
        f = T.MathUtils.smoothstep(front, 0.35, 0.83);
      const base = 0.031 + 0.112 * T.MathUtils.smoothstep(front, -0.88, 0.26) + 0.122 * f;
      const angle = (1 - t) * Math.acos((base - 0.213) / 0.19);
      const r = Math.pow(Math.sin(angle), 0.81);
      v.set(0.156 * Math.sin(a) * r - 0.009 * t, 0.213 + 0.178 * Math.cos(angle), 0.163 * front * r - 0.009);
    },
  );
  hair.side = T.DoubleSide;
  hair.name = 'hair';
  mesh(skull, cap, hair);
  // Cross sections along Bezier-like splines, flattened along the scalp normal.
  function lock(points: number[][], width: number, depth: number, slope: number, index: number) {
    const path = new T.CatmullRomCurve3(points.map((p) => new V(...p)));
    const shape = surface(
      Array.from({ length: 19 }, () => [0, 0, 0] as Ring),
      16,
      (v, a, t) => {
        const tangent = path.getTangent(t);
        const across = new V(0, slope, 1).cross(tangent).normalize();
        const normal = tangent.clone().cross(across);
        const r = Math.pow(Math.sin(Math.PI * t), 0.59);
        v.copy(path.getPoint(t))
          .addScaledVector(across, -r * width * Math.sin(a))
          .addScaledVector(normal, r * depth * Math.cos(a));
      },
    );
    const m = hair.clone();
    m.color.multiplyScalar(1 + index * 0.145);
    mesh(skull, shape, m);
  }
  if (mother) {
    // Centre part, long loose hair and fine round tortoiseshell frames.
    hair.color.set('#291e21');
    mesh(
      skull,
      surface(
        [
          [-0.188, 0.11, 0.05, -0.135],
          [-0.13, 0.169, 0.071, -0.122],
          [0.084, 0.184, 0.1, -0.091],
          [0.236, 0.159, 0.113, -0.046],
          [0.306, 0.123, 0.101, -0.028],
        ],
        40,
        (v, a, t) => {
          v.z += Math.cos(17 * a) * 0.004;
          v.x += 0.015 * (1 - t);
        },
      ),
      hair,
    );
    frame.color.set('#402c25');
    for (const s of [-1, 1]) {
      lock(
        [
          [0, 0.306, 0.097],
          [s * 0.094, 0.304, 0.096],
          [s * 0.152, 0.212, 0.024],
          [s * 0.16, 0.056, 0.046],
          [s * 0.112, -0.18, 0.124],
        ],
        0.046,
        0.045,
        0.23,
        1,
      );
      lock(
        [
          [0, 0.307, 0.084],
          [s * 0.15, 0.26, 0.029],
          [s * 0.169, 0.108, -0.032],
          [s * 0.141, -0.232, -0.06],
        ],
        0.04,
        0.044,
        0.24,
        2,
      );
      const lens = mesh(skull, new T.TorusGeometry(0.058, 0.004, 6, 32), frame);
      lens.scale.y = 0.916;
      lens.position.set(s * 0.066, 0.16, 0.158);
      line(
        skull,
        frame,
        [
          [s * 0.122, 0.176, 0.158],
          [s * 0.147, 0.18, 0.089],
          [s * 0.151, 0.164, 0.006],
        ],
        0.0038,
      );
      oval(skull, brass, s * 0.12, 0.178, 0.158, 0.004, 0.003, 0.003);
    }
    line(
      skull,
      frame,
      [
        [-0.011, 0.173, 0.157],
        [0, 0.176, 0.162],
        [0.011, 0.173, 0.157],
      ],
      0.0036,
    );
    oval(skull, mat('#973647'), -0.144, 0.238, 0.08, 0.009, 0.03, 0.009).rotation.z = -0.55;
  } else {
    lock(
      [
        [0.085, 0.29, 0.089],
        [0.032, 0.361, 0.071],
        [-0.067, 0.35, 0.055],
        [-0.132, 0.301, 0.049],
      ],
      0.075,
      0.05,
      1,
      1,
    );
    lock(
      [
        [0.081, 0.282, 0.109],
        [0.006, 0.334, 0.125],
        [-0.083, 0.318, 0.106],
        [-0.143, 0.264, 0.048],
      ],
      0.048,
      0.039,
      0.72,
      2,
    );
    lock(
      [
        [0.07, 0.28, 0.106],
        [0.011, 0.303, 0.14],
        [-0.08, visitor ? 0.249 : 0.285, 0.132],
        [-0.142, 0.212, 0.06],
      ],
      0.031,
      0.024,
      0.32,
      3,
    );
    lock(
      [
        [0.059, 0.284, 0.107],
        [0.109, 0.299, 0.078],
        [0.134, 0.26, 0.048],
        [0.145, 0.207, -0.005],
      ],
      0.034,
      0.021,
      0.6,
      1,
    );
    for (const s of [-1, 1]) {
      oval(skull, hair, s * 0.131, 0.214, 0.057, 0.017, 0.058, 0.03);
      lock(
        [
          [s * 0.084, 0.29, 0.093],
          [s * 0.128, 0.273, 0.067],
          [s * 0.135, 0.246, -0.06],
          [s * 0.088, 0.147, -0.12],
        ],
        0.013,
        0.026,
        3,
        1,
      );
    }
  }
  batchModel(skull);
  if (female && !mother) {
    const pony = new T.Group();
    pony.name = 'visitor-ponytail';
    skull.add(pony);
    oval(pony, hair, 0, 0.253, -0.124, 0.092, 0.093, 0.088);
    oval(pony, brass, 0, 0.224, -0.177, 0.065, 0.05, 0.056);
    oval(pony, hair, 0, 0.136, -0.203, 0.079, 0.129, 0.074).rotation.x = 0.27;
    for (const s of [-1, 1]) {
      oval(pony, hair, s * 0.131, 0.146, -0.01, 0.017, 0.112, 0.037).rotation.x = -0.14;
      oval(pony, brass, s * 0.15, 0.108, 0.019, 0.008, 0.008, 0.007);
      line(
        pony,
        brass,
        [
          [s * 0.15, 0.108, 0.019],
          [s * 0.151, 0.096, 0.025],
          [s * 0.151, 0.089, 0.027],
        ],
        0.003,
      );
      oval(pony, brass, s * 0.151, 0.087, 0.027, 0.01, 0.013, 0.01);
    }
    batchModel(pony);
    for (const s of [-1, 1]) {
      lock(
        [
          [s * 0.097, 0.3, 0.097],
          [s * 0.13, 0.226, 0.078],
          [s * 0.124, 0.152, 0.076],
          [s * 0.133, 0.099, 0.055],
        ],
        0.016,
        0.014,
        1,
        1,
      );
    }
  }

  // A continuous cloth skin blends both sides of each elbow and knee.
  function limb(s: number, arm: boolean) {
    const name = s < 0 ? 'left' : 'right';
    const upper = bone(
      group,
      name + (arm ? ' shoulder' : ' hip'),
      s * (arm ? 0.222 : 0.105),
      arm ? 1.285 : 0.78,
    );
    const pivot = arm ? 0.28 : 0.32;
    const lower = bone(upper, name + (arm ? ' elbow' : ' knee'), 0, -pivot);
    const rows: Ring[] = arm
      ? [
          [-0.544, 0.056, 0.057],
          [-0.537, 0.066, 0.067],
          [-0.494, 0.064, 0.066],
          [-0.48, 0.071, 0.073],
          [-0.39, 0.076, 0.08],
          [-0.33, 0.073, 0.072],
          [-0.302, 0.077, 0.08],
          [-0.28, 0.073, 0.075],
          [-0.25, 0.081, 0.082],
          [-0.21, 0.084, 0.082],
          [-0.1, 0.09, 0.095],
          [-0.03, 0.1, 0.113],
          [0.025, 0.091, 0.098],
          [0.047, 0.062, 0.068],
          [0.056, 0.001, 0.001],
        ]
      : [
          [-0.673, 0.075, 0.08],
          [-0.658, 0.068, 0.074],
          [-0.625, 0.07, 0.076],
          [-0.599, 0.082, 0.08],
          [-0.48, 0.09, 0.101, -0.008],
          [-0.38, 0.086, 0.091],
          [-0.35, 0.09, 0.099],
          [-0.32, 0.092, 0.104],
          [-0.29, 0.096, 0.101],
          [-0.24, 0.098, 0.11],
          [-0.12, 0.109, 0.127],
          [0, 0.097, 0.116],
          [0.02, 0.084, 0.09],
          [0.03, 0.01, 0.01],
        ];
    const geo = surface(rows, 24, (v, a) => {
      if (arm) {
        v.x *= female ? 0.86 : 0.91;
        v.z *= female ? 0.89 : 0.94;
      } else if (female) {
        v.x *= 0.93;
        v.z *= 0.94;
      }
      const fold =
        0.0035 * Math.sin(v.y * 115 + Math.sin(a * 3) * 1.7) * Math.exp(-(((v.y + pivot) / 0.125) ** 2));
      v.x += fold * Math.sin(a);
      v.z += fold * Math.cos(a);
    });
    const ids: number[] = [],
      weights: number[] = [];
    for (let i = 0; i < geo.attributes.position.count; i++) {
      const w = T.MathUtils.smoothstep(geo.attributes.position.getY(i), -pivot - 0.085, -pivot + 0.085);
      ids.push(0, 1, 0, 0);
      weights.push(w, 1 - w, 0, 0);
    }
    geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(ids, 4));
    geo.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4));
    const sleeve = new T.SkinnedMesh(geo, arm ? cloth : pants);
    upper.add(sleeve);
    group.updateMatrixWorld(true);
    sleeve.bind(new T.Skeleton([upper, lower]));
    sleeve.castShadow = true;
    sleeve.frustumCulled = false;
    const joint = bone(lower, name + (arm ? ' wrist' : ' ankle'), 0, arm ? -0.26 : -0.33);
    const end = new T.Group();
    joint.add(end);
    end.position.y = -joint.position.y;
    if (arm) {
      oval(lower, trim, 0, -0.237, 0, 0.074, 0.048, 0.074);
      oval(end, skin, 0, -0.303, 0.011, 0.052, 0.082, 0.035);
      for (let i = 0; i < 4; i++)
        oval(
          end,
          skin,
          (i - 1.5) * 0.023,
          -0.373 + 0.007 * Math.abs(i - 1),
          0.02,
          0.012,
          0.052 - 0.004 * Math.abs(i - 1),
          0.014,
        );
      oval(end, skin, -s * 0.048, -0.313, 0.033, 0.017, 0.047, 0.019).rotation.z = -s * 0.45;
    } else {
      mesh(
        end,
        surface([
          [-0.459, 0.001, 0.001, 0.055],
          [-0.457, 0.088, 0.166, 0.055],
          [-0.429, 0.092, 0.168, 0.055],
        ]),
        sole,
      );
      mesh(
        end,
        surface([
          [-0.429, 0.092, 0.168, 0.055],
          [-0.405, 0.09, 0.163, 0.055],
          [-0.383, 0.082, 0.147, 0.045],
          [-0.348, 0.079, 0.096, 0.005],
          [-0.31, 0.078, 0.088],
          [-0.3, 0.01, 0.01],
        ]),
        shoes,
      );
      for (let i = 0; i < 4; i++)
        line(
          end,
          sole,
          [
            [-0.047, -0.338 - i * 0.012, 0.068 + i * 0.021],
            [0, -0.328 - i * 0.012, 0.085 + i * 0.021],
            [0.047, -0.338 - i * 0.012, 0.068 + i * 0.021],
          ],
          0.005,
        );
    }
    batchModel(end);
    if (visitor && arm) {
      end.name = 'visitor-palm';
      const grip = new T.Group();
      grip.name = 'visitor-grip';
      grip.visible = false;
      joint.add(grip);
      // The bar runs across the palm on X. Wrap the fingers over it and the thumb underneath.
      grip.position.set(0, -0.052, 0.074);
      oval(grip, skin, 0, 0.034, -0.032, 0.052, 0.031, 0.063).rotation.x = 0.42;
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.022;
        line(
          grip,
          skin,
          [
            [x, 0.032, -0.014],
            [x, 0.031, 0.011],
            [x, 0.016, 0.03],
            [x, -0.01, 0.031],
            [x, -0.026, 0.013],
          ],
          0.012,
        );
      }
      oval(grip, skin, -s * 0.038, -0.007, -0.024, 0.017, 0.018, 0.04).rotation.x = 0.6;
      batchModel(grip);
    }
    if (visitor && arm && s === -1) {
      // Camera-facing hand, modelled in the phone's coordinates. The wrist
      // enters from the lower corner and the fingertips wrap around the case.
      const hold = new T.Group();
      hold.name = 'visitor-phone-hand';
      hold.visible = false;
      hold.position.set(0.125, 0.145, 0.003);
      joint.add(hold);
      const centres = [-0.132, -0.116, -0.081, -0.064, -0.052, -0.055, -0.061];
      const palm: Ring[] = [
        [-0.173, 0.012, 0.016, -0.006],
        [-0.145, 0.037, 0.034, 0.003],
        [-0.119, 0.058, 0.031, 0.044],
        [-0.094, 0.068, 0.032, 0.046],
        [-0.069, 0.059, 0.028, 0.042],
        [-0.046, 0.042, 0.019, 0.036],
        [-0.036, 0.006, 0.006, 0.033],
      ];
      mesh(
        hold,
        surface(palm, 18, (v, _, t) => {
          v.x += centres[Math.round(t * (centres.length - 1))];
        }),
        skin,
      );
      const finger = (points: number[][], r: number) => {
        line(hold, skin, points, r);
        const [x, y, z] = points.at(-1)!;
        oval(hold, skin, x, y, z, r, r, r);
      };
      // The camera island stays clear. Stagger knuckles, curls and fingertips.
      for (const [i, radius] of [0.014, 0.014, 0.013, 0.011].entries()) {
        const y = 0.018 - i * 0.033;
        const tip = [0.082, 0.084, 0.079, 0.061][i];
        finger(
          [
            [-0.059, -0.052 - 0.017 * i, 0.043],
            [-0.005, y - 0.042 + i * 0.006, 0.033],
            [tip - 0.026, y - 0.008, 0.016 + radius],
            [tip - 0.004, y, 0.014 + radius],
            [tip, y, i === 3 ? 0.025 : 0.016],
          ],
          radius,
        );
      }
      finger(
        [
          [-0.11, -0.116, 0.035],
          [-0.098, -0.074, 0.015],
          [-0.094, -0.042, -0.008],
          [-0.078, -0.013, -0.032],
          [-0.056, 0.005, -0.031],
        ],
        0.016,
      );
      batchModel(hold);
    }
    if (visitor && arm && s === 1) {
      // Keep the open hand and the curled fingers on the same wrist pivot.
      const peace = new T.Group();
      peace.name = 'visitor-peace';
      peace.visible = false;
      joint.add(peace);
      oval(peace, skin, 0, -0.054, 0.009, 0.066, 0.078, 0.039);
      function digit(x: number, y: number, z: number, length: number, angle: number, radius: number) {
        const part = mesh(peace, new T.CapsuleGeometry(radius, length, 4, 12), skin);
        part.position.set(x, y, z);
        part.rotation.z = angle;
      }
      digit(-0.055, -0.161, 0.012, 0.139, -0.42, 0.0185);
      digit(0.034, -0.165, 0.012, 0.151, 0.39, 0.0185);
      digit(0.028, -0.098, 0.043, 0.039, 0.04, 0.018);
      digit(0.056, -0.085, 0.034, 0.031, 0.24, 0.016);
      digit(-0.013, -0.075, 0.058, 0.07, 1.03, 0.021);
      batchModel(peace);
    }
    return [upper, lower, joint];
  }
  const arms = [limb(-1, true), limb(1, true)],
    legs = [limb(-1, false), limb(1, false)];
  return { group, body, arms, legs, head, eyes };
}
export type Pose = 'idle' | 'walk' | 'wave' | 'peace' | 'point' | 'coffee' | 'ride' | 'sit' | 'jump' | 'run';
export function dress(g: T.Group, outfit: Outfit) {
  const colors = palettes[outfit.palette];
  g.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const m = o.material;
    if (!m.name?.startsWith('visitor-')) return;
    const slot = m.name.slice(8) as keyof typeof colors;
    if (slot !== 'label' && colors[slot]) m.color.set(colors[slot]);
  });
}
export type Rig = {
  group: T.Group;
  cup?: T.Group;
  joints?: { head: T.Object3D; eyes: T.Object3D; arms: T.Object3D[][]; legs: T.Object3D[][] };
  emotion?: (mood: Mood) => void;
  animate: (
    dt: number,
    pose: Pose,
    distance: number,
    look: number,
    carrying?: boolean,
    selfie?: number,
  ) => void;
  dispose: () => void;
};
export function makeMother(): Rig {
  return motion(sculpt(true, true, true));
}
export function makeActor(visitor = false, female = false, style?: FaceStyle): Rig {
  const model = sculpt(visitor, female, false, style);
  model.group.userData.face = style;
  return motion(model);
}
function motion({
  group,
  body,
  arms,
  legs,
  head,
  eyes,
}: {
  group: T.Group;
  body: T.Object3D;
  arms: T.Object3D[][];
  legs: T.Object3D[][];
  head: T.Object3D;
  eyes: T.Object3D;
}): Rig {
  const expression = expressions(group, head, eyes);
  const cup = buildCoffeeCup();
  const wristBone = arms[1][2];
  const fit = riderFit(arms, legs, group);
  const onThigh = lapPose();
  const peace = wristBone.getObjectByName('visitor-peace');
  wristBone.add(cup);
  cup.scale.setScalar(1.25);
  cup.position.set(-0.082, -0.075, 0.025);
  let t = 0,
    phase = 0,
    walk = 0,
    hand = 0,
    point = 0,
    coffee = 0,
    blink = group.name === 'Visitor' ? 4.1 : 2.7;
  function animate(dt: number, pose: Pose, distance: number, look: number, carrying = false, selfie = 0) {
    const peaceAmount = pose === 'peace' ? 1 : selfie;
    const fingers = peaceAmount > 0.64;
    fit.showHands(pose === 'ride', fingers);
    if (peace) peace.visible = fingers;
    t += dt;
    phase += distance * 5.4;
    const damp = (v: number, b: boolean) => T.MathUtils.damp(v, +b, 10, dt);
    walk = damp(walk, pose === 'walk' || pose === 'run');
    point = damp(point, pose === 'point');
    coffee = damp(coffee, pose === 'coffee' || carrying);
    cup.position.set(-0.082, -0.075, 0.025);
    cup.visible = (pose === 'coffee' || carrying) && coffee > 0.3;
    hand = T.MathUtils.clamp(hand + dt * (pose === 'wave' ? 1.55 : -1.9), 0, 1);
    const wave = (delay: number) => T.MathUtils.smoothstep(hand, delay, 0.73 + delay);
    if (t > blink + 0.22) blink = t + 3.3 + 0.9 * Math.sin(t * 2);
    eyes.scale.y = (group.userData.female ? 1.18 : 1) * (1 - 0.96 * Math.exp(-(((t - blink) / 0.064) ** 2)));
    const breath = Math.sin(2.4 * t) * 0.008;
    body.scale.y = 1 + breath * 0.55;
    body.rotation.y = 0.095 * walk * Math.sin(phase);
    head.rotation.set(
      0.026 * Math.cos(2.2 * t),
      (pose === 'ride' || pose === 'jump' || pose === 'sit' ? 0 : look) + 0.047 * Math.sin(t * 1.62),
      -0.088 * wave(0) + 0.022 * Math.sin(t * 2),
    );
    if (peaceAmount) {
      const mix = T.MathUtils.lerp;
      eyes.scale.y = mix(eyes.scale.y, group.userData.female ? 1.18 : 1, peaceAmount);
      head.rotation.set(
        mix(head.rotation.x, -0.04, peaceAmount),
        mix(head.rotation.y, 0.07, peaceAmount),
        mix(head.rotation.z, 0.093, peaceAmount),
      );
    }
    head.position.y = 1.385 + breath;
    expression?.update(t);
    // Follow the planted foot instead of lifting both shoes at mid-stride.
    group.position.y = 0.006 - 0.044 * Math.pow(Math.sin(phase) * walk, 2);
    group.rotation.z = 0.022 * Math.cos(phase) * walk;
    const ride = pose === 'ride',
      sit = pose === 'sit',
      run = pose === 'run';
    group.rotation.x = run ? 0.12 : 0;
    group.position.z = run ? -0.09 : 0;
    if (ride) {
      fit.lean(look);
      head.rotation.x -= group.rotation.x - 0.06;
    }
    if (sit) group.position.y = -0.117 * look;
    if (run) group.position.y += 0.065 * Math.abs(Math.sin(phase));
    if (pose === 'jump') group.position.y += 4 * look * (1 - look) * 0.68;
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1,
        w = i ? wave(0) : 0,
        sign = i ? 1 : 0;
      const swing = Math.sin(phase) * s * walk;
      const [hip, knee, ankle] = legs[i],
        [shoulder, elbow, wrist] = arms[i];
      const bend = Math.max(0, s * Math.cos(phase)) * walk;
      hip.rotation.set(-0.39 * swing - 0.34 * bend, 0, 0.026 * s);
      knee.rotation.x = 0.71 * bend;
      ankle.rotation.x = 0.31 * swing - 0.18 * bend;
      const show = (look > 0 ? i : !i) ? point : 0;
      const sip = i ? coffee : 0;
      shoulder.rotation.set(
        0.38 * swing - 0.17 * w - 1.82 * show - 0.34 * sip,
        0,
        s * (0.145 + 0.028 * Math.sin(t * 2)) + 1.41 * w + s * 0.67 * show,
      );
      elbow.rotation.set(
        -0.16 - 0.17 * walk - 1.34 * sip - 0.08 * show,
        -0.64 * sip,
        sign * wave(0.14) * (1.02 + 0.25 * Math.sin(t * 8)),
      );
      wrist.rotation.set(0, s * 0.39, sign * wave(0.25) * (0.21 + 0.38 * Math.sin(t * 8 - 0.63)));
      if (run) {
        hip.rotation.x *= 1.37;
        knee.rotation.x += 0.54 * bend;
        shoulder.rotation.x += 0.22 * swing + 0.2;
        elbow.rotation.x = -1.13;
      } else if (ride) {
        fit.contact(i, look);
      } else if (sit) {
        const bend = Math.acos((2 * 0.32 ** 2 - 0.32 ** 2 - 0.33 ** 2) / (2 * 0.32 * 0.33));
        const flex = Math.PI / 4 + Math.atan2(0.33 * Math.sin(bend), 0.32 + 0.33 * Math.cos(bend));
        hip.rotation.set(-flex * look, 0, s * 0.063);
        knee.rotation.x = bend * look;
        ankle.rotation.x = (flex - bend) * look;
        shoulder.rotation.set(-0.18 * look, 0, s * 0.035);
        elbow.rotation.set(-1.08 * look, 0, 0);
        wrist.rotation.x = 0;
        onThigh(arms[i], hip, s, group.userData.female, T.MathUtils.smoothstep(look, 0.36, 1));
      } else if (pose === 'jump') {
        const lift = Math.sin(look * Math.PI);
        hip.rotation.x = -0.58 * lift;
        knee.rotation.x = 0.88 * lift;
        shoulder.rotation.z = s * (0.24 + lift * 1.1);
      } else if (coffee > 0.01) {
        shoulder.rotation.set(-0.47 * coffee, 0, s * (0.14 - 0.38 * coffee));
        elbow.rotation.set(-1.1 * coffee, -s * 0.61 * coffee, 0);
        wrist.rotation.y = -s * 0.22;
      }
      // Raise the elbow before turning the wrist. Leave the legs in their
      // current pose, including when the visitor takes a photo on the bench.
      if (i && peaceAmount) {
        const blend = (part: T.Object3D, x: number, y: number, z: number, u: number) => {
          const r = part.rotation,
            mix = T.MathUtils.lerp;
          r.set(mix(r.x, x, u), mix(r.y, y, u), mix(r.z, z, u));
        };
        blend(shoulder, -0.28, -0.36, 1.24, Math.min(1, 1.22 * peaceAmount));
        blend(elbow, -0.35, 0, 1.93, peaceAmount);
        blend(wrist, 0.02, -0.11, -0.16, peaceAmount ** 1.5);
      }
      if (i && cup.visible) {
        cup.quaternion
          .copy(shoulder.quaternion)
          .multiply(elbow.quaternion)
          .multiply(wrist.quaternion)
          .invert();
      }
    }
  }
  animate(0, 'idle', 0, 0);
  return {
    group,
    cup,
    joints: { head, eyes, arms, legs },
    emotion: expression?.set,
    animate,
    dispose() {
      group.traverse((o) => {
        if (o instanceof T.SkinnedMesh) o.skeleton.dispose();
      });
    },
  };
}

// Optional local replacements. Keep +Z forward and origin between the soles.
export const actorFiles: { jack?: string; visitor?: string } = { jack: 'campus/jack.glb' };
export async function actor(visitor = false): Promise<Rig> {
  const file = visitor ? actorFiles.visitor : actorFiles.jack;
  if (!file) return makeActor(visitor);
  try {
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    const { scene: group, animations } = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + file);
    if (!animations.length && group.getObjectByName('Jack-jacket')) {
      const joint = (name: string) => {
        const b = group.getObjectByName(name);
        if (!b) throw Error('Missing joint: ' + name);
        return b;
      };
      const limbs = (names: string[]) =>
        ['left_', 'right_'].map((prefix) => names.map((n) => joint(prefix + n)));
      group.traverse((o) => {
        if (!(o instanceof T.SkinnedMesh)) return;
        o.frustumCulled = false;
        if (o.material.name === 'fffdf2') o.material.emissive.set('#fff5eb');
        if (o.material.name === 'cheeks' || o.material.name === 'f1ae80') o.material.emissive.set('#391c13');
      });
      return motion({
        group,
        body: joint('Jack-jacket'),
        head: joint('neck'),
        eyes: joint('eyes'),
        arms: limbs(['shoulder', 'elbow', 'wrist']),
        legs: limbs(['hip', 'knee', 'ankle']),
      });
    }
    const mixer = new T.AnimationMixer(group);
    const clips = new Map(animations.map((clip) => [clip.name.toLowerCase(), mixer.clipAction(clip)]));
    if (!clips.has('idle') || !clips.has('walk')) throw Error('Idle and Walk clips required');
    let action: T.AnimationAction;
    return {
      group,
      animate(dt, pose, distance) {
        const next = clips.get(pose) ?? clips.get('idle')!;
        if (next !== action) {
          action?.fadeOut(0.22);
          action = next.reset().fadeIn(0.22).play();
        }
        if (pose === 'walk' && dt) action.timeScale = distance / dt / 2;
        mixer.update(dt);
      },
      dispose() {
        mixer.stopAllAction();
        mixer.uncacheRoot(group);
      },
    };
  } catch (e) {
    console.warn('Campus avatar unavailable', e);
    return makeActor(visitor);
  }
}
