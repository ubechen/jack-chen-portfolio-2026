export type Holiday = { hat?: boolean; enabled: boolean; music: boolean; wish: string };
export const seasonKey = 'campus-christmas-v1';
export const limit = 36;
export function readHoliday(): Holiday {
  const defaults = { enabled: true, music: false, wish: '' };
  try {
    const saved = JSON.parse(localStorage.getItem(seasonKey) || '{}');
    // A manual preference is local to this season. The card is kept across years.
    const settings = saved?.month === new Date().getMonth() && saved?.year === new Date().getFullYear();
    const enabled = settings && typeof saved.enabled === 'boolean' ? saved.enabled : defaults.enabled;
    return {
      enabled,
      // Keep Jack's accessory preference when the monthly display settings reset.
      hat: saved?.hat !== false,
      music: enabled && settings && saved.music === true,
      wish: typeof saved?.wish === 'string' ? saved.wish.slice(0, limit) : '',
    };
  } catch {
    return defaults;
  }
}
export function saveHoliday(value: Holiday) {
  try {
    const now = new Date();
    localStorage.setItem(
      seasonKey,
      JSON.stringify({ ...value, month: now.getMonth(), year: now.getFullYear() }),
    );
    return true;
  } catch {
    return false;
  }
}
