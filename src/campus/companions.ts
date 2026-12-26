import * as T from 'three';
import { gateVisit } from './farewell';
import { petRoutine } from './petRoutine';
import type { Rig } from './actor';
import { happyHeart, pettingPose, strokeDuration } from './petting';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clear, distance, gateZ, hedges, homes, route, walkable, type Pet, type Point } from './navigation';

export type { Pet } from './navigation';
type Stage = 'seek' | 'arrive' | 'greet' | 'follow' | 'leave';
const { sin, cos, atan2 } = Math;
const { smoothstep, clamp } = T.MathUtils;
const cream = '#fff5dc',
  white = '#fffdf6',
  ink = '#312433';

// One vertex-coloured mesh per moving part. Both animals use the same material.
function model(kind: Pet, material: T.MeshLambertMaterial) {
  const cat = kind === 'cat';
  const coat = cat ? '#f78b32' : white,
    accent = cat ? '#bf5223' : '#eee1d0';
  const body = new T.Group();
  body.name = kind;
  let parts: T.BufferGeometry[] = [];
  function add(g: T.BufferGeometry, tone: string) {
    const rgb = new T.Color(tone);
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    g.setAttribute('color', new T.BufferAttribute(colors, 3));
    parts.push(g);
  }
  function oval(
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    rz = 0,
    rx = 0,
  ) {
    add(new T.SphereGeometry(1, 12, 8).scale(w, h, d).rotateZ(rz).rotateX(rx).translate(x, y, z), color);
  }
  function stroke(color: string, r: number, points: number[][]) {
    const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)));
    add(new T.TubeGeometry(path, 10, r, 8), color);
  }
  function finish(x = 0, y = 0, z = 0) {
    const m = new T.Mesh(mergeGeometries(parts), material);
    m.position.set(x, y, z);
    parts.forEach((g) => g.dispose());
    parts = [];
    body.add(m);
    return m;
  }
  oval(coat, 0, 0.325, 0, 0.18, 0.176, 0.323);
  oval(cream, 0, 0.337, 0.151, 0.168, 0.179, 0.198);
  if (cat)
    for (const z of [-0.175, -0.076, 0.023]) {
      const r = Math.sqrt(1 - (z / 0.323) ** 2);
      stroke(
        accent,
        0.014,
        [-1, -0.56, 0, 0.56, 1].map((a) => [r * 0.18 * sin(a), 0.324 + r * 0.176 * cos(a), z]),
      );
    }
  oval(cat ? '#228781' : '#4277ad', 0, 0.442, 0.18, 0.186, 0.064, 0.162);
  oval('#ffc44d', 0, 0.404, 0.344, 0.039, 0.039, 0.04);
  finish();
  const legs = [];
  for (const front of [1, -1])
    for (const side of [1, -1]) {
      oval(coat, 0, -0.096, 0, 0.063, 0.135, front > 0 ? 0.067 : 0.085);
      oval(white, 0, -0.218, 0.017, 0.066, 0.058, 0.084);
      legs.push(finish(0.098 * side, 0.28, front * 0.179));
    }
  // Tail pivot is at the rump. The kitten holds a hooked tail upright.
  if (cat) {
    stroke(coat, 0.043, [
      [0, 0, 0],
      [0, 0.075, -0.156],
      [0, 0.28, -0.196],
      [0, 0.395, -0.156],
    ]);
    stroke(accent, 0.044, [
      [0, 0.389, -0.16],
      [0, 0.415, -0.138],
      [0, 0.43, -0.1],
    ]);
    stroke(cream, 0.045, [
      [0, 0.43, -0.101],
      [0, 0.414, -0.061],
      [0, 0.365, -0.052],
    ]);
    oval(cream, 0, 0.365, -0.052, 0.045, 0.045, 0.045);
  } else {
    stroke(white, 0.063, [
      [0, 0, 0],
      [0, 0.103, -0.131],
      [0, 0.255, -0.122],
      [0, 0.251, -0.023],
    ]);
    oval(white, 0, 0.246, -0.021, 0.071, 0.075, 0.075);
  }
  const tail = finish(0, 0.333, -0.255);
  function face(asleep: boolean) {
    oval(coat, 0, 0.05, 0.015, 0.229, 0.206, 0.197);
    for (const s of [-1, 1]) {
      if (cat) {
        // Tapered ears with warm inner fur.
        for (const inner of [false, true]) {
          const size = inner ? 0.062 : 0.092;
          const geo = new T.ConeGeometry(size, inner ? 0.117 : 0.18, 10).scale(1, 1, 0.675);
          geo.rotateZ(-s * 0.23).translate(s * 0.15, inner ? 0.203 : 0.236, inner ? 0.065 : 0.012);
          add(geo, inner ? '#f6a385' : coat);
        }
        for (let i = 0; i < 2; i++)
          oval(accent, s * 0.193, 0.054 - i * 0.055, 0.109, 0.036, 0.012, 0.015, s * (0.36 - i * 0.49));
        for (let i = 0; i < 2; i++)
          stroke('#915332', 0.003, [
            [s * 0.075, -0.027, 0.188],
            [s * 0.15, -0.021 - i * 0.031, 0.181],
            [s * 0.251, -0.008 - i * 0.061, 0.158],
          ]);
      } else {
        oval(accent, s * 0.211, 0.061, 0.007, 0.085, 0.155, 0.109, s * 0.25);
        oval(cream, s * 0.23, 0.014, 0.024, 0.079, 0.117, 0.108, s * 0.21);
        oval(white, s * 0.06, 0.219, 0.034, 0.088, 0.055, 0.089, s * 0.23);
      }
      if (asleep) {
        stroke(ink, 0.0085, [
          [s * 0.046, 0.069, 0.207],
          [s * 0.081, 0.052, 0.204],
          [s * 0.12, 0.061, 0.182],
        ]);
      } else {
        oval(ink, s * 0.087, 0.061, 0.194, 0.029, 0.036, 0.025);
        oval(white, s * 0.087 - 0.008, 0.074, 0.216, 0.009, 0.009, 0.006);
      }
      oval(white, s * 0.044, -0.013, 0.188, 0.068, 0.05, 0.047);
    }
    if (cat) {
      for (const i of [-1, 0, 1]) oval(accent, i * 0.043, 0.201, 0.136, 0.011, 0.038, 0.015, i * 0.23, -0.5);
    } else if (!asleep) {
      oval(ink, 0, -0.047, 0.202, 0.053, 0.039, 0.016);
      oval('#f47c7d', 0, -0.077, 0.222, 0.032, 0.037, 0.014);
    }
    oval(cat ? '#9a453d' : ink, 0, 0.016, 0.238, cat ? 0.024 : 0.039, cat ? 0.017 : 0.029, 0.021);
  }
  face(false);
  const head = finish(0, 0.538, 0.211);
  // Bake a single sleeping silhouette per pet. The cat curls around its
  // striped tail, while the puppy rests its chin across its forepaws.
  face(true);
  for (const geo of parts) geo.rotateX(-0.29).rotateZ(cat ? -0.19 : 0.115);
  for (const side of [-1, 1]) {
    oval(cream, side * 0.093, -0.11, 0.04, 0.084, 0.063, 0.155);
    oval(white, side * 0.093, -0.115, 0.155, 0.078, 0.06, 0.078);
  }
  if (cat) {
    oval(coat, -0.213, 0.024, -0.245, 0.318, 0.214, 0.268, 0.09);
    oval(accent, -0.229, 0.049, -0.267, 0.051, 0.2, 0.255, 0.2);
    oval(accent, -0.326, 0.031, -0.26, 0.048, 0.187, 0.233, 0.18);
    oval(coat, -0.364, -0.033, -0.065, 0.161, 0.145, 0.199);
    stroke(coat, 0.061, [
      [-0.458, -0.054, -0.231],
      [-0.512, -0.05, -0.075],
      [-0.442, -0.056, 0.083],
      [-0.297, -0.071, 0.135],
      [-0.175, -0.086, 0.147],
    ]);
    stroke(accent, 0.062, [
      [-0.344, -0.062, 0.121],
      [-0.306, -0.07, 0.136],
      [-0.266, -0.075, 0.144],
    ]);
    oval(cream, -0.187, -0.087, 0.148, 0.088, 0.063, 0.063);
  } else {
    oval(white, 0.143, 0.026, -0.315, 0.255, 0.209, 0.321);
    oval(cream, 0.298, -0.016, -0.278, 0.128, 0.141, 0.174);
    stroke(white, 0.069, [
      [0.191, 0.013, -0.524],
      [0.368, 0.056, -0.39],
      [0.364, -0.029, -0.171],
      [0.293, -0.055, -0.095],
    ]);
  }
  const sleeping = finish();
  sleeping.removeFromParent();
  sleeping.name = homes[kind].name;
  sleeping.rotation.y = Math.PI;
  sleeping.position.set(homes[kind].head[0], cat ? 0.564 : 0.513, homes[kind].head[1]);
  sleeping.visible = false;
  body.visible = false;
  let phase = 0;
  function animate(t: number, step: number, look: number, turn: number, joy: number, wave?: number) {
    phase += step * 8.15;
    const walk = Math.min(1, step * 110);
    body.position.y = 0.019 + walk * 0.023 * Math.sin(phase) ** 2;
    head.rotation.set(-0.07 - look * 0.54 + 0.039 * cos(t * 4), turn, look * 0.158 * cos(t * 2.55));
    head.rotation.z += joy * 0.18 * sin(9 * t);
    tail.rotation.z = cat ? 0.35 * sin(5 * t) : 0.97 * sin(12 * t);
    tail.rotation.z += joy * 0.54 * sin(16 * t);
    body.position.y += joy * 0.064 * Math.max(0, sin(11 * t));
    tail.rotation.x = 0.11 * sin(t * 6);
    if (wave !== undefined) {
      head.rotation.x = -0.34 + 0.08 * wave * sin(6.2 * t);
      head.rotation.z = (cat ? 0.3 : -0.25) * wave * sin((cat ? 5 : 6.1) * t);
      head.rotation.y += 0.14 * wave * sin(7.3 * t);
      tail.rotation.z = (cat ? 0.87 : 1.13) * wave * sin((cat ? 8 : 13) * t);
      tail.rotation.x *= wave;
    }
    for (let i = 0; i < 4; i++) {
      const k = i === 0 || i === 3 ? 1 : -1;
      legs[i].rotation.x = walk * k * 0.63 * sin(phase);
      legs[i].position.y = 0.28 + 0.032 * walk * Math.max(0, k * cos(phase));
    }
  }
  function restPose(curl: number, stretch: number) {
    body.scale.set(1 + curl * 0.16, 1 - curl * 0.44, 1 + stretch * 0.12);
    body.rotation.x = stretch * 0.29;
    head.rotation.x += curl * 0.28 + stretch * 0.22;
    tail.rotation.x += curl * 1.56 - stretch * 0.31;
    for (let i = 0; i < 4; i++) {
      legs[i].rotation.x += i < 2 ? -0.95 * (stretch + curl) : 0.52 * curl + 0.27 * stretch;
    }
  }
  return { body, animate, sleeping, restPose };
}

export function companions(
  shadow: T.Mesh,
  voice: (kind: Pet, goodbye?: boolean) => void,
  camera: T.PerspectiveCamera,
) {
  const group = new T.Group();
  const material = new T.MeshLambertMaterial({ vertexColors: true });
  const models = { cat: model('cat', material), dog: model('dog', material) };
  const heart = happyHeart();
  const stroke = pettingPose();
  group.add(shadow, models.cat.body, models.dog.body, heart);
  shadow.scale.set(0.56, 0.86, 1);
  group.visible = false;
  let kind: Pet = 'cat',
    stage: Stage = 'arrive',
    timer = 0,
    wait = 0,
    age = 0;
  // Time advances in free exploration. Both regular return intervals are
  // independent. The first introduction to the other pet has priority.
  const next = { cat: 4.5, dog: 38 + Math.random() * 6 };
  const trust = { cat: 0, dog: 0 };
  const met = { cat: false, dog: false };
  let greeted = false;
  let clock = 0,
    touched = false,
    strokeTime = Infinity,
    rewarded = false;
  let contactPoint: Point, contactFrom: Point;
  let side = 1,
    stride = 0,
    heading = 0;
  // Enclose ears, wagging tail and contact shadow, not just the body pivot.
  const bounds = new T.Sphere(new T.Vector3(), 0.96);
  const view = new T.Frustum(),
    projection = new T.Matrix4();
  function offScreen(point: Point) {
    bounds.center.set(point[0], 0.49, point[1]);
    return !view.intersectsSphere(bounds);
  }
  const gate = gateVisit(models, group, shadow, (id) => voice(id, true), offScreen);
  const root = new T.Group();
  root.add(group, gate.group);
  const sleepers = new T.Group();
  const routines = {
    dog: petRoutine('dog', models.dog, group, root, shadow),
    cat: petRoutine('cat', models.cat, group, root, shadow),
  };
  const inTransit = () => routines.dog.active || routines.cat.active;
  const dreams = [heart.clone(), heart.clone(), heart.clone()];
  for (const pet of [models.cat, models.dog]) {
    pet.sleeping.material = new T.MeshLambertMaterial({ vertexColors: true, emissive: '#411e10' });
    sleepers.add(pet.sleeping);
  }
  sleepers.add(...dreams);
  let asleep = false;
  let dreaming: Pet | undefined;
  function stopDream() {
    dreaming = undefined;
    dreams.forEach((h) => (h.visible = false));
  }
  function rest(dt: number, time: number, guest: Point, reduced: boolean) {
    if (!reduced) {
      models.cat.sleeping.scale.y = 1 + 0.028 * sin(time * 2.03);
      models.dog.sleeping.scale.y = 1 + 0.033 * sin(time * 1.73);
    }
    if (!dreaming) return;
    strokeTime += dt;
    const point = homes[dreaming].head;
    if (strokeTime >= 3.35 || distance(guest, contactFrom) > 0.08) {
      stopDream();
      return;
    }
    // A short, silent, camera-facing trail above the sleeping head.
    dreams.forEach((h, i) => {
      const u = (strokeTime - 0.59 - i * 0.48) / 1.79;
      h.visible = u > 0 && u < 1 && (!reduced || i === 0);
      if (!h.visible) return;
      const fade = smoothstep(u, 0, 0.16) * (1 - smoothstep(u, 0.68, 1));
      h.position.set(
        point[0] + (0.16 + 0.1 * sin(u * 4 + i)) * (dreaming === 'dog' ? -1 : 1),
        0.803 + (reduced ? 0.22 : u * 0.78),
        point[1] - 0.32,
      );
      h.scale.setScalar(fade * (i === 0 ? 0.84 : 0.58));
      h.quaternion.copy(camera.quaternion);
    });
  }
  let exit: Point[] = [],
    entry: Point[] = [];
  let offFor = 0;
  let requested: Pet | undefined,
    seekingJack = false,
    visitingJack = false;
  let pos: Point = [0, 0],
    goal: Point = [0, 0];
  function gardenRoute(from: Point, other: Point, entering: boolean) {
    const beds = hedges
      .filter((b) => walkable(b.edge, other))
      .sort((a, b) => distance(from, a.edge) - distance(from, b.edge));
    for (const { home, edge } of beds) {
      const path = route(from, edge, other);
      if (!path.length || distance(path.at(-1), edge) > 0.05) continue;
      // The rest of the approach uses the regular visitor-following logic.
      if (entering) {
        path.reverse();
        while (path.length > 1 && distance(path.at(-1), from) < 1) path.pop();
        return [home, ...path];
      }
      return [...path, home];
    }
    return [];
  }
  // Keep the same animal on the ground. Pick a reachable spot by Jack's
  // feet, favouring the side facing the camera and clear of the visitor.
  function askJack(jack: Point, visitor: Point, yaw: number) {
    for (const turn of [1.07, -1.07, 0, 1.9, -1.9, Math.PI]) {
      const a = yaw + turn;
      const dock: Point = [jack[0] + sin(a) * 0.91, jack[1] + cos(a) * 0.91];
      if (!walkable(dock, visitor) || !clear(jack, dock)) continue;
      const steps = route(pos, dock, distance(pos, visitor) > 0.87 ? visitor : undefined);
      if (!steps.length || distance(steps.at(-1), dock) > 0.04) continue;
      seekingJack = true;
      entry = steps;
      age = 0;
      setStage('seek');
      return true;
    }
    return false;
  }
  function leave() {
    seekingJack = false;
    setStage('leave');
    exit = [];
    entry = [];
    offFor = 0;
    strokeTime = Infinity;
  }
  function hide() {
    seekingJack = false;
    const other = kind === 'cat' ? 'dog' : 'cat';
    // A route change can interrupt an arrival before the visitor ever sees
    // the animal. Retry the introduction after free exploration resumes.
    if (visitingJack) {
      visitingJack = false;
      wait = 2;
    } else if (!greeted) {
      wait = 2.5;
      next[kind] = clock + wait;
    } else if (touched && !met[other]) {
      wait = 4;
      next[other] = clock + wait;
    } else wait = 9;
    group.visible = false;
    models[kind].body.visible = false;
    heart.visible = false;
    strokeTime = Infinity;
  }
  function setStage(next: Stage) {
    stage = next;
    timer = 0;
  }
  function update(
    dt: number,
    time: number,
    guest: Point,
    jack: Point,
    yaw: number,
    available: boolean,
    gateSide = 0,
    reduced = false,
    jackFree = true,
  ) {
    if (inTransit()) {
      routines.cat.update(dt, time);
      routines.dog.update(dt, time);
      if (!asleep) return;
    }
    if (asleep) {
      rest(dt, time, guest, reduced);
      return;
    }
    if (gateSide && (!gate.active || gate.returning)) {
      const current = group.visible ? { id: kind, pos, heading } : undefined;
      if (current) hide();
      gate.call(gateSide, guest, current);
    }
    if (gate.active) {
      if (!gateSide)
        view.setFromProjectionMatrix(
          projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
        );
      gate.frame(dt, time, guest, !gateSide, reduced);
      return;
    }
    const visiting = available && guest[1] <= gateZ - 0.6;
    if (!visiting) {
      if (!group.visible) return;
      if (stage !== 'leave') leave();
    } else clock += dt;
    if (!group.visible) {
      if (!requested && ((wait -= dt) > 0 || Math.min(next.cat, next.dog) > clock)) return;
      entry = gardenRoute(guest, jack, true);
      if (!entry.length) {
        wait = 2;
        requested = undefined;
        return;
      }
      const start = entry.shift()!;
      visitingJack = !!requested;
      kind = requested ?? (next.cat <= next.dog ? 'cat' : 'dog');
      requested = undefined;
      greeted = touched = rewarded = false;
      if (!visitingJack) next[kind] = clock + interval();
      group.visible = models[kind].body.visible = true;
      pos = start;
      heading = atan2(guest[0] - pos[0], guest[1] - pos[1]);
      side = Math.sign(cos(yaw) * (pos[0] - guest[0]) - sin(yaw) * (pos[1] - guest[1])) || 1;
      offFor = stride = age = 0;
      setStage('arrive');
    }
    if (seekingJack) {
      if (!jackFree || timer > 12 || (strokeTime < Infinity && strokeTime >= strokeDuration + 0.4)) leave();
      else {
        [guest, jack] = [jack, guest];
        if (!entry.length && stage === 'seek') {
          if (Math.abs(distance(pos, guest) - 0.91) > 0.1) leave();
          else {
            contactFrom = [...guest];
            contactPoint = pos;
            strokeTime = 0;
            setStage('greet');
          }
        }
      }
    }
    if (entry.length && distance(pos, entry[0]) < 0.02) entry.shift();
    if (!entry.length) age += dt;
    timer += dt;
    strokeTime += dt;
    if (strokeTime < strokeDuration && distance(guest, contactFrom) > 0.08) strokeTime = Infinity;
    const stroking = strokeTime < strokeDuration;
    if (!seekingJack && !visitingJack && stroking && !rewarded && strokeTime >= 0.72) {
      rewarded = true;
      trust[kind] = Math.min(2, trust[kind] + 1);
      next[kind] = clock + interval();
    }
    const gap = distance(guest, pos);
    const gaze = atan2(guest[0] - pos[0], guest[1] - pos[1]);
    if (!entry.length && stage === 'arrive' && gap < 1.12 && distance(goal, pos) < 0.32) {
      setStage('greet');
      greeted = true;
      if (!visitingJack) met[kind] = true;
      voice(kind);
    }
    const extra = trust[kind] * 2.5 + (touched ? 2 : 0);
    if (!seekingJack && stage === 'greet' && !stroking && (gap > 1.65 || timer > 4.4 + extra))
      setStage('follow');
    if (
      stage !== 'leave' &&
      !seekingJack &&
      !entry.length &&
      !stroking &&
      (age > 10.5 + extra ||
        (stage === 'follow' && (timer > 3.6 || stride > 6.6)) ||
        (stage === 'arrive' && age > 4.8) ||
        (gap > 6.8 && age > 0.45))
    ) {
      if (!greeted || touched || visitingJack || age > 16 + extra) leave();
      else if (jackFree && !askJack(jack, guest, yaw)) leave();
    }
    const leaving = stage === 'leave';
    if (leaving) {
      view.setFromProjectionMatrix(
        projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      );
      offFor = offScreen(pos) ? offFor + dt : 0;
      // Stay full size all the way under the foliage, even on a wide shot.
      if (exit.length && distance(pos, exit[0]) < 0.02) {
        exit.shift();
        if (!exit.length) {
          hide();
          return;
        }
      }
      if (!exit.length) {
        const avoid = gap > 0.9 ? guest : jack;
        exit = gardenRoute(pos, avoid, false);
        if (!exit.length) {
          const edge = hedges.reduce((a, b) => (distance(a.edge, pos) < distance(b.edge, pos) ? a : b));
          exit = [...route(pos, edge.edge), edge.home];
        }
      }
      goal = exit[0];
    }
    const rub =
      !seekingJack && stage === 'greet' && !stroking && kind === 'cat'
        ? smoothstep(timer, 0.62, 1.4) * (1 - smoothstep(timer, 3.1, 4.1))
        : 0;
    if (seekingJack && !entry.length) goal = pos;
    else if (stroking) goal = contactPoint;
    else if (entry.length) goal = entry[0];
    else if (stage !== 'leave') {
      const radius = stage === 'follow' ? 1.13 : 1.005 - 0.584 * rub;
      // A planter or Jack can occupy the visitor's preferred side. Try the
      // other shoulder before accepting a spot hidden behind the visitor.
      goal = pos;
      for (const offset of [1.87, -1.87, 1.07, -1.07, 2.37, -2.37]) {
        const a = yaw + side * (offset + 0.49 * rub * sin(timer * 2.4));
        const q: Point = [guest[0] + sin(a) * radius, guest[1] + cos(a) * radius];
        if (clear(pos, q, jack)) {
          if (offset < 0) side *= -1;
          goal = q;
          break;
        }
      }
      if (goal === pos && clear(pos, guest, jack))
        goal = [guest[0] - sin(gaze) * 0.94, guest[1] - cos(gaze) * 0.94];
    }
    const d = distance(pos, goal);
    const speed = stage === 'greet' ? 1.24 : stage === 'follow' ? 3.64 : 4.05;
    const step = Math.min(speed * dt, d);
    const desired = d > 0.06 ? atan2(goal[0] - pos[0], goal[1] - pos[1]) : gaze + rub * side * 1.37;
    heading +=
      atan2(sin(desired - heading), cos(desired - heading)) * (1 - Math.exp(-dt * (leaving ? 18 : 12)));
    if (step > 0) {
      const next: Point = [
        pos[0] + ((goal[0] - pos[0]) * step) / d,
        pos[1] + ((goal[1] - pos[1]) * step) / d,
      ];
      if (leaving || entry.length || (walkable(next) && distance(next, jack) > 0.48)) pos = next;
      if (stage === 'follow') stride += step;
    }
    group.position.set(pos[0], 0, pos[1]);
    group.rotation.y = heading;

    const look = leaving ? 0 : 1 - smoothstep(gap, 1.1, 2.2);
    const turn = clamp(atan2(sin(gaze - heading), cos(gaze - heading)), -0.63, 0.63);
    const joy = smoothstep(strokeTime, 1.7, 2.4) * (1 - smoothstep(strokeTime, 3.6, 4.2));
    models[kind].animate(time, step, look * (1 - rub * 0.68), turn * look, joy);
    const heartScale = smoothstep(strokeTime, 0.68, 0.99) * (1 - smoothstep(strokeTime, 2.54, 3.04));
    heart.visible = heartScale > 0;
    if (heart.visible) {
      heart.scale.setScalar(heartScale * (1 + 0.09 * sin(strokeTime * 10)));
      heart.position.set(0, 1.015 + 0.112 * strokeTime, -0.12);
      heart.rotation.y = yaw - heading;
    }
  }
  function interval() {
    return trust[kind] === 0 ? 68 + Math.random() * 10 : trust[kind] === 1 ? 52 : 43;
  }
  function offer(guest: Point): Pet | undefined {
    if (asleep) {
      if (dreaming) return;
      const id = guest[0] < 0 ? 'dog' : 'cat';
      const gap = distance(guest, homes[id].head);
      return routines[id].phase === 'sleep' && gap <= 1.05 && gap >= 0.48 ? id : undefined;
    }
    return group.visible &&
      !seekingJack &&
      !touched &&
      (stage === 'greet' || stage === 'follow') &&
      distance(guest, pos) <= 1.45
      ? kind
      : undefined;
  }
  return {
    group: root,
    sleepers,
    get asleep() {
      return asleep;
    },
    get dream() {
      return dreams.some((h) => h.visible) ? dreaming : undefined;
    },
    routine: (id: Pet) => routines[id].phase,
    routines: () => ({ cat: routines.cat.stats(), dog: routines.dog.stats() }),
    setBedtime(sleep: boolean, instant = false) {
      if (sleep === asleep) return;
      asleep = sleep;
      requested = undefined;
      const departing = gate.stats() ?? [];
      const live = group.visible ? { id: kind, pos, heading, visible:true } : undefined;
      if (group.visible) hide();
      if (gate.active) gate.dismiss();
      stopDream();
      strokeTime = Infinity;
      for (const id of ['cat', 'dog'] as const) {
        const origin = live?.id === id ? live : departing.find(a => a.id === id && a.visible);
        routines[id].set(sleep, instant, origin);
      }
      wait = Math.max(wait, 3);
    },
    goodbye: gate.stats,
    position(id: Pet) {
      if (asleep || !root.visible) return;
      if (gate.active) return gate.position(id);
      if (group.visible && kind === id && models[id].body.visible && stage !== 'leave') return pos;
    },
    // Boarding ends the current visit. Keep friendship and the next scheduled
    // introductions so neither pet has to reappear next to a moving bicycle.
    dismiss() {
      if (inTransit()) {
        routines.cat.set(asleep, true);
        routines.dog.set(asleep, true);
      }
      stopDream();
      requested = undefined;
      if (group.visible) hide();
      if (gate.active) gate.dismiss();
      wait = Math.max(wait, 3);
    },
    update,
    offer,
    get activeVisit() {
      return group.visible;
    },
    get seekingJack() {
      return seekingJack;
    },
    get awaitingAttention() {
      return group.visible && !visitingJack && !touched && stage !== 'leave';
    },
    get availableForJack() {
      return !inTransit() && !group.visible && !gate.active && !requested && Math.min(next.cat, next.dog) > clock + 5;
    },
    invite(id: Pet) {
      if (!asleep && !inTransit() && !group.visible && !gate.active) requested = id;
    },
    release() {
      requested = undefined;
      if (visitingJack && stage !== 'leave') leave();
    },
    pet(guest: Point) {
      const id = offer(guest);
      if (!id) return false;
      if (asleep) {
        dreaming = id;
        contactFrom = [...guest];
        strokeTime = 0;
        return true;
      }
      const gap = distance(guest, pos);
      if (gap < 0.01) return false;
      const p: Point = [
        guest[0] + ((pos[0] - guest[0]) * 0.91) / gap,
        guest[1] + ((pos[1] - guest[1]) * 0.91) / gap,
      ];
      contactPoint = clear(pos, p) ? p : pos;
      contactFrom = [...guest];
      touched = true;
      setStage('greet');
      age = strokeTime = 0;
      return true;
    },
    pose(rig: Rig, base: T.Group) {
      if (asleep && dreaming) stroke(rig, base, homes[dreaming].head, strokeTime, true);
      else if (group.visible && strokeTime < strokeDuration) stroke(rig, base, pos, strokeTime);
    },
    reset: () => {
      stopDream();
      // Returning to the entrance preserves both pets' next visits.
      if (group.visible && stage !== 'leave') leave();
    },
    stats: () =>
      group.visible
        ? {
            kind,
            visitingJack,
            seekingJack,
            fromGarden: entry.length > 0,
            toGarden: exit.length === 1,
            stage,
            offFor,
            scale: group.scale.x,
            pos,
            age,
            stride,
            trust: trust[kind],
            next: next[kind] - clock,
            heart: heart.visible,
          }
        : undefined,
  };
}
