import { tone, type CityPainter } from './landmarks';

// Miniature airfield behind the hotel. Keep the full wingspan clear of
// buildings even after the aeroplane has left the paved strip.
export const runway = { near: 8, far: 48, z: 64.7, y: -9.36 };
export function airportZone(x: number, z: number) {
  return (x > 8.7 && z > 50.2) || (x > 0 && z > runway.z - 3.1);
}
export function songshan({ block }: CityPainter, ground: number) {
  const { near, far, z, y } = runway;
  const middle = (near + far) / 2,
    length = far - near;
  const grass = tone('#81ac76', '#203c40'),
    tarmac = tone('#657582', '#293652'),
    line = tone('#fffcdf', '#bbc7cf'),
    taxi = tone('#f0b042', '#dfa348'),
    edge = tone('#e1eaef', '#fff3b6'),
    lamp = tone('#75bfd4', '#47b9ff'),
    red = tone('#e7513a', '#ff6944'),
    green = tone('#52ab80', '#36ffaf');
  block(middle, ground, z + 0.48, length + 4, y - ground - 0.067, 6.82, grass);
  block(middle, ground, z, length, y - ground, 2.07, tarmac);
  block(middle, ground, z + 2.17, length, y - ground, 1.11, tarmac);
  block(middle, y, z + 2.17, length, 0.016, 0.041, taxi);
  for (const s of [-1, 1]) {
    block(middle, y, z + s * 0.942, length, 0.014, 0.042, line);
    const end = middle + s * (length / 2 - 0.63);
    block(end, y - 0.032, z + 1.52, 1, 0.031, 1.25, tarmac);
    block(end, y, z + 1.58, 0.042, 0.016, 1.23, taxi);
    for (let i = 0; i < 8; i++) {
      const offset = (i - 3.5) * 0.206;
      block(end, y, z + offset, 0.84, 0.02, 0.098, line);
      block(end + 0.68 * s, y, z + offset, 0.085, 0.033, 0.105, s < 0 ? red : green);
    }
    for (let i = 0; i < 38; i++) {
      block(near + 1 + i * 1.02, y, z + s * 0.982, 0.082, 0.031, 0.062, edge);
      if (i % 2 === 0) block(near + 1 + i * 1.02, y, z + 2.68, 0.087, 0.033, 0.065, lamp);
    }
    for (let i = 0; i < 3; i++) {
      block(middle + s * (length / 2 - 3.18), y, z + (i - 1) * 0.62, 1.05, 0.015, 0.165, line);
    }
  }
  for (let i = 0; i < 26; i++) block(near + 4.19 + i * 1.26, y, z, 0.61, 0.013, 0.06, line);
  // A low control tower on the far side leaves the nearer strip unobstructed.
  const mast = 34.9,
    rear = z + 3.39;
  block(mast, ground, rear, 0.54, 2.42, 0.56, line);
  block(mast, ground + 2.4, rear, 1.12, 0.135, 1.11, tarmac);
  block(mast, ground + 2.53, rear, 1.03, 0.399, 1.03, tone('#326074', '#476e97'));
  block(mast, ground + 2.93, rear, 1.14, 0.099, 1.14, line);
  block(mast, ground + 3.02, rear, 0.053, 0.56, 0.053, tarmac);
  block(mast, ground + 3.58, rear, 0.081, 0.087, 0.081, red);
}
