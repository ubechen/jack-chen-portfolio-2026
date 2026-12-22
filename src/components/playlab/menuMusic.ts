import { score } from './circuit-music.js';

const key = 'sky-rush-music';
let preference = true;

export function musicEnabled() {
  try {
    preference = localStorage.getItem(key) !== 'off';
  } catch {
    // Storage may be unavailable in an embedded browser.
  }
  return preference;
}

export function saveMusic(enabled: boolean) {
  preference = enabled;
  try {
    localStorage.setItem(key, enabled ? 'on' : 'off');
  } catch {
    // Keep the in-memory setting for this session.
  }
}

// Used by the portfolio lobby and the standalone garage. A blocked
// AudioContext resumes in the next user gesture, without a second player.
export function menuMusic(notify: (enabled: boolean) => void, url = './audio/music/sky-lobby.mp3') {
  let enabled = musicEnabled();
  let ctx: AudioContext | undefined;
  let player: ReturnType<typeof score> | undefined;
  let playing = false;
  let away = false;
  function refresh() {
    const active = enabled && !away && !document.hidden && ctx?.state === 'running';
    if (playing === active) return;
    playing = active;
    if (active) player?.start();
    else player?.stop();
  }
  function sync() {
    if (!enabled || away || document.hidden) {
      refresh();
      return;
    }
    try {
      if (!ctx) {
        ctx = new AudioContext();
        player = score(ctx, url);
        ctx.onstatechange = refresh;
      }
      if (ctx.state !== 'running') void ctx.resume().then(refresh, refresh);
      refresh();
    } catch {
      // Audio restrictions must never prevent choosing a car.
    }
  }
  function hide() { away = true; refresh(); }
  function show() { away = false; enabled = musicEnabled(); notify(enabled); sync(); }
  const events = ['pointerdown', 'keydown', 'click'];
  events.forEach(type => window.addEventListener(type, sync, true));
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', show);
  window.addEventListener('pagehide', hide);
  notify(enabled);
  sync();
  return {
    toggle() {
      enabled = !enabled;
      saveMusic(enabled);
      notify(enabled);
      sync();
    },
    dispose() {
      hide();
      events.forEach(type => window.removeEventListener(type, sync, true));
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pageshow', show);
      window.removeEventListener('pagehide', hide);
      if (ctx) {
        ctx.onstatechange = null;
        window.setTimeout(() => void ctx?.close().catch(() => {}), 175);
      }
    },
  };
}
