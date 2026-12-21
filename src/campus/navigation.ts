import spec from './campus.json';
import { exhibits, type ExhibitId } from '../components/exhibit/data';

export type Point = [number, number];
export type Rect = [number, number, number, number];
export type Stop =
  | ExhibitId
  | 'cafe'
  | 'bar'
  | 'studio'
  | 'bike'
  | 'card'
  | 'directory'
  | 'jack'
  | 'media'
  | 'collection'
  | 'booth'
  | 'bench'
  | 'terrace';
export type Place = { id: Stop; name: string; target: Point; at: Point; height: number; width: number };
export const places: Place[] = [];
function place(
  id: Stop,
  x: number,
  z: number,
  width: number,
  height: number,
  title?: string,
  offset = 2.35,
  approachX = x,
) {
  places.push({
    id,
    name: title || exhibits.find((e) => e.id === id)!.title,
    target: [x, z],
    at: [approachX, z + offset],
    height,
    width,
  });
}
place('moldmage', -6.2, -8, 4.5, 3.6, 'MoldMage', 3.35);
place('babyflow', -10.8, -8, 3.3, 2.9, undefined, 2.35, -10.12);
export const bedside: Point = [-11.32, -6.62];
place('amr-robot', 3.7, -8, 3.4, 2.9);
place('ai-pc', 7.5, -8, 3.5, 2.4);
place('drone', 11.05, -8, 3.2, 3.2, undefined, 2.65, 11.52);
place('esg-board-game', 5.75, -3.4, 3.4, 2, undefined, 2.3, 5.15);
place('angleasy', -11, 1.4, 3.2, 2.8);
place('media', -1.76, 0.52, 2.04, 2.42, 'Play Lab', 2.25);
place('collection', 7.95, 7, 1.56, 2.37, '模型車櫃', 1.48, 7.78);
place('studio', -7.8, 1.4, 2.7, 2.6, 'Jack 工作室');
export const rackYaw = 1.06;
export const strollerSpot: Point = [-1.76, -9.1];
place('bike', ...(spec.spawn.bike as Point), 2.18, 1.45, '藍色公路車', 1.92, 0.49);
place('cafe', 10, 2, 5, 3.35, '咖啡庭院', 2.1);
// Leave a walkable aisle behind the counter and a way in on its left.
export const barista: Point = [10.65, 0.55];
// Seat numbers read left to right when facing the menu from the gallery.
export const stools = [11.83, 10.61, 9.39, 8.17];
export const stoolZ = -1.11;
export const barDock = (index: number): Point => [stools[index], -2.14];
export const stoolIndex = (x: number) =>
  stools.reduce((best, v, i) => (Math.abs(x - v) < Math.abs(x - stools[best]) ? i : best), 0);
place('bar', 10, -0.48, 5.12, 1.67, '後方吧台', -1.66, stools[1]);
place('card', -4.3, 7.3, 2.7, 2.45, '資訊與名片', 1.85, -3.55);
place('booth', -8, 6.86, 1.64, 2.63, '拍貼機', 1.68, -7.58);
place('bench', -10.6, 6.8, 3.1, 1, '休息長椅', 1.42);
place('terrace', 10.8, 7, 3.16, 1.3, '庭院座椅', -1.37, 9.61);
// The two stools are accessible from both sides of the terrace.
export const terraceDocks: Point[] = [
  [9.61, 5.63],
  [11.99, 5.63],
  [9.61, 8.37],
  [11.99, 8.37],
];
export function approachPoint(p: Place, from: Point) {
  if (p.id === 'collection' && from[1] < p.target[1]) return [p.at[0], 5.52] as Point;
  if (p.id === 'bar') return barDock(stoolIndex(from[0]));
  if (p.id !== 'terrace') return p.at;
  return terraceDocks.reduce((best, q) => (distance(from, q) < distance(from, best) ? q : best));
}
export const labBeds: Rect[] = [
  [-3.14, -7.77, 0.48, 0.79],
  [1.53, -8.29, 0.39, 0.71],
];
// Both beds are recessed in the existing gardens. Visitors stay on the paving.
export type Pet = 'cat' | 'dog';
export const homes: Record<Pet, { name: string; at: Point; head: Point; approach: Point }> = {
  dog: { name: 'Eric', at: [-5.19, 10.85], head: [-5.09, 10.37], approach: [-4.52, 9.7] },
  cat: { name: 'Mi-chan', at: [5.19, 10.85], head: [5.04, 10.54], approach: [4.66, 9.74] },
};
export const frontGarden = { x: 7.7, z: 11.24, width: 6.4, depth: 2.04 };
// The only places a roaming pet can cross a planted bed. The first point
// is under a shrub, the second on the walkable pavement at its edge.
export const hedges: { home: Point; edge: Point }[] = [
  { home: [-3.14, -7.77], edge: [-3.14, -6.38] },
  { home: [1.53, -8.29], edge: [1.43, -6.38] },
  { home: [3, 1.96], edge: [3, 3.16] },
];
for (const side of [-1, 1]) {
  for (const x of [3.43, 8.18])
    hedges.push({ home: [side * x, x < 4 ? 11.95 : 11.23], edge: [side * x, x < 4 ? 10.44 : 9.41] });
  for (const z of [5.12, 9.08]) hedges.push({ home: [side * 14, z], edge: [side * 12.33, z] });
}
// Circular concrete pots, unlike the soft planting beds, must stay off the cycling lines.
export const planters: [number, number, number][] = [
  [-2.48, 11.63, 1.18],
  [2.48, 11.63, 1.18],
  [-12.76, -2.45, 1.22],
  [12.76, -2.45, 1.22],
  [-14.1, 7.3, 1.22],
  [12.76, 7.3, 1.22],
  [-14.16, 6.02, 0.8],
  [-8.94, 6.24, 0.8],
];
export const pathLamps: Point[] = [
  [6.3, 11],
  [5.95, 7.56],
  [6.3, 5],
  [6.3, 2],
];
place('directory', 4.3, 7.3, 3.02, 2.72, '園區導覽機', 1.97, 4.59);
export const byId = (id: Stop) => places.find((p) => p.id === id);
export const isProject = (id?: Stop) => exhibits.some((e) => e.id === id);
export const tree = spec.spawn.tree as Point;
export const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
// Measure proximity across the whole front of a project. The guided viewing
// point defines the depth of this area, not the centre of a circular trigger.
const interactionRadius = 1.42;
const plinthDepth = 0.83;
function interactionScore(p: Place, pos: Point) {
  if (p.id === 'bar' && (pos[1] > -1.75 || pos[1] < -3 || Math.abs(pos[0] - 10) > 2.54)) return Infinity;
  if (p.id === 'collection') {
    // Both glass faces are accessible. Keep the adjacent seats and café independent.
    const dx = Math.abs(pos[0] - p.target[0]), dz = Math.abs(pos[1] - p.target[1]);
    if (dx > 1.58 || dz > 2.06) return Infinity;
    return Math.hypot(Math.max(0, dx - 0.75), Math.max(0, dz - 0.72));
  }
  if (!isProject(p.id)) return distance(pos, approachPoint(p, pos));
  const side = Math.max(0, Math.abs(pos[0] - p.target[0]) - p.width / 2);
  const depth = Math.max(0, pos[1] - p.at[1]);
  // Round the outer corners and keep the aisle behind the stand free.
  if (pos[1] < p.target[1] - plinthDepth || Math.hypot(side * 2, depth) > interactionRadius) return Infinity;
  // When adjacent zones overlap, choose the face directly in front of the
  // visitor, even if the neighbour's guided stop is further out.
  return side;
}
export function inReach(p: Place, pos: Point) {
  return interactionScore(p, pos) <= interactionRadius;
}
export function nearbyPlace(pos: Point) {
  let nearest: Stop | undefined;
  let best = interactionRadius;
  for (const p of places) {
    const score = interactionScore(p, pos);
    if (score <= best) {
      nearest = p.id;
      best = score;
    }
  }
  return nearest;
}
export const gateZ = 13.08;
// Central lookout ends at the guard rail. The two side ramps connect
// the upper landing with short lower viewing decks, not with the city.
export const walkEnd = gateZ + 3.42;
export const slope = { start: 17.18, run: 5.4, drop: 1.32, deck: 1.82, inner: 2.38, outer: 4.85 };
export const stairs = { start: slope.start + slope.run + 0.76, steps: 6, tread: 0.42, rise: 0.14 };
export const lowerEnd = stairs.start + stairs.steps * stairs.tread + slope.deck;
export const totalDrop = slope.drop + stairs.steps * stairs.rise;
export function groundHeight(z: number) {
  if (z <= stairs.start) return -slope.drop * Math.max(0, Math.min(1, (z - slope.start) / slope.run));
  const t = Math.min(stairs.steps, (z - stairs.start) / stairs.tread);
  // Ease over the edge of each step, keeping planted feet flat on each tread.
  const f = Math.min(1, (t % 1) * 2.5);
  return -slope.drop - stairs.rise * (Math.floor(t) + f * f * (3 - 2 * f));
}
const railEnd = lowerEnd + 0.5;
const sideStart = 14.25;
const railStart = walkEnd + 0.415;
const perimeter: Rect[] = [
  [8.15, 13.6, 5.85, 0.7],
  [-8.15, 13.6, 5.85, 0.7],
  [10, (sideStart + railEnd) / 2, 10 - slope.outer, (railEnd - sideStart) / 2],
  [-10, (sideStart + railEnd) / 2, 10 - slope.outer, (railEnd - sideStart) / 2],
  [0, (railStart + railEnd) / 2, slope.inner, (railEnd - railStart) / 2],
  [-12.9, -6.3, 0.4, 3.55],
  [13, -6.45, 0.4, 3.5],
  [-12.9, 1.8, 0.42, 2.35],
  [13, 1.4, 0.45, 2.45],
  [-2.85, -9.32, 0.45, 0.7],
  [1.25, -9.32, 0.45, 0.7],
];
const obstacles: Rect[] = [
  ...places
    .filter((p) => p.id !== 'bar' && p.id !== 'collection')
    .map(({ target: [x, z], width, id }): Rect => [
      x,
      z,
      width * 0.5,
      id === 'bike' ? 0.58 : id === 'cafe' ? 0.79 : id === 'card' ? 1.18 : plinthDepth,
    ]),
  ...[-1, 1].flatMap((s) => pathLamps.map(([x, z]): Rect => [s * x, z, 0.09, 0.09])),
  ...[-1, 1].map((s): Rect => [
    s * frontGarden.x,
    frontGarden.z,
    frontGarden.width / 2,
    frontGarden.depth / 2,
  ]),
  [-3.3, 11.95, 1.2, 0.85],
  [3.3, 11.95, 1.2, 0.85],
  [tree[0], tree[1], 1.55, 1.55],
  ...labBeds,
  [...strollerSpot, 0.65, 0.58],
  [7.95, 7, 0.75, 0.39],
  [-9.59, 7.215, 0.36, 0.36],
  [-9, -0.7, 4, 0.6],
  [10, -0.48, 2.96, 0.4],
  [10, -1.11, 2.19, 0.26], // café's outer counter stools
];
export const blocks = [...perimeter, ...obstacles];
const [minX, , maxX] = spec.bounds;
const margin = 0.41;
const spacing = 0.87;
function overlaps(x: number, z: number, rects: Rect[]) {
  return rects.some(([a, b, w, d]) => Math.abs(a - x) < w + margin && Math.abs(b - z) < d + margin);
}
// Use the same perimeter for movement and the boundary message. Furniture,
// trees and people inside the campus are not the end of the walking area.
export function outsideCampus([x, z]: Point) {
  return x < minX + 2 || x > maxX - 2 || z < -8.55 || z > lowerEnd - 0.42 || overlaps(x, z, perimeter);
}
export function walkable(p: Point, other?: Point) {
  return !outsideCampus(p) && (!other || distance(p, other) > spacing) && !overlaps(p[0], p[1], obstacles);
}
export function clear(a: Point, b: Point, other?: Point) {
  // Sweep the entire segment so a shortcut can't clip a corner between sampled points.
  if (!walkable(b, other)) return false;
  const dx = b[0] - a[0],
    dz = b[1] - a[1];
  if (!dx && !dz) return true;
  if (other) {
    const u = Math.max(
      0,
      Math.min(1, ((other[0] - a[0]) * dx + (other[1] - a[1]) * dz) / (dx * dx + dz * dz)),
    );
    if (Math.hypot(a[0] + u * dx - other[0], a[1] + u * dz - other[1]) <= spacing) return false;
  }
  for (const [x, z, w, d] of blocks) {
    const left = x - w - margin,
      right = x + w + margin,
      back = z - d - margin,
      front = z + d + margin;
    if (
      Math.max(a[0], b[0]) <= left ||
      Math.min(a[0], b[0]) >= right ||
      Math.max(a[1], b[1]) <= back ||
      Math.min(a[1], b[1]) >= front
    )
      continue;
    if (!dx || !dz) return false;
    const u0 = (left - a[0]) / dx,
      u1 = (right - a[0]) / dx;
    const v0 = (back - a[1]) / dz,
      v1 = (front - a[1]) / dz;
    if (Math.max(0, Math.min(u0, u1), Math.min(v0, v1)) < Math.min(1, Math.max(u0, u1), Math.max(v0, v1)))
      return false;
  }
  return true;
}
// Precompute static links. Search only when a new route is needed, then skip clear corners.
const grid: Point[] = [];
for (let x = -13; x <= 13; x += 0.5) for (let z = -8.5; z < lowerEnd; z += 0.5) grid.push([x, z]);
const nodes = grid.filter((p) => walkable(p));
const index = new Map(nodes.map((p, i) => [p.join(), i]));
const neighbors = nodes.map(([x, z]) =>
  [-1, 1]
    .flatMap((d) => [index.get([x + d * 0.5, z].join()), index.get([x, z + d * 0.5].join())])
    .filter((i) => i != null && clear([x, z], nodes[i])),
);
export function route(from: Point, to: Point, other?: Point, reached?: (p: Point) => boolean): Point[] {
  if (!reached && clear(from, to, other)) return [to];
  let best = -1,
    cost = Infinity;
  nodes.forEach((n, i) => {
    const d = distance(n, from);
    if (d < cost && clear(from, n, other)) {
      cost = d;
      best = i;
    }
  });
  if (best < 0) return [];
  const queue = [best],
    parent = new Map([[best, -1]]);
  cost = Infinity;
  for (let i = 0; i < queue.length; i++) {
    const k = queue[i],
      p = nodes[k],
      d = distance(p, to);
    if (d < cost) {
      best = k;
      cost = d;
    }
    // A roaming pet wants the nearest reachable point outside the camera.
    // Keep the regular destination as a fallback for a very wide view.
    if (!reached && d < 0.38 && clear(p, to, other)) break;
    if (reached?.(p)) {
      best = k;
      break;
    }
    for (const j of neighbors[k]) {
      if (parent.has(j)) continue;
      if (
        other &&
        Math.abs(p[0] - other[0]) < 1.5 &&
        Math.abs(p[1] - other[1]) < 1.5 &&
        !clear(p, nodes[j], other)
      )
        continue;
      parent.set(j, k);
      queue.push(j);
    }
  }
  const path: Point[] = [];
  if ((!reached || !reached(nodes[best])) && clear(nodes[best], to, other)) path.push(to);
  for (let i = best; i !== -1; i = parent.get(i)!) path.push(nodes[i]);
  const result: Point[] = [];
  while (path.length) {
    const i = path.findIndex((n) => clear(result.at(-1) ?? from, n, other));
    if (i < 0) break;
    result.push(path[i]);
    path.splice(i);
  }
  return result;
}

// For a conversation the destination is the near side of a person, not a fixed
// waypoint behind them. Only visit obstacle corners when the direct path is blocked.
const corners: Point[] = [];
for (const [x, z, w, d] of blocks) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const p: Point = [x + i * (w + margin + 0.01), z + j * (d + margin + 0.01)];
      if (walkable(p)) corners.push(p);
    }
}
const edges = new Map<Point, Point[]>();
function visibleCorners(p: Point) {
  if (!edges.has(p))
    edges.set(
      p,
      corners.filter((q) => q !== p && clear(p, q)),
    );
  return edges.get(p)!;
}
// A guide can pass a person in a narrow aisle that the half-metre grid misses.
// Inscribe the clearance circle in a 16-sided ring, checking every chord below.
// These temporary points never enter the cache of fixed scenery corners.
function shortestPath(from: Point, to: Point, other?: Point): Point[] {
  if (clear(from, to, other)) return [to];
  if (!walkable(to, other)) return [];
  const ring: Point[] = [];
  if (other) {
    const r = (spacing + 0.01) / Math.cos(Math.PI / 16);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const q: Point = [other[0] + r * Math.sin(a), other[1] + r * Math.cos(a)];
      if (walkable(q)) ring.push(q);
    }
  }
  const open = new Set([from]);
  const length = new Map([[from, 0]]);
  const prev = new Map<Point, Point>();
  while (open.size) {
    let p: Point,
      best = Infinity;
    for (const q of open) {
      const cost = length.get(q)! + distance(q, to);
      if (cost < best) {
        best = cost;
        p = q;
      }
    }
    open.delete(p);
    if (clear(p, to, other)) {
      const path: Point[] = [to];
      for (let q = p; q !== from; q = prev.get(q)!) path.unshift(q);
      return path;
    }
    const dynamic = p === from || ring.includes(p);
    const choices = dynamic ? corners : visibleCorners(p);
    for (const q of choices.concat(ring)) {
      const total = length.get(p)! + distance(p, q);
      if (total >= (length.get(q) ?? Infinity)) continue;
      if ((dynamic || other) && !clear(p, q, other)) continue;
      prev.set(q, p);
      length.set(q, total);
      open.add(q);
    }
  }
  return [];
}

export function guideRoute(from: Point, to: Point, other?: Point): Point[] {
  const direct = shortestPath(from, to, other);
  return direct.length ? direct : route(from, to, other);
}

export function routeToJack(from: Point, jack: Point): Point[] {
  if (distance(from, jack) <= 1.9 && clear(from, jack)) return [];
  const path = shortestPath(from, jack);
  if (!path.length) return route(from, jack, jack);
  const p = path.at(-2) ?? from,
    d = distance(p, jack);
  path.pop();
  if (d > 1.35) path.push([jack[0] + ((p[0] - jack[0]) * 1.35) / d, jack[1] + ((p[1] - jack[1]) * 1.35) / d]);
  return path.every((q, i) => clear(path[i - 1] ?? from, q, jack)) ? path : route(from, jack, jack);
}

// Keep the guide on a parallel lane along the back wall. In particular, don't
// swap sides between AMR and AI PC or park in the visitor's line of travel.
export function guideSpot(id: Stop, goal: Point, visitor: Point): Point | undefined {
  const [x, z] = goal;
  const spots: Point[] = [];
  if (id === 'babyflow') spots.push(bedside);
  // Keep the strip right along the plinth clear for lateral movement. The
  // visitor can slide to either edge without colliding with the guide.
  if (isProject(id) && z < byId(id).target[1] + plinthDepth + margin + spacing) {
    const lane = z + spacing + 0.18;
    spots.push([x - 1.45, lane], [x + 1.45, lane]);
  }
  if (id === 'amr-robot' || id === 'ai-pc' || id === 'drone') {
    const lane = Math.max(-6.62, z - 1.27);
    spots.push([x - 1.4, lane], [x + 1.4, lane]);
  }
  if (id === 'moldmage') spots.push([x - 1.52, z - 1.02]);
  if (id === 'angleasy') spots.push([x - 1.33, z - 0.86], [x + 1.42, z - 0.97]);
  if (id === 'esg-board-game') {
    // The display divides two narrow approaches. Stand on the far side
    // so that an arriving visitor can use the closest opening.
    if (visitor[0] > x + 1) spots.push([x - 1.52, z - 0.26]);
    spots.push([x + 1.39, z - 0.77]);
  }
  const offset = id === 'cafe' ? -1.1 : 1.52;
  const depth = id === 'cafe' ? 0 : -0.26;
  spots.push(
    [x + offset, z + depth],
    [x - offset, z + depth],
    [x + 1.55, z + 0.54],
    [x - 1.55, z + 0.54],
    [x, z + 1.3],
    [x, z - 1.3],
  );
  return spots.find((p) => walkable(p, visitor) && clear(goal, p));
}

type Walker = { pos: Point; dir: number; look: number; path: Point[]; moved: number };
// Give the visitor priority along the next walkable segment. Step into a
// clear pocket without consuming Jack's own waypoints, then resume the tour.
export function yieldToVisitor(host: Walker, visitor: Point, target: Point, dt: number, speed: number) {
  const length = distance(visitor, target);
  if (length < 0.01 || distance(visitor, host.pos) > 3.65) return false;
  const ux = (target[0] - visitor[0]) / length,
    uz = (target[1] - visitor[1]) / length;
  const x = host.pos[0] - visitor[0],
    z = host.pos[1] - visitor[1];
  const ahead = x * ux + z * uz,
    side = z * ux - x * uz;
  const horizon = Math.min(2.85, length);
  if (ahead < -0.03 || ahead > horizon + spacing) return false;
  const next = host.path[0];
  if (next) {
    const dx = next[0] - host.pos[0],
      dz = next[1] - host.pos[1];
    const distanceToTurn = Math.max(Math.hypot(dx, dz), 0.01);
    const stride = Math.min(1, (speed * dt) / distanceToTurn);
    const forward = dx * ux + dz * uz;
    const nextSide = Math.abs(side + stride * (dz * ux - dx * uz));
    // When heading for the same corner Jack runs ahead. A sidestep here
    // would move him off the path and into the visitor's line on the next turn.
    if (
      speed >= 6 &&
      forward > 0.75 * distanceToTurn &&
      (ahead > 1.18 || Math.cos(host.dir - Math.atan2(dx, dz)) > 0.6)
    )
      return false;
    if (nextSide > Math.abs(side) + 0.01 && forward >= 0) return false;
    // Don't walk back into the visitor's lane while they are passing.
    if (Math.abs(side) >= 1.02 && nextSide < 1.02) {
      host.look = Math.atan2(-x, -z);
      return true;
    }
  }
  if (Math.hypot(side, Math.max(0, ahead - horizon)) >= 1.02) return false;
  const preferred = side < 0 ? -1 : 1;
  function stepAside(dx: number, dz: number, speed: number) {
    const pocket: Point = [host.pos[0] + dx, host.pos[1] + dz];
    if (!clear(host.pos, pocket, visitor)) return false;
    const d = Math.hypot(dx, dz);
    if (d < 0.001) {
      host.look = Math.atan2(-x, -z);
      return true;
    }
    const step = Math.min(d, dt * speed);
    host.pos = [host.pos[0] + (dx * step) / d, host.pos[1] + (dz * step) / d];
    host.moved = step;
    host.look = Math.atan2(dx, dz);
    return true;
  }
  // The aisle behind Information is too narrow for a full stride.
  for (const width of [1.13, spacing + 0.01]) {
    for (const sign of [preferred, -preferred]) {
      const across = width * sign - side;
      for (const along of [0, 0.63, -0.63, 1.16]) {
        if (stepAside(ux * along - uz * across, uz * along + ux * across, 4.6)) return true;
      }
    }
  }
  // Single-file sections: keep walking ahead until there is room to pass.
  return stepAside(ux * 0.48, uz * 0.48, 6.1);
}

export function advancePath(
  p: Walker,
  other: Walker,
  dt: number,
  speed: number,
  guiding: boolean,
  waitingForJack = false,
) {
  const target = p.path[0],
    dist = distance(target, p.pos);
  if (dist < 0.02 && walkable(target, other.pos)) {
    p.pos = target;
    p.path.shift();
    return;
  }
  p.look = Math.atan2(target[0] - p.pos[0], target[1] - p.pos[1]);
  const d = Math.min(dist, dt * speed * Math.max(0, Math.cos(p.look - p.dir)));
  const next: Point = [p.pos[0] + d * Math.sin(p.look), p.pos[1] + d * Math.cos(p.look)];
  if (!clear(p.pos, next, other.pos)) {
    if (waitingForJack) return;
    // At a shared corner, let the walker ahead clear it instead of
    // diverting the other person around a building for a one-frame block.
    if (guiding && other.path.length) {
      const front = other.path[0];
      const dx = other.pos[0] - p.pos[0],
        dz = other.pos[1] - p.pos[1];
      if ((front[0] - other.pos[0]) * dx + (front[1] - other.pos[1]) * dz >= 0) return;
    }
    p.path = (guiding ? guideRoute : route)(p.pos, p.path.at(-1), other.pos);
    return;
  }
  p.pos = next;
  p.moved = d;
  if (dist <= d + 0.001) p.path.shift();
}
