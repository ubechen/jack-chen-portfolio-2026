import { CatmullRomCurve3, Vector3, MathUtils } from 'three';
import { byId, rackYaw, type Point, type Stop } from './navigation';
import { roadBike } from '../components/exhibit/jack-props';
import { cycleFit } from './rider';
import spec from './campus.json';

const stand = byId('bike').target;
const rollout: Point = [stand[0] + Math.sin(rackYaw) * 1.4, stand[1] + Math.cos(rackYaw) * 1.4];
function course(points: Point[], seconds: number) {
  const path = new CatmullRomCurve3([stand, rollout, ...points].map(([x, z]) => new Vector3(x, 0, z)));
  path.arcLengthDivisions = (path.points.length - 1) * 24;
  return { path, length: path.getLength(), seconds };
}
export const courses = {
  // A scenic circuit. The café and studio aisles are connected only via
  // the central plaza. Use separate lanes for the outward and return legs.
  loop: course(
    [
      [2.37, -5.74],
      [3.7, -5.66],
      [7.5, -5.65],
      [10.73, -5.52],
      [11.33, -4.16],
      [10.3, -2.56],
      [8.24, -2.28],
      [5.75, -1.74],
      [3.36, -1.87],
      [1.3, -1.39],
      [0.32, -0.51],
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
      [-10.83, 3.58],
      // Round the west end of the bench to ride past the *fronts* of
      // the photo booth and reception, then turn north into the lab aisle.
      [-11.85, 4.53],
      [-12.77, 5.61],
      [-12.76, 7.62],
      [-12.12, 8.77],
      [-10.46, 9.08],
      [-7.95, 9.2],
      [-5.94, 9.45],
      [-4.3, 9.52],
      [-2.61, 9.21],
      [-1.88, 8.05],
      [-1.83, 6.43],
      [-2.25, 5.2],
      [-3.53, 3.6],
      [-3.66, 0.54],
      [-4.02, -1.39],
      [-6.3, -2.32],
      [-9.9, -2.66],
      [-11.16, -3.81],
      [-10.6, -5.46],
      [-8.63, -5.78],
      [-6.2, -5.73],
      [-3.25, -5.74],
      [-1.5, -6.23],
      stand,
    ],
    spec.bikeTourSeconds,
  ),
  // Start with the front wheel pointing down the aisle, pass the gallery,
  // circle by the studio, and approach the rack again from the lab.
  leisure: course(
    [
      [2.37, -5.74],
      [5.3, -5.66],
      [7.47, -5.48],
      [8.61, -4.48],
      [8.61, -3.52],
      [7.8, -2.32],
      [6.48, -1.92],
      [4.25, -1.92],
      [2.05, -1.64],
      [0.48, -0.44],
      [0.24, 1.76],
      [0.24, 3.8],
      [-1.28, 5.26],
      [-3.42, 5.01],
      [-4.34, 3.53],
      [-3.52, 1.48],
      [-3.65, -1.51],
      [-5.58, -3.54],
      [-5.65, -4.96],
      [-4.65, -5.7],
      [-2.92, -5.75],
      [-1.5, -6.23],
      stand,
    ],
    14.5,
  ),
  cafe: course(
    [
      [1.6, -5.75],
      [1.68, -4.24],
      [0.45, -1.6],
      [0.15, 1.55],
      [0.68, 3.6],
      [2.42, 4.29],
      [4.5, 4.07],
      [7.35, 3.83],
      byId('cafe').at,
    ],
    7.6,
  ),
};
export type Trip = 'loop' | 'cafe';
// Narration and speed share the same path anchors. Between stops the bike
// accelerates, then coasts along each display long enough to read its caption.
export type RideNote = { at: number; title: string; text: string; exhibit?: Stop };
export const rideNotes: RideNote[] = [
  { at: 0, title: 'Wifundity AMR', text: '白色機器人接到任務後，後台怎麼追蹤進度？', exhibit: 'amr-robot' },
  { at: 4, title: 'AI PC', text: '看看雙螢幕筆電，創作時你會怎麼分配畫面？', exhibit: 'ai-pc' },
  { at: 7.4, title: 'Drone System', text: '飛手透過下方的地面控制站掌握飛行資訊。', exhibit: 'drone' },
  {
    at: 11.1,
    title: 'Wi-Thrive',
    text: '《緯你同行》把 ESG 議題變成桌遊裡的決策。',
    exhibit: 'esg-board-game',
  },
  { at: 15.2, title: '中央廣場', text: '穿過林蔭小徑，下一站是咖啡庭院。' },
  { at: 19, title: '咖啡庭院', text: '桌邊有我的模型車收藏。下車後來喝一杯吧！', exhibit: 'cafe' },
  { at: 23.5, title: 'Play Lab', text: '看見街機了嗎？來玩《極速天際》，選一台車跟我比兩圈！', exhibit: 'media' },
  { at: 27.5, title: 'Jack 工作室', text: '工作室裡可以認識我的專長和求職方向。', exhibit: 'studio' },
  { at: 30.7, title: 'Angleasy', text: '這對穿戴式感測器，能記錄抬腿的角度。', exhibit: 'angleasy' },
  { at: 34.4, title: '休息長椅', text: '繞過長椅，接下來會看到拍貼機和資訊台。', exhibit: 'bench' },
  { at: 37.8, title: '拍貼機', text: '選個背景，和 Jack 合照，把參觀印章印在明信片上。', exhibit: 'booth' },
  { at: 41.3, title: '資訊台', text: '找黃色的 i 球燈，這裡可以下載我的名片、寄信給我。', exhibit: 'card' },
  { at: 45.8, title: 'AI 實驗室', text: '沿著小路往裡騎，接下來是育兒紀錄和模具報價兩個題目。' },
  { at: 49.5, title: 'BabyFlow', text: '換人照顧寶寶時，可以先看今天的照護摘要。', exhibit: 'babyflow' },
  {
    at: 53.4,
    title: 'MoldMage',
    text: '報價前，團隊在這裡整理圖面、遮蔽資料和核對註記。',
    exhibit: 'moldmage',
  },
  { at: 57.3, title: '回到停車處', text: '謝謝一起騎車！打開園區導覽，挑一站細看吧。' },
];
const lengths = courses.loop.path.getLengths();
const timing = [
  [0, 0],
  [2.4, 3],
  [5.7, 4],
  [9, 5],
  [13.1, 9],
  [16.5, 13],
  [20.9, 17],
  [25.8, 24],
  [29.1, 26],
  [32.4, 27],
  [36.1, 32], // bench
  [39.5, 33], // booth
  [43.1, 35], // reception
  [48.1, 42],
  [51.6, 46],
  [55.2, 48],
  [courses.loop.seconds, 51],
].map(([time, index]) => ({ time, u: lengths[index * 24] / courses.loop.length, speed: 0 }));
// Monotone cubic interpolation. Zero end speeds keep both wheels still at the rack.
for (let i = 1; i < timing.length - 1; i++) {
  const prev = timing[i - 1],
    stop = timing[i],
    next = timing[i + 1];
  stop.speed =
    2 / ((stop.time - prev.time) / (stop.u - prev.u) + (next.time - stop.time) / (next.u - stop.u));
}
function scenicPosition(time: number) {
  const i = timing.findIndex((k) => k.time > time);
  if (i < 0) return 1;
  if (!i) return 0;
  const a = timing[i - 1],
    b = timing[i];
  const span = b.time - a.time,
    t = (time - a.time) / span;
  return (
    MathUtils.lerp(a.u, b.u, t * t * (3 - 2 * t)) + t * (1 - t) * span * ((1 - t) * a.speed - t * b.speed)
  );
}
export function cycleMotion() {
  const position = new Vector3(),
    tangent = new Vector3();
  return {
    position,
    tangent,
    yaw: 0,
    roll: 0,
    sample(id: keyof typeof courses, seconds: number) {
      const route = courses[id];
      // Arc length pacing: ease off the rack and brake only near the destination.
      const t = MathUtils.clamp(seconds / route.seconds, 0, 1);
      const ramp = 0.75 / route.seconds;
      const u =
        id === 'loop'
          ? scenicPosition(seconds)
          : (t < ramp
              ? (t * t) / (2 * ramp)
              : t > 1 - ramp
                ? 1 - ramp - (1 - t) ** 2 / (2 * ramp)
                : t - ramp / 2) /
            (1 - ramp);
      route.path.getPointAt(u, position);
      route.path.getTangentAt(u, tangent);
      this.yaw = Math.atan2(tangent.x, tangent.z);
      this.roll = (u * route.length) / (roadBike.wheelRadius * cycleFit.scale);
    },
  };
}
