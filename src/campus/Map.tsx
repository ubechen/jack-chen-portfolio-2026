import { useLayoutEffect, useRef } from 'react';
import { mapPoint, pinLocations } from './plan';
import {
  Home,
  Mountain,
  Baby,
  Bot,
  Laptop,
  Gamepad2,
  MonitorPlay,
  CarFront,
  Blocks,
  ScanLine,
  createLucideIcon,
  TreeDeciduous,
  Coffee,
  Armchair,
  Bike,
  LampDesk,
  Camera,
  Contact,
  Check,
  type LucideIcon,
} from 'lucide-react';
import { byId, homes, isProject, type Pet, type Point, type Stop } from './navigation';

// Overhead silhouette matching the four-rotor model on display.
const Drone = createLucideIcon('Drone', [
  ['circle', { cx: '5.25', cy: '5.25', r: '3.55', key: 'nw' }],
  ['circle', { cx: '18.75', cy: '5.25', r: '3.55', key: 'ne' }],
  ['circle', { cx: '5.25', cy: '18.75', r: '3.55', key: 'sw' }],
  ['circle', { cx: '18.75', cy: '18.75', r: '3.55', key: 'se' }],
  ['path', { d: 'M5.25 5.25l5.3 5.3m2.9 2.9 5.3 5.3m0-13.5-5.3 5.3m-2.9 2.9-5.3 5.3', key: 'arms' }],
  ['rect', { x: '10', y: '9', width: '4', height: '6', rx: '1.6', fill: 'currentColor', key: 'body' }],
]);

const Stool = createLucideIcon('Stool', [
  ['rect', { x: '4', y: '3', width: '16', height: '4', rx: '2', key: 'seat' }],
  ['path', { d: 'M8 7 5 21M16 7l3 14M7 15h10', key: 'legs' }],
]);
const Kennel = createLucideIcon('Kennel', [
  ['path', { d: 'M2 10 12 2l10 8M4 9v12h5v-5a3 3 0 0 1 6 0v5h5V9', key: 'house' }],
  ['circle', { cx: '12', cy: '8.5', r: '1.3', fill: 'currentColor', key: 'badge' }],
]);
const CatBed = createLucideIcon('CatBed', [
  ['path', { d: 'M5 14V4l4.5 3a9 9 0 0 1 5 0L19 4v10M8 11l1 1 1-1m4 0 1 1 1-1', key: 'cat' }],
  ['path', { d: 'M2 14q10 3 20 0l-1 4q-1 3-9 3t-9-3Z', key: 'basket' }],
]);
const pins: [keyof typeof pinLocations, string, LucideIcon][] = [
  ['babyflow', 'BabyFlow', Baby],
  ['moldmage', 'MoldMage', Blocks],
  ['amr-robot', 'AMR', Bot],
  ['ai-pc', 'AI PC', Laptop],
  ['drone', 'Drone', Drone],
  ['esg-board-game', 'Wi-Thrive', Gamepad2],
  ['angleasy', 'Angleasy', ScanLine],
  ['media', 'Play Lab', MonitorPlay],
  ['collection', '模型櫃', CarFront],
  ['studio', '工作室', LampDesk],
  ['bike', '腳踏車', Bike],
  ['bar', '吧台椅', Stool],
  ['cafe', '咖啡庭院', Coffee],
  ['bench', '長椅', Armchair],
  ['booth', '拍貼機', Camera],
  ['card', '名片', Contact],
  ['terrace', '庭院座椅', Armchair],
  ['dog', homes.dog.name, Kennel],
  ['cat', homes.cat.name, CatBed],
];

// Find the closest open spot for the label without shifting the location dot.
// Measure when the map opens, fonts settle or the viewport changes.
function VisitorMarker({ position }: { position: Point }) {
  const ref = useRef<HTMLDivElement>(null);
  const [x, y] = mapPoint(...position);
  useLayoutEffect(() => {
    const marker = ref.current;
    const map = marker.parentElement;
    const label = marker.querySelector('span');
    const buttons = Array.from(map.querySelectorAll('button'));
    function place() {
      const rect = map.getBoundingClientRect();
      const px = (rect.width * x) / 100,
        py = (rect.height * y) / 100;
      // Reserve the full bounce above the label, including at narrow map edges.
      const lift = 8;
      const w = label.offsetWidth,
        h = label.offsetHeight + lift;
      const blocks = buttons.map((b) => {
        const r = b.getBoundingClientRect();
        return {
          x: r.left - rect.left - 3,
          y: r.top - rect.top - 3,
          right: r.right - rect.left + 3,
          bottom: r.bottom - rect.top + 3,
        };
      });
      let score = Infinity,
        dx = 0,
        dy = 0;
      const gap = 15;
      const clamp = (n: number, max: number) => Math.min(max - 5, Math.max(5, n));
      const lefts = [
        px - w / 2,
        px + gap,
        px - w - gap,
        px - w / 2 - 18,
        px - w / 2 + 18,
        ...blocks.flatMap((b) => [b.x - w, b.right]),
      ];
      for (const top of [py - h - gap, py + gap, py - h / 2, ...blocks.flatMap((b) => [b.y - h, b.bottom])]) {
        const t = clamp(top, rect.height - h);
        for (const left of lefts) {
          const l = clamp(left, rect.width - w);
          const u = l + w / 2 - px,
            v = t + h / 2 - py;
          if (Math.abs(u) < w / 2 + 10 && Math.abs(v) < h / 2 + 10) continue;
          const distance = Math.hypot(u, v);
          if (
            distance >= score ||
            blocks.some((b) => l < b.right && l + w > b.x && t < b.bottom && t + h > b.y)
          )
            continue;
          // Prefer a clear leader. If the guest sits right on a pin, minimise
          // the part crossing that pin rather than moving the location dot.
          let cost = distance;
          for (let d = 9; d < distance - h / 2 && cost < score; d += 3) {
            const sx = px + (u * d) / distance,
              sy = py + (v * d) / distance;
            if (blocks.some((b) => sx > b.x && sx < b.right && sy > b.y && sy < b.bottom)) cost += 18;
          }
          if (cost >= score) continue;
          score = cost;
          dx = u;
          dy = v + lift / 2;
        }
      }
      marker.style.setProperty('--label-x', dx + 'px');
      marker.style.setProperty('--label-y', dy + 'px');
      marker.style.setProperty('--leader', Math.hypot(dx, dy) + 'px');
      marker.style.setProperty('--bearing', Math.atan2(dy, dx) + 'rad');
    }
    place();
    const observer = new ResizeObserver(place);
    for (const element of [map, label, ...buttons]) observer.observe(element);
    return () => observer.disconnect();
  }, [x, y]);
  return (
    <div
      className="cp-here"
      ref={ref}
      role="img"
      aria-label="你在這裡 · You are here"
      style={{ left: x + '%', top: y + '%' }}
    >
      <i aria-hidden="true" />
      <span lang="en">You are here</span>
    </div>
  );
}

export function CampusMap({
  go,
  stamps,
  position,
  near,
  home,
}: {
  go: (id: Stop | Pet | 'overlook') => void;
  stamps: string[];
  position: Point;
  near?: Stop | Pet;
  home: () => void;
}) {
  return (
    <div className="cp-map">
      <svg className="cp-plan" viewBox="0 0 640 440" preserveAspectRatio="none" aria-hidden>
        <rect width="640" height="440" fill="#dcead2" />
        <path
          d="M0 126H640V194H0ZM0 261H640V315H0ZM230 13H304V277H230ZM310 220H386V440H310Z"
          fill="#fff9eb"
        />
        <path
          d="M348 440V286H269V160H30M269 160H607M269 286H38M348 286H605"
          fill="none"
          stroke="#e8bd68"
          strokeWidth="3"
          strokeDasharray="7 7"
        />
        {[
          [15, 17, 224, 101],
          [267, 17, 357, 101],
          [16, 177, 225, 88],
          [486, 128, 132, 138],
          [20, 302, 195, 66],
          [465, 306, 138, 65],
        ].map(([x, y, w, h]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#fff7e5"
            stroke="#dcc9a2"
            strokeWidth="3"
            rx="12"
          />
        ))}
        {[
          [149, 393],
          [159, 409],
          [393, 387],
          [310, 213],
          [119, 144],
          [462, 140],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="13" fill="#97c29a" />
        ))}
      </svg>
      <TreeDeciduous className="cp-map-tree" />
      {pins.map(([id, name, Icon]) => {
        const [x, y] = pinLocations[id];
        const project = id !== 'dog' && id !== 'cat' && isProject(id);
        const kind = project
          ? 'project'
          : ['bench', 'bike', 'terrace', 'bar'].includes(id)
            ? 'seat'
            : 'place';
        return (
          <button
            key={id}
            className="cp-pin"
            data-station={id}
            data-kind={kind}
            title={id === 'studio' ? 'Jack 工作室 · 認識 Jack、免費資源與產品諮詢' : undefined}
            aria-label={project ? byId(id).name : name}
            aria-current={near === id ? 'location' : undefined}
            style={{ left: x + '%', top: y + '%' }}
            onClick={() => go(id)}
          >
            <i>
              <Icon />
              {stamps.includes(id) && <Check aria-label="已參觀" />}
            </i>
            <span>{name}</span>
          </button>
        );
      })}
      <VisitorMarker position={position} />
      <button className="cp-map-home" onClick={home}>
        <Home />
        入口
      </button>
      <button className="cp-map-overlook" data-station="overlook" onClick={() => go('overlook')}>
        <Mountain />
        城市觀景台
      </button>
    </div>
  );
}
