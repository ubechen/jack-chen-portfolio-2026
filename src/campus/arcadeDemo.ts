import * as T from 'three';

// Lightweight attract mode on the actual cabinet, independent of the
// separately deployed game. No iframe, network traffic or second WebGL scene.
export function arcadeDemo(cabinet: T.Object3D) {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 230;
  const c = canvas.getContext('2d')!;
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  const screen = new T.Mesh(new T.PlaneGeometry(1.827, 1.051), new T.MeshBasicMaterial({ map: texture }));
  screen.position.set(0, 1.542, 0.091);
  screen.name = 'Sky Rush demo';
  cabinet.add(screen);
  const sky = c.createLinearGradient(0, 0, 0, 105);
  sky.addColorStop(0, '#183874');
  sky.addColorStop(1, '#ffa472');
  function rect(color: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function car(x: number, y: number, s: number, color: string) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    rect('#162034', -41, -14, 82, 17);
    rect(color, -39, -23, 78, 20);
    rect(color, -27, -33, 54, 12);
    rect('#253553', -24, -31, 48, 10);
    rect('#18273c', -43, -25, 86, 4);
    for (const side of [-1, 1]) rect('#ff4335', side * 26 - 8, -16, 16, 6);
    rect('#fff4d7', -8, -12, 16, 7);
    c.restore();
  }
  let frame = -1;
  function play(t: number) {
    screen.visible = true;
    if (frame === Math.floor(t * 15)) return;
    frame = Math.floor(t * 15);
    c.fillStyle = sky;
    c.fillRect(0, 0, 400, 106);
    c.fillStyle = '#ffedb0';
    c.beginPath();
    c.arc(282, 65, 32, 0, 2 * Math.PI);
    c.fill();
    const bend = 59 * Math.sin(t * 1.6);
    for (let i = -3; i < 25; i++) {
      const h = 20 + Math.sin(i * 13.7) * 14 + (i === 7 ? 36 : 0);
      const x = i * 19 + bend * 0.28;
      rect('#313e65', x, 106 - h, 18, h);
      for (let j = 7; j < h; j += 8) rect('#ffd29f', x + 4, 106 - j, 8, 2);
    }
    for (let i = 0; i < 125; i++) {
      const lane = centre(i),
        w = 14 + i * 1.67;
      const stripe = Math.floor(800 / (i + 11) + t * 10) % 2 === 0;
      rect(stripe ? '#267076' : '#256970', 0, 105 + i, 400, 1);
      rect(stripe ? '#ffe2c8' : '#ff5149', lane - w - 10, 105 + i, 2 * w + 20, 1);
      rect('#34465b', lane - w, 105 + i, 2 * w, 1);
      if (stripe)
        for (const side of [-1, 1]) rect('#f3ece1', lane + side * w * 0.333, 105 + i, 1 + i * 0.036, 1);
    }
    function centre(i: number) {
      return 200 + bend * (1 - i / 125) ** 2;
    }
    car(centre(32) - 36, 137, 0.37, '#ffad20');
    car(centre(46) + 48, 151, 0.52, '#ef5648');
    car(200 + 23 * Math.sin(t * 2), 207, 1, '#a7ed3d');
    c.fillStyle = '#fff';
    c.font = 'italic 900 22px sans-serif';
    c.fillText('SKY RUSH', 13, 29);
    c.fillStyle = '#ffec82';
    c.fillText(Math.round(171 + 18 * Math.sin(t * 2)) + ' km/h', 290, 29);
    texture.needsUpdate = true;
  }
  return {
    play,
    stop: () => {
      screen.visible = false;
    },
  };
}
