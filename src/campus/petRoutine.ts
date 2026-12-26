import * as T from 'three';
import { distance, hedges, homes, route, walkable, type Pet, type Point } from './navigation';

type Animal = {
  body: T.Group;
  sleeping: T.Mesh;
  animate: (t: number, step: number, look: number, turn: number, joy: number) => void;
  restPose: (curl: number, stretch: number) => void;
};
type Origin = { pos: Point; heading: number };
type Phase = 'away' | 'return' | 'turn' | 'settle' | 'sleep' | 'stretch' | 'out';
const { smoothstep } = T.MathUtils;
const pi = Math.PI;

// Borrow the roaming rig until it is tucked in, or fully behind the hedge.
// Reversing the clock mid-stride reuses its current position and orientation.
export function petRoutine(id: Pet, model: Animal, home: T.Group, root: T.Group, shadow: T.Mesh) {
  const dog = id === 'dog',
    side = dog ? -1 : 1;
  const { at, head } = homes[id];
  const pillow: Point = [head[0], head[1] + 0.21];
  const door: Point = [at[0], 9.36];
  const garden = hedges.find((b) => b.home[0] === side * 8.18)!;
  const pivot = new T.Group();
  pivot.add(shadow.clone());
  root.add(pivot);
  pivot.visible = false;
  let phase: Phase = 'away',
    pos: Point = pillow,
    path: Point[] = [];
  let elapsed = 0,
    curl = 0,
    facing = pi,
    stretch = 0;
  function change(value: Phase) {
    phase = value;
    elapsed = 0;
  }
  function finish(sleep: boolean) {
    if (pivot.visible) {
      model.restPose(0, 0);
      model.body.visible = pivot.visible = false;
      home.add(model.body);
    }
    model.sleeping.visible = sleep;
    change(sleep ? 'sleep' : 'away');
  }
  function toBed(origin?: Origin) {
    pos = origin?.pos ?? garden.home;
    pivot.rotation.y = origin?.heading ?? (-side * pi) / 2;
    let start = pos;
    path = [];
    if (!walkable(pos)) {
      const nearest = hedges.reduce((a, b) => (distance(b.home, pos) < distance(a.home, pos) ? b : a));
      start = nearest.edge;
      path.push(start);
    }
    path.push(...route(start, door), door, pillow);
    change('return');
  }
  function leave() {
    path = [door, garden.edge, garden.home];
    if (pos[1] < 9.65 || Math.abs(pos[0] - at[0]) > 0.5) {
      if (walkable(pos)) path = [...route(pos, garden.edge), garden.home];
      else {
        const b = hedges.reduce((a, b) => (distance(b.home, pos) < distance(a.home, pos) ? b : a));
        path = [b.home];
      }
    }
    change('out');
  }
  function set(sleep: boolean, instant: boolean, origin?: Origin) {
    if (instant) {
      finish(sleep);
      return;
    }
    if (sleep && phase === 'away') {
      curl = stretch = 0;
      toBed(origin);
    } else if (!sleep && phase === 'sleep') {
      pos = pillow;
      curl = 1;
      stretch = 0;
      pivot.rotation.y = pi;
      change('stretch');
    } else if (sleep && phase === 'out') {
      if (pos[1] > 9.4 && Math.abs(pos[0] - at[0]) < 0.45) {
        path = [pillow];
        change('return');
      } else toBed({ pos, heading: pivot.rotation.y });
    } else if (sleep && phase === 'stretch') change('settle');
    else if (!sleep && phase === 'return') leave();
    else if (!sleep && (phase === 'turn' || phase === 'settle')) change('stretch');
    else return;
    model.sleeping.visible = false;
    pivot.add(model.body);
    pivot.visible = model.body.visible = true;
    update(0, 0);
  }
  function update(dt: number, time: number) {
    if (!pivot.visible) return;
    elapsed += dt;
    let step = 0;
    if (phase === 'return' || phase === 'out') {
      while (path.length && distance(pos, path[0]) < 0.001) path.shift();
      if (!path.length) {
        if (phase === 'out') {
          finish(false);
          return;
        }
        change('turn');
      } else {
        const p = path[0],
          d = distance(pos, p);
        const hopping = pos[1] > 9.35 && Math.abs(pos[0] - at[0]) < 0.5;
        step = Math.min(d, dt * (hopping ? 1.42 : dog ? 3.65 : 3.95));
        facing = Math.atan2(p[0] - pos[0], p[1] - pos[1]);
        pos = [pos[0] + ((p[0] - pos[0]) * step) / d, pos[1] + ((p[1] - pos[1]) * step) / d];
      }
    }
    if (phase === 'turn') {
      facing = pi;
      step = dt * 0.48;
      if (elapsed > 0.53) change('settle');
    }
    if (phase === 'settle') {
      stretch = Math.max(0, stretch - 3 * dt);
      curl = Math.min(1, curl + dt * 1.5);
      if (curl >= 1) {
        finish(true);
        return;
      }
    }
    if (phase === 'stretch') {
      facing = pi;
      curl = Math.max(0, curl - 2 * dt);
      stretch = smoothstep(elapsed, 0.26, 0.76) * (1 - smoothstep(elapsed, 0.95, 1.45));
      if (elapsed >= 1.46) leave();
    }
    const angle = facing - pivot.rotation.y;
    pivot.rotation.y += Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-dt * 11));
    const jump = Math.abs(pos[0] - at[0]) < 0.5 ? smoothstep(pos[1], 9.64, 10.23) : 0;
    const y = (dog ? 0.353 : 0.409) * jump + (dog ? 0.07 : 0.19) * Math.sin(pi * jump);
    pivot.position.set(pos[0], y, pos[1]);
    model.animate(time, step, 0, 0, 0);
    model.restPose(curl, stretch);
  }
  return {
    set,
    update,
    get active() {
      return pivot.visible;
    },
    get phase() {
      return phase;
    },
    stats: () => ({ phase, pos, heading: pivot.rotation.y }),
  };
}
