export const palettes = {
  cream: {
    label: '奶油白',
    coat: '#f9f3dc',
    trim: '#b28b59',
    tee: '#fffdf5',
    pants: '#364659',
    shoes: '#faf6ed',
    sole: '#b9a68c',
    scarf: '#b74338',
  },
  sage: {
    label: '鼠尾草綠',
    coat: '#829f85',
    trim: '#3b6159',
    tee: '#fff3d6',
    pants: '#c3ac8d',
    shoes: '#e3ece1',
    sole: '#547169',
    scarf: '#f5be53',
  },
  brick: {
    label: '磚紅',
    coat: '#c86655',
    trim: '#763c3b',
    tee: '#fce3be',
    pants: '#573d43',
    shoes: '#ffebd6',
    sole: '#b55845',
    scarf: '#354967',
  },
  navy: {
    label: '海軍藍',
    coat: '#406393',
    trim: '#1e385d',
    tee: '#e0eff7',
    pants: '#8c9aa9',
    shoes: '#e2e6f0',
    sole: '#345778',
    scarf: '#eb8361',
  },
};
export type Palette = keyof typeof palettes;
// Face presets are session-only, never part of the saved wardrobe.
export type FaceStyle = {
  shape: 'round' | 'natural' | 'long';
  eyes: 'narrow' | 'natural' | 'wide';
  glasses: boolean;
};
export const naturalFace: FaceStyle = { shape: 'natural', eyes: 'natural', glasses: false };
export type Outfit = { style: 'male' | 'female'; palette: Palette; name: string; face?: FaceStyle };
export const defaults: Outfit = { style: 'male', palette: 'cream', name: '' };
export const key = 'campus-visitor-v3';
export function readOutfit(): Outfit {
  try {
    const saved = JSON.parse(
      localStorage.getItem(key) ?? localStorage.getItem('campus-visitor-v2') ?? 'null',
    );
    if (!saved || !['female', 'male'].includes(saved.style) || typeof saved.name !== 'string')
      return defaults;
    // The previous picker stored an independent coat and backpack. Keep the closest matching outfit.
    const palette = (Object.keys(palettes) as Palette[]).find((id) =>
      saved.palette ? id === saved.palette : palettes[id].coat === saved.coat,
    );
    return { style: saved.style, name: saved.name.slice(0, 12), palette: palette ?? defaults.palette };
  } catch {
    return defaults;
  }
}
