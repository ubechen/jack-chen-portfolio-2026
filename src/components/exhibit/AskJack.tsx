import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { MessageCircle, Send, X, Mic, Square } from 'lucide-react';
import { Link } from 'react-router-dom';
import { answerQuestion, suggestions, type KnowledgeAnswer } from './knowledge';

import { useVoiceDraft } from './useVoiceDraft';

type Turn = { question: string; answer: KnowledgeAnswer };
export function AskJack({ open, onOpenChange }: { open: boolean; onOpenChange(open: boolean): void }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const voice = useVoiceDraft(open, setDraft);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(()=>{end.current?.scrollIntoView({block:'nearest'});},[turns]);
  const submit = (question: string) => {
    const clean = question.trim(); if (!clean) return;
    voice.stop();
    const answer = answerQuestion(clean, turns.at(-1)?.answer.id);
    setTurns(t=>[...t.slice(-19),{question:clean,answer}]);setDraft('');input.current?.focus();
  };
  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Trigger asChild><button className="exhibit-ask-launch" aria-label="問問 Jack"><MessageCircle size={18}/>問問 Jack</button></Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="jack-chat-overlay"/><Dialog.Content className="jack-chat" onOpenAutoFocus={e=>{e.preventDefault();input.current?.focus();}}>
      <header><div><Dialog.Title>問問 Jack</Dialog.Title><Dialog.Description>從網站、履歷與案例整理的本機問答</Dialog.Description></div><Dialog.Close className="jack-chat-close" aria-label="關閉問問 Jack"><X size={20}/></Dialog.Close></header>
      <div className="jack-chat-scroll">
        <p className="jack-chat-note">想先了解我的哪一面？這裡會搜尋整理好的答案，不使用生成式 AI。對話只保留在這次頁面中，不會上傳。</p>
        <div className="jack-chat-suggestions" aria-label="建議問題">{suggestions.map(q=><button key={q} onClick={()=>submit(q)}>{q}</button>)}</div>
        <div role="log" aria-label="與 Jack 的文字問答" aria-live="polite" aria-relevant="additions">{turns.map((t,i)=><article key={i} className="jack-chat-turn"><p className="jack-chat-question"><span className="sr-only">你：</span>{t.question}</p><div className="jack-chat-answer"><strong>Jack · {t.answer.provisional ? '暫定回答，待本人確認' : '公開資料'}</strong><p>{t.answer.text}</p>{t.answer.sources.length>0&&<nav aria-label="回答來源">{t.answer.sources.map(s=>s.href.startsWith('/')?<Link key={s.href} to={s.href}>查看來源：{s.label} ↗</Link>:<a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">查看來源：{s.label}（另開分頁）↗</a>)}</nav>}</div></article>)}</div><div ref={end}/>
      </div>
      <form onSubmit={e=>{e.preventDefault();submit(draft);}}><label className="sr-only" htmlFor="jack-question">想問 Jack 的問題</label><input id="jack-question" ref={input} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={300} placeholder="例如：你最具代表性的專案是什麼？" autoComplete="off"/><button type="button" aria-label={voice.listening?'停止語音輸入':'開始語音輸入'} aria-pressed={voice.listening} disabled={!voice.supported} onClick={voice.toggle}>{voice.listening?<Square size={18}/>:<Mic size={20}/>}</button><button type="submit" aria-label="送出問題" disabled={!draft.trim()}><Send size={20}/></button></form>
      <div className="jack-voice-note"><p>{voice.supported?'選用語音輸入：瀏覽器可能將語音交由其線上辨識服務處理；辨識後請確認文字再送出。':'此瀏覽器不支援語音辨識，請使用文字輸入。'}</p><p role="status">{voice.notice}</p></div>
      <footer><span>僅回答公開資料涵蓋的內容</span><button disabled={!turns.length} onClick={()=>{setTurns([]);input.current?.focus();}}>清除對話</button></footer>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}
