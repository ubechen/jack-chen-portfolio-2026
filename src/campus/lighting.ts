export type Lighting = 'auto' | 'day' | 'night' | 'custom';
export function getLighting(): Lighting {
  try {
    const saved = localStorage.getItem('campus-lighting');
    if (saved === 'day' || saved === 'night' || saved === 'custom') return saved;
  } catch {
    /* No preferences stored. */
  }
  return 'auto';
}
export function clockMinute(mode: Lighting, now = new Date()) {
  if (mode === 'auto') return now.getHours() * 60 + now.getMinutes();
  if (mode === 'custom') {
    try {
      const minute = Number(localStorage.getItem('campus-minute') ?? '');
      if (Number.isInteger(minute) && minute >= 0 && minute <= 1440) return minute;
    } catch {
      /* session only */
    }
  }
  return (mode === 'night' ? 21 : 12) * 60;
}
export function timeLabel(minute: number) {
  const part = (v: number) => String(v).padStart(2, '0');
  return part(Math.floor(minute / 60)) + ':' + part(minute % 60);
}
export function isDark(mode: Lighting, hour = clockMinute(mode) / 60) {
  return mode === 'auto' || mode === 'custom' ? hour < 6 || hour >= 18 : mode === 'night';
}
// Fixed local art direction for every season; no geolocation is needed.
export function sunlight(hour: number) {
  const span = Math.abs(hour - 12);
  const ease = (t: number) => {
    const u = Math.max(0, Math.min(1, t));
    return u * u * (3 - 2 * u);
  };
  const day = 1 - ease((span - 4) / 2);
  const twilight = 1 - ease((span - 6) / 1.35);
  return {
    day,
    warm: twilight - day,
    dark: 1 - twilight,
    high: Math.max(0, Math.cos(((hour - 12) * Math.PI) / 12)),
  };
}
// Use the same local or preview hour as the sky, including the slider's 24:00.
export function bedtime(hour: number) {
  return hour >= 22 || hour < 6;
}
export function period(hour: number) {
  return bedtime(hour)
    ? '深夜'
    : hour < 7
      ? '日出'
      : hour < 11
        ? '上午'
        : hour < 13
          ? '正午'
          : hour < 16
            ? '午後'
            : hour < 18
              ? '夕陽'
              : hour < 19.5
                ? '暮色'
                : '夜晚';
}
