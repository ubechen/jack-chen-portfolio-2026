import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Footprints, ChevronRight, MessageCircle, Send, X, Mic, Square } from 'lucide-react';
import { Link } from 'react-router-dom';
import { answerQuestion, answerById, featuredQuestions, qaEntries, type KnowledgeAnswer } from './knowledge';
import { normalizeQuestion } from './qaMatcher';
import { useVoiceDraft } from './useVoiceDraft';

import { viewAt, type StudioView } from '@/content/studioRoutes';

import { exhibits } from './data';
import { defaults, type Outfit } from '@/campus/visitor';
import {
  face,
  interests,
  itinerary,
  visits,
  readInterest,
  rememberInterest,
  type Interest,
  type Walk,
} from '@/campus/visits';
import type { Stop } from '@/campus/navigation';
import './chat.css';

function destination(a: KnowledgeAnswer): Stop | undefined {
  const id = a.project ?? a.id;
  if (id === 'workshop') return 'studio';
  if (id === 'campus') return 'media';
  return exhibits.find((e) => e.id === id)?.id;
}
const campusQuestion = '園區有什麼好玩？';
const campusAnswer: KnowledgeAnswer = {
  id: 'campus',
  sources: [],
  relatedIds: ['baby', 'representative'],
  text: '可以先去 Play Lab 試開 Sky Rush，再看看我收藏的模型車。最後到拍貼機合照，帶一張明信片回家！',
};
type Turn = { question: string; answer: KnowledgeAnswer };
export function AskJack({
  open,
  onOpenChange,
  onStudio,
  outfit = defaults,
  interest,
  onInterest,
  onWalk,
  triggerClass = 'exhibit-ask-launch',
}: {
  open: boolean;
  onOpenChange(open: boolean): void;
  onStudio?(view: StudioView): void;
  triggerClass?: string;
  outfit?: Outfit;
  interest?: Interest;
  onInterest?(id?: Interest): void;
  onWalk?(walk: Walk): void;
}) {
  const [localInterest, setLocalInterest] = useState<Interest>();
  const managed = !!onInterest;
  useEffect(() => {
    if (open && !managed) setLocalInterest(readInterest());
  }, [open, managed]);
  const current = onInterest ? interest : localInterest;
  const visit = current && visits[current];
  function select(id: Interest) {
    dialog.current?.querySelector('.jack-chat-scroll')?.scrollTo({ top: 0 });
    const next = id === current ? undefined : id;
    if (onInterest) onInterest(next);
    else {
      setLocalInterest(next);
      rememberInterest(next);
    }
  }
  const [turns, setTurns] = useState<Turn[]>([]),
    [draft, setDraft] = useState('');
  const [voiceConsent, setVoiceConsent] = useState(false),
    [showConsent, setShowConsent] = useState(false);
  const voice = useVoiceDraft(open, setDraft);
  const end = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null),
    dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || !turns.length) return;
    const frame = requestAnimationFrame(() => end.current?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [turns, open]);
  useEffect(() => {
    if (!open) return;
    const fit = () => {
      const v = window.visualViewport,
        el = dialog.current;
      if (!el) return;
      const mobile = window.innerWidth <= 700;
      el.style.top = mobile ? `${(v?.offsetTop ?? 0) + 8}px` : '';
      el.style.height = mobile ? `${Math.max(200, (v?.height ?? innerHeight) - 16)}px` : '';
      el.style.bottom = mobile ? 'auto' : '';
    };
    fit();
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    return () => {
      window.visualViewport?.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('scroll', fit);
    };
  }, [open]);
  const submit = (question: string, id?: string) => {
    const clean = question.trim();
    if (!clean) return;
    voice.stop();
    const answer =
      id === 'campus' || normalizeQuestion(clean) === normalizeQuestion(campusQuestion)
        ? campusAnswer
        : id
          ? answerById(id)
          : answerQuestion(clean, turns.at(-1)?.answer.id);
    setTurns((t) => [...t.slice(-19), { question: clean, answer }]);
    setDraft('');
    if (!id) input.current?.focus();
  };
  const questionButton = (id: string) => {
    const q = id === 'campus' ? { question: campusQuestion } : qaEntries.find((e) => e.id === id);
    return q ? (
      <button key={id} type="button" data-question-id={id} onClick={() => submit(q.question, id)}>
        {q.question}
        <ChevronRight size={15} />
      </button>
    ) : null;
  };
  const search =
    draft.trim().length >= 2
      ? qaEntries
          .filter((q) =>
            [q.question, ...q.aliases].some((t) => normalizeQuestion(t).includes(normalizeQuestion(draft))),
          )
          .slice(0, 4)
      : [];
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!value) setShowConsent(false);
        onOpenChange(value);
      }}
    >
      <Dialog.Trigger asChild>
        <button className={triggerClass} aria-label="問問 Jack">
          <MessageCircle size={18} />
          問問 Jack
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="jack-chat-overlay" />
        <Dialog.Content
          ref={dialog}
          className="jack-chat jack-messages"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            dialog.current?.focus({ preventScroll: true });
          }}
        >
          <header>
            <img className="jc-face" src={face()} alt="" />
            <div>
              <Dialog.Title>問問 Jack</Dialog.Title>
              <Dialog.Description>園區嚮導 · 作品與履歷問答</Dialog.Description>
            </div>
            <Dialog.Close className="jack-chat-close" aria-label="關閉問問 Jack">
              <X size={20} />
            </Dialog.Close>
          </header>
          <div className="jc-topics" aria-label="依來意推薦">
            {interests.map((id) => (
              <button type="button" key={id} aria-pressed={id === current} onClick={() => select(id)}>
                {visits[id].label}
              </button>
            ))}
          </div>
          <div className="jack-chat-scroll">
            <div className="jc-line">
              <img className="jc-face" src={face()} alt="Jack" />
              <div className="jack-chat-answer">
                <p>嗨{outfit.name.trim() ? '，' + outfit.name.trim() : ''}！我是 Jack 👋</p>
                <p>今天想聊聊我的工作、看看設計過程，還是輕鬆逛逛？</p>
              </div>
            </div>

            <section className="jc-picks">
              <strong>{visit?.subject ?? '從這裡開始聊'}</strong>
              <div className="jack-chat-suggestions" aria-label="推薦問題">
                {(visit?.questions ?? featuredQuestions.map((q) => q.id)).map(questionButton)}
              </div>
              {onWalk && visit && (
                <>
                  <p className="jc-route">{itinerary(current)}</p>
                  <button
                    className="jc-go"
                    onClick={() => onWalk({ stops: visit.stops, index: 0, interest: current })}
                  >
                    <Footprints size={16} />
                    帶我逛這三站
                  </button>
                </>
              )}
            </section>
            <details className="jack-chat-help">
              <summary>我有合作需求</summary>
              <div className="jack-chat-suggestions">
                {qaEntries.filter((q) => q.project === 'workshop').map((q) => questionButton(q.id))}
              </div>
            </details>
            <details className="jack-chat-help">
              <summary>這裡如何回答？</summary>
              <p>
                答案整理自公開作品與履歷，依題名、別名、專案與題意在本機查找，不使用生成式
                AI。對話僅保留在此頁面記憶體，不儲存、不上傳。語音辨識另由瀏覽器處理，啟用前會先說明。
              </p>
            </details>
            <details className="jack-chat-help">
              <summary>瀏覽全部 {qaEntries.length} 題</summary>
              <div className="jack-chat-suggestions">{qaEntries.map((q) => questionButton(q.id))}</div>
            </details>
            {search.length > 0 && (
              <div className="jack-chat-suggestions" aria-label="符合輸入的題目">
                {search.map((q) => questionButton(q.id))}
              </div>
            )}
            <div role="log" aria-label="與 Jack 的文字問答" aria-live="polite" aria-relevant="additions">
              {turns.map((t, i) => (
                <article key={i} className="jack-chat-turn" data-answer-id={t.answer.id}>
                  <div className="jc-line jc-guest">
                    <p className="jack-chat-question">
                      <span className="sr-only">你：</span>
                      {t.question}
                    </p>
                    <img className="jc-face" src={face(outfit)} alt={outfit.name || '訪客'} />
                  </div>
                  <div className="jc-line">
                    <img className="jc-face" src={face()} alt="Jack" />
                    <div className="jack-chat-answer">
                      <p>{t.answer.text}</p>
                      {t.answer.sources.slice(0, 1).map((s) =>
                        s.href.startsWith('/') ? (
                          <Link
                            key={s.href}
                            to={s.href}
                            state={{ source: 'ask_jack' }}
                            onClick={(e) => {
                              const view = viewAt(s.href);
                              if (view && onStudio && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                e.preventDefault();
                                onStudio(view);
                              } else if (view) onOpenChange(false);
                            }}
                          >
                            {t.answer.project === 'workshop' ? s.label : '查看來源：' + s.label} ↗
                          </Link>
                        ) : (
                          <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
                            查看來源：{s.label}（另開分頁）↗
                          </a>
                        ),
                      )}
                      {onWalk && destination(t.answer) && (
                        <button
                          className="jc-go"
                          onClick={() => onWalk({ stops: [destination(t.answer)!], index: 0 })}
                        >
                          <Footprints size={16} />
                          帶我去看
                        </button>
                      )}
                      <div className="jack-chat-suggestions jack-chat-related" aria-label="延伸問題">
                        {t.answer.relatedIds?.slice(0, 2).map(questionButton)}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div ref={end} />
          </div>
          {showConsent && (
            <section className="jack-voice-consent" aria-label="語音輸入說明">
              <p>瀏覽器可能把語音送至其線上辨識服務。辨識文字會先填入輸入框，由你確認後送出。</p>
              <button
                onClick={() => {
                  setVoiceConsent(true);
                  setShowConsent(false);
                  voice.toggle();
                }}
              >
                同意並開始語音輸入
              </button>
              <button
                onClick={() => {
                  setShowConsent(false);
                  input.current?.focus();
                }}
              >
                繼續打字
              </button>
            </section>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(draft);
            }}
          >
            <label className="sr-only" htmlFor="jack-question">
              想問 Jack 的問題
            </label>
            <input
              id="jack-question"
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={300}
              placeholder="輸入訊息…"
              autoComplete="off"
            />
            <button
              type="button"
              aria-label={voice.listening ? '停止語音輸入' : '開始語音輸入'}
              aria-pressed={voice.listening}
              disabled={!voice.supported}
              onClick={() => (voiceConsent ? voice.toggle() : setShowConsent(true))}
            >
              {voice.listening ? <Square size={18} /> : <Mic size={20} />}
            </button>
            <button type="submit" aria-label="送出問題" disabled={!draft.trim()}>
              <Send size={20} />
            </button>
          </form>
          <div className="jack-voice-note">
            <p role="status">
              {voice.notice || (!voice.supported ? '此瀏覽器不支援語音辨識，請直接打字。' : '')}
            </p>
          </div>
          <footer>
            <span>答案整理自公開作品與履歷</span>
            <button
              disabled={!turns.length}
              onClick={() => {
                voice.stop();
                setTurns([]);
                setDraft('');
                input.current?.focus();
              }}
            >
              清除對話
            </button>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
