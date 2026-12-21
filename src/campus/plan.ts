import { byId, gateZ, homes, walkEnd, type Pet, type Point, type Stop } from './navigation';

// The illustrated plan expands the smaller booths for readable touch targets.
// Register each aisle to its own landmarks, then interpolate between aisles.
export const mapHelpMs = 2500;
export const pinLocations = {
  babyflow: [11, 16],
  moldmage: [30, 16],
  'amr-robot': [52, 16],
  'ai-pc': [70, 16],
  drone: [88, 16],
  'esg-board-game': [62, 36],
  angleasy: [12, 50],
  studio: [31, 50],
  media: [50, 50],
  bike: [41, 36],
  bar: [87, 36],
  cafe: [87, 53],
  bench: [11, 73],
  booth: [29, 73],
  card: [46, 73],
  collection: [66, 73],
  terrace: [85, 73],
  dog: [34, 91],
  cat: [70, 91],
} satisfies Partial<Record<Stop | Pet, Point>>;
function anchor(id: keyof typeof pinLocations & Stop): Point {
  return [byId(id).target[0], pinLocations[id][0]];
}
const lab: Point[] = [
  [-13, 3],
  anchor('babyflow'),
  anchor('moldmage'),
  anchor('bike'),
  anchor('amr-robot'),
  anchor('ai-pc'),
  anchor('drone'),
  [13, 97],
];
const middle: Point[] = [
  [-13, 3],
  anchor('angleasy'),
  anchor('studio'),
  anchor('media'),
  [0, 54],
  anchor('esg-board-game'),
  anchor('cafe'),
  [13, 97],
];
const plaza: Point[] = [
  [-13, 3],
  anchor('bench'),
  anchor('booth'),
  anchor('card'),
  [0, 54.4],
  [4.3, 61],
  anchor('collection'),
  anchor('terrace'),
  [13, 97],
];
// The two homes are in the gardens either side of the arch. The visitor
// stops on the paving just in front of each one, clear of the icon.
const gardens: Point[] = [
  [-13, 3],
  [homes.dog.at[0], pinLocations.dog[0]],
  [homes.dog.approach[0], 41],
  [0, 54.4],
  [homes.cat.approach[0], 63],
  [homes.cat.at[0], pinLocations.cat[0]],
  [13, 97],
];
const depth: Point[] = [
  [-8.55, 13],
  [-8, 16],
  [-5.65, 28],
  [-3.4, 36],
  [-1.1, 43],
  [1.4, 50],
  [2, 52],
  [3.45, 56],
  [4.1, 62],
  [5, 65],
  [5.63, 67],
  [6.8, 73],
  [7.3, 74],
  [8.3, 78],
  [9.7, 82],
  [homes.dog.at[1], pinLocations.dog[1]],
  [gateZ, 94],
  [walkEnd, 97],
];
function interpolate(v: number, anchors: Point[]) {
  if (v <= anchors[0][0]) return anchors[0][1];
  for (let i = 1; i < anchors.length; i++) {
    const [end, b] = anchors[i];
    if (v > end) continue;
    const [start, a] = anchors[i - 1];
    return a + ((b - a) * (v - start)) / (end - start);
  }
  return anchors.at(-1)[1];
}
export function mapPoint(x: number, z: number): Point {
  // Keep the rack and the rider's stop aligned even when adding landmarks
  // to the next aisle changes the local horizontal scale.
  const column = interpolate(z, [
    [-8, interpolate(x, lab)],
    [byId('bike').at[1], interpolate(x, lab)],
    [1.4, interpolate(x, middle)],
    [3.45, interpolate(x, middle)],
    [6.8, interpolate(x, plaza)],
    [7.3, interpolate(x, plaza)],
    [9.7, interpolate(x, gardens)],
  ]);
  // The bicycle pin sits in its own row below the five gallery buttons.
  // Warp only the central lane and blend back into the normal scale at
  // either side, so the visitor marker never jumps between rows.
  const lane = Math.min(1, Math.max(0, (9 - Math.abs(column - pinLocations.bike[0])) / 5.5));
  const y = interpolate(z, depth);
  if (!lane || z >= 1.4) return [column, y];
  const bike = byId('bike');
  const centreY = interpolate(z, [
    [-8.55, 30],
    [bike.target[1], pinLocations.bike[1]],
    [bike.at[1], 46],
    [1.4, 50],
  ]);
  return [column, y + lane * (centreY - y)];
}
