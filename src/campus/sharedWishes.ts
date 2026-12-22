import { community, connected } from '../lib/community';
import { useEffect, useRef, useState } from 'react';

type Card = { id: string; message: string; name: string };
type Keys = Record<string, string>;
const storage = 'campus-public-card-keys';
const url =
  import.meta.env.VITE_WISH_API_URL ||
  (import.meta.env.DEV ||
  (typeof location !== 'undefined' && ['localhost', '127.0.0.1'].includes(location.hostname))
    ? '/api/wishes'
    : '');

function readKeys(): Keys {
  try {
    return JSON.parse(localStorage.getItem(storage) || '{}') || {};
  } catch {
    return {};
  }
}

async function request(method = 'GET', data?: { id?: string; message?: string; name?: string; key?: string }, queued?: (id: string) => void): Promise<Card[]> {
  if (connected) {
    const cards = await community('sky_cards', {
      p_action: method === 'POST' ? 'post' : method === 'DELETE' ? 'remove' : 'list',
      p_id: data?.id, p_key: data?.key, p_message: data?.message, p_name: data?.name,
    });
    if (cards?.pending === true && typeof cards.id === 'string' && queued) {
      queued(cards.id);
      return [];
    }
    if (!Array.isArray(cards)) throw new Error('invalid');
    return cards;
  }
  const response = await fetch(url, {
    method,
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(9000),
    ...(data && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  });
  if (response.status === 429) throw new Error('cooldown');
  if (!response.ok) throw new Error('unavailable');
  const cards = await response.json();
  if (
    !Array.isArray(cards) ||
    !cards.every(
      (c) => typeof c?.message === 'string' && typeof c.name === 'string' && typeof c.id === 'string',
    )
  )
    throw new Error('invalid');
  return cards;
}

// Only an explicit public submission reaches the network. No access to the private draft or visitor profile.
export function useSharedWishes(enabled: boolean, open: boolean) {
  const [cards, setCards] = useState<Card[]>([]);
  const [keys, setKeys] = useState<Keys>(readKeys);
  const [online, setOnline] = useState<boolean>();
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState('');
  const revision = useRef(0);
  function invalidateReads() {
    revision.current++;
  }
  async function refresh() {
    const seq = ++revision.current;
    try {
      const result = await request();
      if (seq !== revision.current) return;
      setCards(result);
      setOnline(true);
    } catch {
      if (seq === revision.current) setOnline(false);
    }
  }
  useEffect(() => {
    if ((!connected && !url) || !enabled || pending) return;
    const read = () => {
      if (!document.hidden) void refresh();
    };
    read();
    const timer = window.setInterval(read, open ? 10000 : 60000);
    document.addEventListener('visibilitychange', read);
    return () => {
      invalidateReads();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', read);
    };
  }, [enabled, open, pending]);
  useEffect(() => {
    if (!open) setFeedback('');
  }, [open]);
  async function submit(input: { id: string } | { message: string; name: string }) {
    if ((!connected && !url) || pending) return false;
    setPending(true);
    setFeedback('');
    invalidateReads();
    try {
      const remove = 'id' in input;
      const key = remove
        ? keys[input.id]
        : Array.from(crypto.getRandomValues(new Uint8Array(32)), (n) => n.toString(16).padStart(2, '0')).join(
            '',
          );
      let reviewId = '';
      const result = await request(remove ? 'DELETE' : 'POST', { ...input, key }, id => { reviewId = id; });
      const owned = { ...keys };
      if (!remove) owned[reviewId || result[0].id] = key;
      // A hidden card can be restored later. Keep its removal key on the original device.
      if (remove) delete owned[input.id];
      const next = Object.fromEntries(Object.entries(owned).slice(-240));
      setKeys(next);
      if (!reviewId) setCards(result);
      setOnline(true);
      setFeedback(reviewId ? '卡片已送交審核，通過後才會公開。' : remove ? '已取下卡片。' : '已公開掛上，其他訪客也能讀到這張卡片。');
      try {
        localStorage.setItem(storage, JSON.stringify(next));
      } catch {
        if (!remove) setFeedback(reviewId ? '已送交審核。瀏覽器無法儲存取下卡片的權限。' : '已公開掛上。目前瀏覽器無法儲存，請在離開前決定是否取下。');
      }
      return true;
    } catch (error) {
      setFeedback(
        error instanceof Error && error.message === 'blocked'
          ? '署名或卡片含有不當文字、廣告或網址，請修改後再送出。'
          : error instanceof Error && error.message === 'cooldown'
          ? '請稍等幾秒再掛下一張卡片。'
          : '未能確認結果，請重新整理卡片再試。',
      );
      return false;
    } finally {
      setPending(false);
    }
  }
  return { cards, keys, configured: connected || !!url, online, pending, feedback, submit, refresh };
}
