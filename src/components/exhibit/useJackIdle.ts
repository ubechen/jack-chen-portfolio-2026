import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import type { JackAction } from './jack-types';
const lines = ['嗨！想先看哪件作品？右側導覽機可以直接選。', '想了解我的工作方式？可以點右上角「問問 Jack」。', 'MoldMage 是我和建名精密合作的 AI 圖面處理專題。', '逛累了，也可以到後面的休息區坐坐。'];
type IdleController = { act(action: JackAction): void; rest(): void };
/** Hover hints last six seconds; leaving Jack does not cut the reading time short. */
export function useJackIdle(enabled: boolean, controller: RefObject<IdleController | undefined>) {
  const [bubble,setBubble]=useState('');
  const count=useRef(0),timer=useRef(0),active=useRef(false),animated=useRef(false);
  const stop=useCallback(()=>{clearTimeout(timer.current);setBubble('');active.current=false;if(animated.current)controller.current?.rest();animated.current=false;},[controller]);
  const trigger=useCallback(()=>{
    if(!enabled||document.hidden||active.current)return;
    active.current=true;setBubble(lines[count.current%lines.length]);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){animated.current=true;controller.current?.act(count.current%2?'joy':'wave');}
    count.current++;timer.current=window.setTimeout(stop,6000);
  },[enabled,controller,stop]);
  useEffect(()=>{if(!enabled)stop();const hide=()=>{if(document.hidden)stop();};document.addEventListener('visibilitychange',hide);return()=>{document.removeEventListener('visibilitychange',hide);stop();};},[enabled,stop]);
  return {bubble,trigger};
}
