import * as T from 'three';
import { distance, gateZ, route, type Point } from './navigation';
import type { Pet } from './companions';

type Animal = {
  body: T.Group;
  animate: (time: number, step: number, look: number, turn: number, joy: number, wave?: number) => void;
};

// Borrow the two roaming animals for the goodbye. No extra rigs or textures.
export function gateVisit(
  models: Record<Pet, Animal>,
  home: T.Group,
  shadow: T.Mesh,
  voice: (id: Pet) => void,
  offScreen: (p: Point) => boolean,
) {
  const group = new T.Group();
  const actors = (['cat', 'dog'] as const).map((id) => {
    const pivot = new T.Group();
    pivot.add(shadow.clone());
    pivot.visible = false;
    group.add(pivot);
    return {
      id,
      pivot,
      model: models[id],
      pos: [0, 0] as Point,
      path: [] as Point[],
      off: 0,
      elapsed: 0,
      sounded: false,
    };
  });
  let side = 0,
    watching = 0,
    leaving = false;
  function call(direction: number, visitor: Point, current?: { id: Pet; pos: Point; heading: number }) {
    side = direction;
    watching = 0;
    leaving = false;
    for (const a of actors) {
      const cat = a.id === 'cat';
      if (!a.pivot.visible) {
        const same = current?.id === a.id;
        a.pos = same ? current.pos : [side * (cat ? 7.94 : 8.42), 11.23];
        a.pivot.rotation.y = same ? current.heading : (-side * Math.PI) / 2;
        a.pivot.add(a.model.body);
        a.pivot.visible = a.model.body.visible = true;
      }
      a.off = a.elapsed = 0;
      a.sounded = false;
      const dock: Point = [side * (cat ? 0.89 : 1.66), gateZ - (cat ? 0.39 : 0.61)];
      // Approach from behind the planters, leaving the centre free to walk through.
      const emerge: Point = [side * (cat ? 7.93 : 8.55), 9.4];
      const inGarden = a.pos[1] === 11.23;
      a.path = route(
        inGarden ? emerge : a.pos,
        dock,
        distance(visitor, dock) > 0.91 && distance(a.pos, visitor) > 0.91 ? visitor : undefined,
      );
      if (!a.path.length || distance(a.path.at(-1), dock) > 0.05)
        a.path = route(inGarden ? emerge : a.pos, dock);
      if (inGarden) a.path.unshift(emerge);
    }
  }
  function release(a: (typeof actors)[number]) {
    a.pivot.visible = a.model.body.visible = false;
    home.add(a.model.body);
  }
  function frame(dt: number, t: number, guest: Point, inside: boolean, reduced: boolean) {
    if (inside && !leaving) watching += dt;
    if (watching >= 2.8 && !leaving) {
      leaving = true;
      for (const a of actors) {
        // Split after passing back through the arch. Neither animal disappears
        // while visible, even when the camera follows it.
        const dir = side * (a.id === 'dog' ? 1 : -1);
        const dest: Point = [dir * 7.96, 9.36];
        a.path = route(a.pos, dest, distance(a.pos, guest) > 0.91 ? guest : undefined);
        if (!a.path.length || distance(a.path.at(-1), dest) > 0.05) a.path = route(a.pos, dest);
        a.path.push([dir * 8.18, 11.23]);
      }
    }
    for (const a of actors) {
      const { model, pivot, id } = a;
      if (!pivot.visible) continue;
      if (leaving) {
        a.off = offScreen(a.pos) ? a.off + dt : 0;
        if (a.off > 0.12 || !a.path.length) {
          release(a);
          continue;
        }
      }
      const speed = id === 'cat' ? 5.25 : 4.95;
      const dest = a.path[0] ?? a.pos;
      const d = distance(a.pos, dest);
      const step = Math.min(speed * dt, d);
      const gaze = Math.atan2(guest[0] - a.pos[0], guest[1] - a.pos[1]);
      const watchingGuest = !leaving && (inside || guest[1] < gateZ + 0.74);
      const angle =
        d > 0.01 ? Math.atan2(dest[0] - a.pos[0], dest[1] - a.pos[1]) : watchingGuest ? gaze : gaze * 0.68;
      if (d <= step && a.path.length) {
        a.pos = a.path.shift()!;
      } else if (step > 0) {
        a.pos = [a.pos[0] + ((dest[0] - a.pos[0]) * step) / d, a.pos[1] + ((dest[1] - a.pos[1]) * step) / d];
      }
      const arrived = !leaving && !a.path.length;
      if (arrived) {
        a.elapsed += dt;
        if (!inside && !a.sounded && a.elapsed > 0.33) {
          a.sounded = true;
          voice(id);
        }
        if (!watchingGuest && a.elapsed > 2.35) continue;
      }
      const delta = angle - pivot.rotation.y;
      pivot.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 13));
      pivot.position.set(a.pos[0], 0, a.pos[1]);
      if (arrived) {
        const wave = reduced ? 0 : watchingGuest ? 0.55 : 1 - T.MathUtils.smoothstep(a.elapsed, 1.45, 2.15);
        const turn = gaze - pivot.rotation.y;
        model.animate(
          t,
          0,
          0.64,
          T.MathUtils.clamp(Math.atan2(Math.sin(turn), Math.cos(turn)), -0.56, 0.56),
          0,
          wave,
        );
      } else model.animate(t, step, 0, 0, 0);
    }
    if (leaving && actors.every((a) => !a.pivot.visible)) side = 0;
  }
  return {
    group,
    call,
    frame,
    dismiss() {
      for (const a of actors) if (a.pivot.visible) release(a);
      side = 0;
      leaving = false;
    },
    position(id: Pet) {
      const actor = actors.find((a) => a.id === id);
      return !leaving && actor.pivot.visible && actor.model.body.visible ? actor.pos : undefined;
    },
    get active() {
      return !!side;
    },
    get returning() {
      return leaving;
    },
    stats: () =>
      side
        ? actors.map((a) => ({
            id: a.id,
            pos: a.pos,
            visible: a.pivot.visible,
            sounded: a.sounded,
            heading: a.pivot.rotation.y,
            stage: leaving
              ? 'leave'
              : a.path.length
                ? 'run'
                : watching
                  ? 'watch'
                  : a.elapsed < 2.35
                    ? 'wag'
                    : 'wait',
          }))
        : undefined,
  };
}
