import settings from './community-config.json';

const base = settings.url.replace(/\/+$/, '');
export const connected = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base)
  && settings.publishableKey.startsWith('sb_publishable_');

export async function community(name: 'sky_board' | 'sky_cards', args: object) {
  if (!connected) throw new Error('unconfigured');
  const response = await fetch(base + '/rest/v1/rpc/' + name, {
    method: 'POST',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
    headers: { apikey: settings.publishableKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const body = await response.json();
  if (!response.ok) {
    if (body?.message === 'blocked' || body?.message === 'unavailable entry') throw new Error(body.message);
    if (response.status === 429 || body?.message === 'cooldown') throw new Error('cooldown');
    throw new Error('unavailable');
  }
  return body;
}
