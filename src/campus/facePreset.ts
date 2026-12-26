import { detectPortraits } from '../components/exhibit/portrait';
import type { FaceStyle } from './visitor';

export type Estimate = { suggestion: Pick<FaceStyle, 'shape' | 'eyes'> } | { error: string };

// The six points from the existing detector support relative proportions only.
// Do not infer identity, skin colour, gender, eyewear or expression from pixels.
export async function estimateFace(frame: HTMLCanvasElement): Promise<Estimate> {
  const [face, second] = await detectPortraits(frame);
  if (second) return { error: '照片裡有多張臉，請換一張單人照。' };
  const box = face?.boundingBox;
  if (!box || box.width < 84 || face.keypoints.length < 6)
    return { error: '找不到清楚的臉，請靠近鏡頭並面向光源。' };
  const [a, b, nose, mouth, left, right] = face.keypoints.map((p) => ({
    x: p.x * frame.width,
    y: p.y * frame.height,
  }));
  const span = Math.hypot(left.x - right.x, left.y - right.y);
  const eyeDistance = Math.hypot(a.x - b.x, a.y - b.y);
  const height = mouth.y - (a.y + b.y) / 2;
  if (
    !span ||
    !eyeDistance ||
    height <= 0 ||
    Math.abs(a.y - b.y) > 0.24 * eyeDistance ||
    Math.abs(nose.x - (a.x + b.x) / 2) > 0.23 * eyeDistance
  )
    return { error: '請正對鏡頭，讓雙眼和嘴巴都入鏡。' };
  const pixels = frame
    .getContext('2d')!
    .getImageData(
      box.originX + box.width * 0.2,
      box.originY + box.height * 0.2,
      Math.ceil(box.width * 0.6),
      Math.ceil(box.height * 0.6),
    ).data;
  let brightness = 0;
  for (let i = 0; i < pixels.length; i += 4)
    brightness += (pixels[i] + 2 * pixels[i + 1] + pixels[i + 2]) / 4;
  brightness /= pixels.length / 4;
  if (brightness < 39 || brightness > 244) return { error: '光線太暗或太亮，請換個角度再試一次。' };
  const aspect = height / span,
    spacing = eyeDistance / span;
  return {
    suggestion: {
      shape: aspect < 0.34 ? 'round' : aspect > 0.395 ? 'long' : 'natural',
      eyes: spacing < 0.415 ? 'narrow' : spacing > 0.475 ? 'wide' : 'natural',
    },
  };
}
