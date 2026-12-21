import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { MessageCircle, Send, X, Mic, Square } from 'lucide-react';
import { Link } from 'react-router-dom';
import { answerQuestion, answerById, featuredQuestions, qaEntries, type KnowledgeAnswer } from './knowledge';
import { normalizeQuestion } from './qaMatcher';
import { useVoiceDraft } from './useVoiceDraft';

import {viewAt, type StudioView} from '@/content/studioRoutes';

type Turn = { question: string; answer: KnowledgeAnswer };
export function AskJack({ open, onOpenChange, onStudio, triggerClass = 'exhibit-ask-launch' }: {
 open: boolean; onOpenChange(open: boolean): void; onStudio?(view:StudioView):void; triggerClass?:string
}) {
  const [turns,setTurns]=useState<Turn[]>([]),[draft,setDraft]=useState('');
  const [voiceConsent,setVoiceConsent]=useState(false),[showConsent,setShowConsent]=useState(false);
  const voice=useVoiceDraft(open,setDraft);
  const end=useRef<HTMLDivElement>(null),input=useRef<HTMLInputElement>(null),dialog=useRef<HTMLDivElement>(null);
  useEffect(()=>{end.current?.scrollIntoView({block:'nearest'});},[turns]);
  useEffect(()=>{
    if(!open)return;
    const fit=()=>{const v=window.visualViewport,el=dialog.current;if(!el)return;const mobile=window.innerWidth<=700;el.style.top=mobile?`${(v?.offsetTop??0)+8}px`:'';el.style.height=mobile?`${Math.max(200,(v?.height??innerHeight)-16)}px`:'';el.style.bottom=mobile?'auto':'';};
    fit();window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',fit);
    return()=>{window.visualViewport?.removeEventListener('resize',fit);window.visualViewport?.removeEventListener('scroll',fit);};
  },[open]);
  const submit=(question:string,id?:string)=>{
    const clean=question.trim();if(!clean)return;voice.stop();
    const answer=id?answerById(id):answerQuestion(clean,turns.at(-1)?.answer.id);
    setTurns(t=>[...t.slice(-19),{question:clean,answer}]);setDraft('');input.current?.focus();
  };
  const questionButton=(id:string)=>{const q=qaEntries.find(e=>e.id===id);return q?<button key={id} type="button" data-question-id={id} onClick={()=>submit(q.question,id)}>{q.question}</button>:null;};
  const search=draft.trim().length>=2?qaEntries.filter(q=>[q.question,...q.aliases].some(t=>normalizeQuestion(t).includes(normalizeQuestion(draft)))).slice(0,4):[];
  return <Dialog.Root open={open} onOpenChange={value=>{if(!value)setShowConsent(false);onOpenChange(value);}}>
    <Dialog.Trigger asChild><button className={triggerClass} aria-label="問問 Jack"><MessageCircle size={18}/>問問 Jack</button></Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="jack-chat-overlay"/><Dialog.Content ref={dialog} className="jack-chat" onOpenAutoFocus={e=>{e.preventDefault();input.current?.focus();}}>
      <header><div><Dialog.Title>問問 Jack</Dialog.Title><Dialog.Description>從我的經歷和專案裡，挑一題聊聊。</Dialog.Description></div><Dialog.Close className="jack-chat-close" aria-label="關閉問問 Jack"><X size={20}/></Dialog.Close></header>
      <div className="jack-chat-scroll">
        <div className="jack-chat-suggestions" aria-label="推薦問題">{featuredQuestions.map(q=>questionButton(q.id))}</div>
        <details className="jack-chat-help"><summary>我有合作需求</summary>
          <div className="jack-chat-suggestions">{qaEntries.filter(q=>q.project==='workshop').map(q=>questionButton(q.id))}</div>
        </details>
        <details className="jack-chat-help"><summary>這裡如何回答？</summary><p>答案整理自公開作品與履歷，依題名、別名、專案與題意在本機查找，不使用生成式 AI。對話僅保留在此頁面記憶體，不儲存、不上傳。語音辨識另由瀏覽器處理，啟用前會先說明。</p></details>
        <details className="jack-chat-help"><summary>瀏覽全部 {qaEntries.length} 題</summary><div className="jack-chat-suggestions">{qaEntries.map(q=>questionButton(q.id))}</div></details>
        {search.length>0&&<div className="jack-chat-suggestions" aria-label="符合輸入的題目">{search.map(q=>questionButton(q.id))}</div>}
        <div role="log" aria-label="與 Jack 的文字問答" aria-live="polite" aria-relevant="additions">{turns.map((t,i)=><article key={i} className="jack-chat-turn" data-answer-id={t.answer.id}><p className="jack-chat-question"><span className="sr-only">你：</span>{t.question}</p><div className="jack-chat-answer"><strong>Jack</strong><p>{t.answer.text}</p>{t.answer.sources.slice(0,1).map(s=>s.href.startsWith('/')?<Link key={s.href} to={s.href} state={{source:'ask_jack'}} onClick={e=>{
          const view=viewAt(s.href)
          if(view && onStudio && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey){
            e.preventDefault()
            onStudio(view)
          } else if (view) onOpenChange(false)
        }}>{t.answer.project==='workshop'?s.label:'查看來源：'+s.label} ↗</Link>:<a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">查看來源：{s.label}（另開分頁）↗</a>)}<div className="jack-chat-suggestions jack-chat-related" aria-label="延伸問題">{t.answer.relatedIds?.slice(0,2).map(questionButton)}</div></div></article>)}</div><div ref={end}/>
      </div>
      {showConsent&&<section className="jack-voice-consent" aria-label="語音輸入說明"><p>瀏覽器可能把語音送至其線上辨識服務。辨識文字會先填入輸入框，由你確認後送出。</p><button onClick={()=>{setVoiceConsent(true);setShowConsent(false);voice.toggle();}}>同意並開始語音輸入</button><button onClick={()=>{setShowConsent(false);input.current?.focus();}}>繼續打字</button></section>}
      <form onSubmit={e=>{e.preventDefault();submit(draft);}}><label className="sr-only" htmlFor="jack-question">想問 Jack 的問題</label><input id="jack-question" ref={input} value={draft} onChange={e=>setDraft(e.target.value)} maxLength={300} placeholder="想了解我的哪一面？" autoComplete="off"/><button type="button" aria-label={voice.listening?'停止語音輸入':'開始語音輸入'} aria-pressed={voice.listening} disabled={!voice.supported} onClick={()=>voiceConsent?voice.toggle():setShowConsent(true)}>{voice.listening?<Square size={18}/>:<Mic size={20}/>}</button><button type="submit" aria-label="送出問題" disabled={!draft.trim()}><Send size={20}/></button></form>
      <div className="jack-voice-note"><p role="status">{voice.notice||(!voice.supported?'此瀏覽器不支援語音辨識，請直接打字。':'')}</p></div>
      <footer><span>答案整理自公開作品與履歷</span><button disabled={!turns.length} onClick={()=>{voice.stop();setTurns([]);setDraft('');input.current?.focus();}}>清除對話</button></footer>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}
