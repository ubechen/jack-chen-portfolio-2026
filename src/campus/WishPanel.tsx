import { useState } from 'react';
import { TreePine, Music2, Star, LockKeyhole, Users, MapPin } from 'lucide-react';
import { limit, type Holiday } from './season';
import type { useSharedWishes } from './sharedWishes';
type Board = ReturnType<typeof useSharedWishes>;
type Props = {
  board: Board;
  value: Holiday;
  change: (v: Holiday, play?: boolean) => void;
  hang: () => void;
  muted: boolean;
  persistent: boolean;
};
export function Christmas({ board, value, change, hang, muted, persistent }: Props) {
  const [shared, selectShared] = useState(false);
  const [message, write] = useState('');
  const [name, sign] = useState('');
  const [draft, edit] = useState(value.wish);
  const { enabled, music, wish } = value;
  return (
    <div className="cp-christmas">
      <div className="cp-season-options">
        <button
          role="switch"
          aria-checked={enabled}
          onClick={() => change({ ...value, enabled: !enabled, music: false })}
        >
          <TreePine />
          聖誕佈置
          <i />
        </button>
        {enabled && (
          <button className="cp-tree-route" onClick={hang}>
            <MapPin />
            前往樹下
          </button>
        )}
      </div>
      {enabled && (
        <div className="cp-season-options">
          <button
            role="switch"
            aria-checked={value.hat !== false}
            onClick={() => change({ ...value, hat: value.hat === false })}
          >
            <Star />
            Jack 的聖誕帽
            <i />
          </button>
        </div>
      )}
      <div className="cp-track" role="group" aria-label="背景音樂">
        <span>
          <Music2 />
          {muted ? '目前靜音' : '背景音樂'}
        </span>
        <button aria-pressed={!music} onClick={() => change({ ...value, music: false }, true)}>
          園區配樂
        </button>
        <button
          disabled={!enabled}
          aria-pressed={music}
          onClick={() => change({ ...value, music: true }, true)}
        >
          聖誕音樂
        </button>
      </div>
      {enabled && (
        <div className="cp-wish-modes" role="group" aria-label="許願卡可見範圍">
          <button aria-pressed={!shared} onClick={() => selectShared(false)}>
            <LockKeyhole />
            私人許願
          </button>
          <button aria-pressed={shared} onClick={() => selectShared(true)}>
            <Users />
            公開卡片{board.cards.length > 0 && ' · ' + board.cards.length}
          </button>
        </div>
      )}
      {enabled && shared ? (
        <PublicCards board={board} message={message} write={write} name={name} sign={sign} />
      ) : enabled ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            change({ ...value, wish: draft.trim() });
            hang();
          }}
        >
          <div className="cp-letter">
            <label htmlFor="cp-wish">
              <Star fill="currentColor" /> 我的聖誕願望 <Star fill="currentColor" />
            </label>
            <textarea
              id="cp-wish"
              rows={3}
              maxLength={limit}
              placeholder="今年，我希望…"
              value={draft}
              onChange={(e) => edit(e.target.value)}
            />
            <span>
              {draft.length} / {limit}
            </span>
          </div>
          <p>
            {persistent
              ? '卡片只保存在這個瀏覽器，隨時可以回來修改或取下。'
              : '目前無法儲存，關閉網頁後卡片就會消失。'}
          </p>
          <div className="cp-row">
            {wish && (
              <button
                type="button"
                onClick={() => {
                  edit('');
                  change({ ...value, wish: '' });
                }}
              >
                取下卡片
              </button>
            )}
            <button type="submit" className="cp-hang" disabled={!draft.trim()}>
              <TreePine />
              {!wish ? '掛上聖誕樹' : draft.trim() === wish ? '去看許願卡' : '更新許願卡'}
            </button>
          </div>
        </form>
      ) : (
        <p>開啟聖誕佈置後，就能選聽聖誕音樂，也可以在咖啡庭院旁的聖誕樹掛上許願卡。</p>
      )}
    </div>
  );
}

function PublicCards({
  board,
  message,
  write,
  name,
  sign,
}: {
  board: Board;
  message: string;
  write: (text: string) => void;
  name: string;
  sign: (text: string) => void;
}) {
  const [count, show] = useState(6);
  const [writing, compose] = useState(!!message);
  const { cards, keys, feedback, pending, configured, online, submit, refresh } = board;
  if (!configured) return <p>這個網站尚未開放公開留言。你可以先寫一張私人許願卡。</p>;
  if (online === undefined) return <p role="status">正在讀取大家的願望…</p>;
  return (
    <section className="cp-public">
      {!online && (
        <p role="status">
          暫時無法連線，私人卡片仍可使用。
          <button onClick={refresh}>重新連線</button>
        </p>
      )}
      {cards.length > 0 && (
        <button className="cp-compose" aria-expanded={writing} onClick={() => compose(!writing)}>
          {writing ? '收起書寫區' : '寫一張公開卡片'}
        </button>
      )}
      {(writing || !cards.length) && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (message.trim() && (await submit({ message: message.trim(), name: name.trim() }))) {
              write('');
              show(6);
              compose(false);
            }
          }}
        >
          <div className="cp-letter">
            <label htmlFor="cp-public-wish">
              <Star fill="currentColor" />
              分享一個願望
              <Star fill="currentColor" />
            </label>
            <textarea
              id="cp-public-wish"
              rows={2}
              maxLength={limit}
              placeholder="寫下想和大家分享的祝福…"
              value={message}
              onChange={(e) => {
                compose(true);
                write(e.target.value);
              }}
              disabled={pending}
            />
            <div className="cp-signature">
              <input
                aria-label="公開署名"
                maxLength={10}
                placeholder="署名（可留空）"
                value={name}
                onChange={(e) => {
                  compose(true);
                  sign(e.target.value);
                }}
                disabled={pending}
              />
              <span>
                {message.length} / {limit}
              </span>
            </div>
          </div>
          <p>請勿留下個人資料。觸發過濾的卡片會先送審。公開後保留最新 120 張，可用原瀏覽器取下。</p>
          <div className="cp-row">
            <button type="submit" className="cp-hang" disabled={!message.trim() || !online || pending}>
              <TreePine />
              公開掛上卡片
            </button>
          </div>
        </form>
      )}
      {feedback && <p role="status">{feedback}</p>}
      <header>
        <h3>大家的願望</h3>
        <button onClick={refresh} disabled={pending}>
          重新整理
        </button>
      </header>
      {!cards.length && online && <p>還沒有公開卡片，來掛上第一份祝福吧！</p>}
      <ul>
        {cards.slice(0, count).map((card) => (
          <li key={card.id}>
            <p>{card.message}</p>
            <footer>
              <span>— {card.name || '匿名訪客'}</span>
              {keys[card.id] && (
                <button disabled={pending} onClick={() => submit({ id: card.id })}>
                  取下
                </button>
              )}
            </footer>
          </li>
        ))}
      </ul>
      {cards.length > count && <button onClick={() => show(count + 6)}>看更多願望</button>}
    </section>
  );
}
