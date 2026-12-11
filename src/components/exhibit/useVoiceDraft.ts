import { useEffect, useRef, useState } from 'react';
type Recognition = { lang:string; continuous:boolean; interimResults:boolean; onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null; onerror:((event:{error:string})=>void)|null; onend:(()=>void)|null; start():void; stop():void; abort():void };
type VoiceWindow = Window & { SpeechRecognition?:new()=>Recognition; webkitSpeechRecognition?:new()=>Recognition };
/** Optional browser transcription. Answers remain local; speech may use browser services. */
export function useVoiceDraft(open:boolean,onDraft:(text:string)=>void){
  const recognition=useRef<Recognition>();
  const [listening,setListening]=useState(false),[notice,setNotice]=useState('');
  const browser=(typeof window !== 'undefined' ? window : {}) as VoiceWindow;
  const supported=!!(browser.SpeechRecognition||browser.webkitSpeechRecognition);
  const stop=()=>{recognition.current?.abort();recognition.current=undefined;setListening(false);};
  useEffect(()=>{if(!open){recognition.current?.abort();recognition.current=undefined;setListening(false);setNotice('');}return()=>{const r=recognition.current;if(r){r.onresult=r.onerror=r.onend=null;r.abort();recognition.current=undefined;}};},[open]);
  const toggle=()=>{
    if(listening){recognition.current?.stop();return;}
    const Constructor=browser.SpeechRecognition||browser.webkitSpeechRecognition;if(!Constructor)return;
    const r=new Constructor();recognition.current=r;r.lang='zh-TW';r.continuous=false;r.interimResults=false;
    r.onresult=event=>{if(recognition.current!==r)return;onDraft(Array.from(event.results).map(result=>result[0].transcript).join('').slice(0,300));setNotice('已填入文字，確認後按送出。');};
    r.onerror=event=>{if(recognition.current!==r)return;setNotice(event.error==='not-allowed'?'未取得麥克風權限，仍可直接打字。':'未能辨識語音，請重試或直接打字。');setListening(false);};
    r.onend=()=>{if(recognition.current===r){setListening(false);recognition.current=undefined;}};
    try{r.start();setListening(true);setNotice('正在聆聽，說完後會填入輸入框。');}catch{stop();setNotice('目前無法開啟語音，請直接打字。');}
  };
  return {supported,listening,notice,toggle,stop};
}
