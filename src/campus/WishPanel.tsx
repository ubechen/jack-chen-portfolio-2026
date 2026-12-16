import { useState } from 'react';
import { TreePine, Music2, Star } from 'lucide-react';
import { limit, type Holiday } from './season';
type Props = {
  value: Holiday;
  change: (v: Holiday, play?: boolean) => void;
  hang: () => void;
  muted: boolean;
  persistent: boolean;
};
export function Christmas({ value, change, hang, muted, persistent }: Props) {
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
      </div>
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
      {enabled ? (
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
