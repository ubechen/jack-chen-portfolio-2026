import * as T from 'three';
import { timeLabel } from './lighting';

// One shared, two-sided LCD. The sky's preview time never reaches this dial.
export function deskClock() {
  const panel = document.createElement('canvas');
  panel.width = 576;
  panel.height = 356;
  const c = panel.getContext('2d')!;
  const texture = new T.CanvasTexture(panel);
  const monthDay = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const segments = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
  function bar(x: number, y: number, vertical = false) {
    c.save();
    c.translate(x, y);
    if (vertical) c.rotate(Math.PI / 2);
    c.beginPath();
    c.moveTo(-36, 0);
    for (const [u, v] of [
      [-26, -12],
      [26, -12],
      [36, 0],
      [26, 12],
      [-26, 12],
    ])
      c.lineTo(u, v);
    c.fill();
    c.restore();
  }
  function digit(n: number, x: number) {
    const lit = segments[n];
    if (lit.includes('a')) bar(x, 65);
    if (lit.includes('b')) bar(x + 41, 106, true);
    if (lit.includes('c')) bar(x + 41, 188, true);
    if (lit.includes('d')) bar(x, 229);
    if (lit.includes('e')) bar(x - 41, 188, true);
    if (lit.includes('f')) bar(x - 41, 106, true);
    if (lit.includes('g')) bar(x, 147);
  }
  let lastMinute = -1;
  function refresh(force = false) {
    const now = Date.now();
    const minute = Math.floor(now / 60000);
    if (!force && lastMinute === minute) return;
    lastMinute = minute;
    const date = new Date(now);
    const label = timeLabel(date.getHours() * 60 + date.getMinutes());
    texture.name = label;
    c.clearRect(0, 0, 576, 356);
    c.fillStyle = 'rgba(235,248,251,0.64)';
    c.fillRect(0, 0, 576, 356);
    c.fillStyle = '#081e38';
    [0, 1, 3, 4].forEach((i, k) => digit(Number(label[i]), [91, 211, 365, 485][k]));
    for (const y of [108, 186]) {
      c.beginPath();
      c.arc(288, y, 12, 0, Math.PI * 2);
      c.fill();
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 58px Arial, sans-serif';
    const calendar = monthDay.format(date) + '  ·  ' + weekday.format(date);
    c.fillText(calendar.toUpperCase(), 288, 298, 490);
    texture.needsUpdate = true;
  }
  refresh();
  return { texture, refresh };
}
