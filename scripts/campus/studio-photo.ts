// Offline material bake for the photo booth. Never runs in a visitor's browser.
import * as T from 'three';
import { actor, makeActor, dress } from '../../src/campus/actor';
export async function photograph() {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(720, 476);
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-0.975, 0.975, 0.645, -0.645, 0.05, 12);
  cam.position.set(0, 1.51, 5);
  const jack = await actor(),
    guest = makeActor(true, true);
  dress(guest.group, { style: 'female', palette: 'cream', name: '' });
  const key = new T.DirectionalLight(0xffebd7, 2.1);
  key.position.set(-3, 5, 4);
  const rim = new T.DirectionalLight(0xffdfa0, 2.2);
  rim.position.set(3, 4, -3);
  scene.add(new T.HemisphereLight(0xfff9ef, 0xffe3db, 1.9), key, rim, jack.group, guest.group);
  jack.group.position.set(-0.43, 0, 0);
  jack.group.rotation.y = 0.15;
  guest.group.position.set(0.31, -0.04, 0.45);
  guest.group.rotation.y = -0.16;
  jack.emotion?.('happy');
  for (let i = 0; i < 32; i++) {
    jack.animate(0.025, 'idle', 0, 0);
    guest.animate(0.025, 'peace', 0, 0);
  }
  renderer.render(scene, cam);
  const card = document.createElement('canvas');
  card.width = 768;
  card.height = 576;
  const c = card.getContext('2d')!;
  c.fillStyle = '#fffcf3';
  c.fillRect(0, 0, 768, 576);
  const sky = c.createLinearGradient(0, 24, 0, 500);
  sky.addColorStop(0, '#79c7db');
  sky.addColorStop(1, '#b9eada');
  c.fillStyle = sky;
  c.fillRect(24, 24, 720, 476);
  c.fillStyle = '#ffe896';
  c.beginPath();
  c.arc(109, 112, 61, 0, 2 * Math.PI);
  c.fill();
  c.fillStyle = 'white';
  for (const [x, y, r] of [
    [660, 100, 18],
    [425, 70, 13],
    [88, 290, 21],
    [379, 219, 16],
    [636, 178, 10],
  ]) {
    c.beginPath();
    c.moveTo(x, y - r);
    c.lineTo(x + 0.3 * r, y - 0.3 * r);
    c.lineTo(x + r, y);
    c.lineTo(x + 0.3 * r, y + 0.3 * r);
    c.lineTo(x, y + r);
    c.lineTo(x - 0.3 * r, y + 0.3 * r);
    c.lineTo(x - r, y);
    c.lineTo(x - 0.3 * r, y - 0.3 * r);
    c.fill();
  }
  c.drawImage(renderer.domElement, 24, 24);
  c.font = 'bold 34px Arial';
  c.textAlign = 'center';
  c.fillStyle = '#183650';
  c.fillText('JACK  &  YOU', 384, 552);
  c.fillStyle = '#ffbf26';
  c.fillRect(100, 537, 125, 5);
  c.fillRect(543, 537, 125, 5);
  jack.dispose();
  guest.dispose();
  renderer.dispose();
  return card.toDataURL('image/webp', 0.94);
}

// An original design-canvas view combining a wireframe, the case screenshot and handoff notes.
export async function workspace() {
  const app = new Image();
  app.src = '/exhibit/babyflow-app.jpg';
  await app.decode();
  const img = document.createElement('canvas');
  img.width = 960;
  img.height = 540;
  const c = img.getContext('2d')!;
  const navy = '#182b44',
    gray = '#b2bec7',
    coral = '#dc7957',
    blue = '#3776de';
  function block(x: number, y: number, w: number, h: number, color: string, r = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function label(text: string, x: number, y: number, color = navy, size = 16) {
    c.fillStyle = color;
    c.font = 'bold ' + size + 'px Arial';
    c.fillText(text, x, y);
  }
  block(0, 0, 960, 540, '#d8e0e8');
  block(0, 0, 960, 54, navy);
  block(0, 54, 178, 486, 'white');
  block(773, 54, 187, 486, 'white');
  [coral, '#ffc54a', '#48be98'].forEach((color, i) => block(18 + 22 * i, 21, 14, 14, color, 7));
  label('BabyFlow   /   Mobile App', 335, 36, '#f6fafb', 24);
  block(849, 9, 92, 34, blue, 9);
  label('Share', 869, 33, 'white', 19);
  label('Layers', 18, 91, navy, 22);
  label('Design', 790, 91, navy, 22);
  block(6, 158, 166, 39, '#dceafa', 6);
  ['Home', 'Timeline', 'Quick log', 'Reminder', 'Activity', 'Insights'].forEach((text, i) => {
    block(19, 130 + 42 * i, 12, 12, i === 1 ? blue : gray, 3);
    label(text, 43, 141 + 42 * i, i === 1 ? blue : navy, 18);
  });
  label('01  /  Structure', 245, 100);
  label('02  /  Today', 499, 100, blue);
  block(244, 115, 177, 385, 'white', 8);
  block(254, 129, 26, 26, gray, 13);
  block(287, 134, 60, 7, navy, 3);
  block(287, 146, 41, 5, gray, 2);
  block(254, 164, 157, 113, '#d4dade', 6);
  block(264, 229, 91, 11, '#8899a8', 4);
  block(264, 250, 135, 13, 'white', 5);
  for (let i = 0; i < 4; i++) block(254 + i * 40, 291, 36, 30, '#d4dade', 5);
  for (let i = 0; i < 3; i++) {
    block(254, 343 + 38 * i, 23, 23, gray, 12);
    block(284, 346 + 38 * i, 88, 6, navy, 3);
    block(284, 358 + 38 * i, 60, 4, gray);
  }
  block(254, 460, 157, 27, '#ebeff0', 5);
  label('➜', 444, 314, blue, 32);
  block(496, 112, 183, 391, blue);
  c.drawImage(app, 499, 115, 177, 385);
  for (const x of [496, 678])
    for (const y of [112, 502]) {
      block(x - 5, y - 5, 11, 11, blue);
      block(x - 3, y - 3, 7, 7, 'white');
    }
  label('Frame', 790, 143);
  block(790, 156, 72, 31, '#edf1f5', 4);
  block(870, 156, 72, 31, '#edf1f5', 4);
  label('W  414', 800, 177);
  label('H  900', 880, 177);
  label('Colors', 790, 236);
  [coral, '#e7c398', '#6a997a', '#8f6897', navy].forEach((color, i) =>
    block(790 + i * 31, 254, 25, 25, color, 6),
  );
  label('Styles', 790, 334);
  ['Heading', 'Body', 'Caption'].forEach((txt, i) => label(txt, 792, 374 + i * 36, navy, 23 - i * 4));
  block(675, 339, 68, 34, blue, 6);
  label('Jack', 690, 362, 'white', 18);
  c.fillStyle = blue;
  c.beginPath();
  c.moveTo(655, 310);
  c.lineTo(663, 343);
  c.lineTo(672, 331);
  c.lineTo(688, 328);
  c.fill();
  return img.toDataURL('image/webp', 0.94);
}
