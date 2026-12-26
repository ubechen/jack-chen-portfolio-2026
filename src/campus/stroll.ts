import * as T from 'three';
import type { Rig } from './actor';
import type { RideNote } from './cycling';
import { armSolver } from './reach';
import { strollerSpot } from './navigation';
import spec from './campus.json';

const { smoothstep, lerp, clamp } = T.MathUtils;
const seconds = spec.bikeTourSeconds;
const approach = 4.1;
const departure = seconds - approach;

// Follow the axle along the aisles. The visitor trails the handle, including
// around turns, so the front wheels never swing out into the flower beds.
export const promenade = new T.CatmullRomCurve3(
  [
    strollerSpot,
    [-1.926, -8.545],
    [-2.133, -7.79],
    [-2.15, -6.95],
    [-1.89, -5.55],
    [-0.55, -3.91],
    [0.2, -2.49],
    [0.24, 1.89],
    [1.16, 3.61],
    [3.9, 3.86],
    [6.66, 3.72],
    [9.37, 3.87],
    [10.43, 4.5],
    [10.03, 5.14],
    [8.71, 5.55],
    [6.53, 5.72],
    [4.38, 5.54],
    [0.47, 4.6],
    [-1.76, 3.43],
    [-4.2, 3.32],
    [-7.8, 3.58],
    [-10.21, 3.34],
    [-11.12, 4.12],
    [-10.27, 4.8],
    [-6, 4.33],
    [-4.26, 4.24],
    [-3.66, 1.5],
    [-3.66, -1.52],
    [-3.92, -3.4],
    [-3.54, -4.67],
    [-2.21, -6.46],
    [-2.155, -7.68],
    strollerSpot,
  ].map(([x, z]) => new T.Vector3(x, 0, z)),
);
promenade.arcLengthDivisions = 900;
// Account for the larger arc of the person on the outside of each turn.
const divisions = 900;
function paceTable() {
  const costs = [0],
    previous = new T.Vector3(),
    foot = new T.Vector3(),
    last = new T.Vector3();
  for (let i = 0; i <= divisions; i++) {
    const p = promenade.getPoint(i / divisions);
    foot.copy(p).addScaledVector(promenade.getTangent(i / divisions), -0.97);
    if (i) costs.push(costs[i - 1] + Math.max(foot.distanceTo(previous), p.distanceTo(last)));
    previous.copy(foot);
    last.copy(p);
  }
  return costs.map((n) => n / costs[divisions]);
}
const pace = paceTable();
function parameter(u: number) {
  let lo = 0,
    hi = divisions;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (pace[mid] < u) lo = mid;
    else hi = mid;
  }
  return (lo + (u - pace[lo]) / (pace[hi] - pace[lo])) / divisions;
}
// Anchor the narration to the route even if the tour duration changes.
const stops: [number, string, string, RideNote['exhibit']?][] = [
  [0, '親子散步', '一起推著寶寶逛一圈，沿路看看園區裡的作品。'],
  [5, '中央步道', '走過兩座展廳之間的小徑，前方就是廣場。'],
  [7, 'Play Lab', '廣場旁的賽車機台，藏著以園區為靈感的賽道。', 'media'],
  [9, '咖啡庭院', '經過花圃，就能聞到咖啡香。散步後也能來這裡休息。', 'cafe'],
  [12, '模型車櫃', '找找陽傘旁的玻璃櫃，裡面是我的模型車收藏。', 'collection'],
  [16, '園區入口', '從這裡往拱門看，能看到導覽圖和資訊台。', 'directory'],
  [19, 'Jack 工作室', '想了解我的工作方法，可以到工作室坐坐。', 'studio'],
  [21, 'Angleasy', '運動時，怎麼知道自己的動作是否到位？', 'angleasy'],
  [24, '拍貼機', '回程會經過拍貼機，別忘了來留張紀念照。', 'booth'],
  [26, '回到展廳', '沿著步道回到後方，左手邊是 AI Lab。', 'moldmage'],
  [30, '散步結束', '謝謝你陪寶寶散步，我們一起把車推回原位。'],
];
export const strollNotes: RideNote[] = stops.map(([index, title, text, exhibit]) => ({
  at: index
    ? approach +
      (departure - approach) * pace[Math.round((divisions * index) / (promenade.points.length - 1))] -
      1
    : 0,
  title,
  text,
  exhibit,
}));

export function strollerTour(pram: T.Group) {
  const origin = pram.position.clone(),
    parked = pram.rotation.y;
  const reach = armSolver(),
    target = new T.Vector3(),
    follow = new T.Vector3(),
    previous = new T.Vector3();
  const tangent = new T.Vector3();
  let grip = 0,
    moving = false;
  function park() {
    pram.position.copy(origin);
    pram.rotation.y = parked;
    moving = false;
    grip = 0;
  }
  function sample(t: number, base: T.Group) {
    const u = parameter(clamp((t - approach) / (departure - approach), 0, 1));
    promenade.getPoint(u, pram.position);
    promenade.getTangent(u, tangent);
    const time = Math.min(t, seconds - t);
    const angle = Math.atan2(tangent.x, tangent.z);
    const delta = angle - parked;
    const yaw = parked + Math.atan2(Math.sin(delta), Math.cos(delta)) * smoothstep(time, 2.25, 3.83);
    pram.rotation.y = yaw;
    tangent.set(Math.sin(yaw), 0, Math.cos(yaw));
    follow.copy(pram.position).addScaledVector(tangent, -0.97);
    if (time < approach) {
      // Pass the end of the bicycle before turning towards the bay.
      const entering = t < approach;
      const originX = base.position.x;
      base.position.lerp(target.set(-1.94, 0, -6.042), smoothstep(time, 0, 1.63));
      base.position.lerp(target.set(-2.16, 0, -8.134), smoothstep(time, 1.37, 2.84));
      if (entering) {
        const swing = smoothstep(time, 2.16, 2.99) * (1 - smoothstep(time, 3.54, 4.09));
        pram.position.x += 0.63 * swing;
        base.position.lerp(target.set(-2.018, 0, -9.52), smoothstep(time, 2.62, 3.61));
      }
      base.position.lerp(follow, smoothstep(time, entering ? 3.37 : 3.57, 4.1));
      const approachYaw = entering ? Math.PI + Math.atan2(originX + 1.94, 1) * 0.65 : 0.93;
      base.rotation.y +=
        Math.atan2(Math.sin(approachYaw - base.rotation.y), Math.cos(approachYaw - base.rotation.y)) *
        smoothstep(time, 0, 0.39);
      const turn = yaw - base.rotation.y;
      base.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * smoothstep(time, 2.91, 4.04);
    } else {
      base.position.copy(follow);
      base.rotation.y = yaw;
    }
    grip = smoothstep(time, 3.76, approach);
    const stride = moving ? base.position.distanceTo(previous) : 0;
    previous.copy(base.position);
    moving = true;
    return stride;
  }
  function hold(rig: Rig) {
    if (!grip || !rig.joints) return;
    for (const side of [-1, 1]) {
      target.set(side * 0.16, 1.111, -0.465);
      rig.group.worldToLocal(pram.localToWorld(target));
      target.z -= 0.068;
      reach(rig.joints.arms[side > 0 ? 1 : 0], target, side, grip, 0);
    }
    rig.joints.head.rotation.x += grip * 0.11;
  }
  return { sample, park, hold, tangent };
}
