import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, List, Home, Move, Coffee, UserRound, ExternalLink, X, Volume2, VolumeX, Sun, Moon, Clock } from 'lucide-react';
import { Portal as TooltipPortal } from '@radix-ui/react-tooltip';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { exhibits, isView, jackIntroduction, jackStrengths, loungeIntroduction, type View, type LightingMode, type MovementDirection } from '@/components/exhibit/data';
import { VisitorActivities, type Activity } from '@/components/exhibit/VisitorActivities';
import { enableSound, playSound } from '@/components/exhibit/sound';
import type { JackAction } from '@/components/exhibit/jack-types';
import { SiteMenu } from '@/components/exhibit/SiteMenu';
import { Reception } from '@/components/exhibit/Reception';
import { AskJack } from '@/components/exhibit/AskJack';
import { useJackIdle } from '@/components/exhibit/useJackIdle';
import '@/components/exhibit/exhibit.css';

type SceneController = { rest(): void; captureEntry(): string; act(action: JackAction): void; goTo(view: View, immediate?: boolean): void; setLighting(mode: LightingMode): void; move(direction: MovementDirection, active: boolean): void; dispose(): void };
type SceneStatus = 'loading' | 'ready' | 'static';
const storageKey = 'jack-exhibit-view-v1';
const lightingStorageKey = 'jack-exhibit-lighting-v1';
const phaseFor = (mode: LightingMode): 'day' | 'night' => mode === 'auto' ? (new Date().getHours() >= 6 && new Date().getHours() < 18 ? 'day' : 'night') : mode;
const remember = (view: View) => { try { sessionStorage.setItem(storageKey, view); } catch { /* Private browsing can disable storage. */ } };

const jackActionLabels: Record<JackAction, string> = { wave: '揮手', joy: '喜', angry: '怒', sad: '哀', delight: '樂', photo: '拍張照', coffee: '喝杯咖啡', cycle: '騎車' };
const jackActionMessages: Record<JackAction, string> = {
  wave: 'Jack 向你揮手。', joy: 'Jack 露出開心的表情。', angry: 'Jack 皺起眉頭。', sad: 'Jack 露出難過的表情。', delight: 'Jack 開懷大笑。', photo: 'Jack 拿起相機拍照。', coffee: 'Jack 正在準備咖啡。', cycle: 'Jack 騎上腳踏車。',
};
const JackInteractions = ({ actions, action, onAct }: { actions: JackAction[]; action: JackAction | null; onAct: (action: JackAction) => void }) => (
  <section className="exhibit-interactions" aria-label="和 Jack 互動">
    <h3>和 Jack 互動</h3>
    <div className="exhibit-interaction-buttons" role="group" aria-label="Jack 的動作">
      {actions.map(value => <Button key={value} type="button" variant="contactLink" size="sm" aria-pressed={action === value} onClick={() => onAct(value)}><span className="relative z-10">{jackActionLabels[value]}</span></Button>)}
    </div>
    <p className="exhibit-action-status" role="status" aria-live="polite" aria-atomic="true">{action ? jackActionMessages[action] : ''}</p>
  </section>
);

const ExhibitPreview = () => {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<SceneController>();
  const currentView = useRef<View>('entry');
  const movingRef = useRef(false);
  const statusRef = useRef<SceneStatus>('loading');
  const selectRef = useRef<(view: View) => void>(() => undefined);
  const heading = useRef<HTMLHeadingElement>(null);
  const dialogContainer = useRef<HTMLDivElement>(null);
  const entryButton = useRef<HTMLButtonElement>(null);
  const listButton = useRef<HTMLButtonElement>(null);
  const focusOnArrival = useRef(false);
  const restoreFocus = useRef(false);
  const currentLighting = useRef<LightingMode>('auto');
  const [lighting, setLighting] = useState<LightingMode>('auto');
  const [phase, setPhase] = useState<'day' | 'night'>('day');
  const [view, setView] = useState<View>('entry');
  const [activity, setActivity] = useState<Activity>(null);
  const [receptionOpen,setReceptionOpen]=useState(false);
  const [introIndex,setIntroIndex]=useState(0);
  const [introPaused,setIntroPaused]=useState(false);
  const introductions=[{id:'moldmage' as View,name:'MoldMage',text:'想看看我怎麼和模具廠一起改報價流程嗎？'},{id:'angleasy' as View,name:'Angleasy',text:'想看看感測器如何搭配居家運動體驗嗎？'},{id:'babyflow' as View,name:'BabyFlow',text:'想看看我怎麼設計寶寶的日常照護紀錄嗎？'}];
  const introduction=introductions[introIndex];
  const [sound, setSound] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [siteMenuOpen,setSiteMenuOpen]=useState(false);
  useEffect(()=>{if(view!=='entry'||introPaused||chatOpen||siteMenuOpen||receptionOpen||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>{if(!document.hidden)setIntroIndex(i=>(i+1)%3);},12000);return()=>clearInterval(timer);},[view,introPaused,chatOpen,siteMenuOpen,receptionOpen]);
  useEffect(() => () => enableSound(false), []);
  const [actionMessage, setActionMessage] = useState('');
  const [action, setAction] = useState<JackAction | null>(null);
  const [status, setStatus] = useState<SceneStatus>('loading');
  const [moving, setMoving] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  
  const {bubble: idleBubble, trigger: hoverJack} = useJackIdle(status === 'ready' && !moving && !activity && !listOpen && !chatOpen && !siteMenuOpen && !receptionOpen, controller);
  const hoverJackRef = useRef(hoverJack);hoverJackRef.current=hoverJack;
  const selectedIndex = exhibits.findIndex(exhibit => exhibit.id === view);
  const selected = exhibits[selectedIndex];
  const previousExhibit = selected ? exhibits[(selectedIndex + exhibits.length - 1) % exhibits.length] : exhibits[exhibits.length-1];
  const nextExhibit = selected ? exhibits[(selectedIndex + 1) % exhibits.length] : exhibits[0];

  useEffect(() => { if (dialogContainer.current) dialogContainer.current.scrollTop = 0; }, [view]);

  const act = (next: JackAction) => { if (statusRef.current !== 'ready' || movingRef.current) return; if(next === 'coffee'){setActivity('coffee');return;} controller.current?.act(next); if(next === 'photo')setActivity('photo'); };

  const changeLighting = (mode: LightingMode) => {
    currentLighting.current = mode;
    setLighting(mode);
    setPhase(phaseFor(mode));
    try { sessionStorage.setItem(lightingStorageKey, mode); } catch { /* Storage is optional. */ }
    controller.current?.setLighting(mode);
  };
  const stopMovement = useCallback(() => {
    for (const direction of ['forward', 'backward', 'left', 'right'] as const) controller.current?.move(direction, false);
  }, []);

  useEffect(() => {
    let saved: LightingMode = 'auto';
    try { const value = sessionStorage.getItem(lightingStorageKey); if (value === 'auto' || value === 'day' || value === 'night') saved = value; } catch { /* Storage is optional. */ }
    currentLighting.current = saved;
    setLighting(saved);
    setPhase(phaseFor(saved));
    const timer = window.setInterval(() => setPhase(phaseFor(currentLighting.current)), 60_000);
    window.addEventListener('blur', stopMovement);
    return () => { clearInterval(timer); window.removeEventListener('blur', stopMovement); stopMovement(); };
  }, [stopMovement]);

  const updateStatus = useCallback((next: SceneStatus) => { statusRef.current = next; setStatus(next); }, []);
  const arrive = useCallback(() => { movingRef.current = false; setMoving(false); }, []);
  const choose = useCallback((next: View) => {
    if (movingRef.current) return;
    stopMovement();
    playSound('select');
    currentView.current = next;
    setAction(null);
    setView(next);
    remember(next);
    setListOpen(false);
    focusOnArrival.current = true;
    const shouldMove = statusRef.current === 'ready' && !!controller.current;
    movingRef.current = shouldMove;
    setMoving(shouldMove);
    controller.current?.goTo(next);
  }, [stopMovement]);
  selectRef.current = choose;

  useEffect(() => {
    let saved: View = currentView.current;
    try { const value = sessionStorage.getItem(storageKey); if (isView(value)) saved = value; } catch { /* Storage is optional. */ }
    currentView.current = saved;
    setView(saved);
    let cancelled = false;
    let instance: SceneController | undefined;
    updateStatus('loading');
    const fail = () => { if (!cancelled) { instance?.dispose(); controller.current = undefined; setAction(null); updateStatus('static'); arrive(); } };
    import('../components/exhibit/scene').then(async ({ createExhibit }) => {
      if (cancelled || !host.current) return;
      instance = await createExhibit(host.current, {
        initialView: currentView.current,
        initialLighting: currentLighting.current,
        onLightingChange: (next: 'day' | 'night') => { if (!cancelled) setPhase(next); },
        onActionMessage: (message: string) => { if (!cancelled) setActionMessage(message); },
        onActionChange: (next: JackAction | null) => { if (!cancelled && (currentView.current === 'jack' || currentView.current === 'lounge')) setAction(next); },
        onSelect: (next: View) => { if (!cancelled) selectRef.current(next); },
        onArrive: () => { if (!cancelled) arrive(); },
        onInformation: () => { if(!cancelled)setReceptionOpen(true); },
        onJackHover: () => { if (!cancelled) hoverJackRef.current(); },
        onFailure: fail,
      });
      if (cancelled) { instance.dispose(); return; }
      if (statusRef.current === 'static') { instance.dispose(); return; }
      controller.current = instance;
      updateStatus('ready');
      // Selection may change while textures are loading; use the latest destination.
      instance.goTo(currentView.current, true);
      instance.setLighting(currentLighting.current);
    }).catch(fail);
    return () => { cancelled = true; instance?.dispose(); controller.current = undefined; };
  }, [updateStatus, arrive]);

  useEffect(() => {
    if (moving || !focusOnArrival.current || (view === 'free' && status === 'loading')) return;
    focusOnArrival.current = false;
    const frame = requestAnimationFrame(() => {
      if (restoreFocus.current) {
        restoreFocus.current = false;
        entryButton.current?.focus({ preventScroll: true });
      } else if (view === 'free') {
        const target = status === 'ready' ? host.current?.querySelector('canvas') : listButton.current;
        target?.focus({ preventScroll: true });
      } else heading.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [view, moving, status]);

  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (chatOpen || siteMenuOpen || receptionOpen) return;
      if (activity) {setActivity(null);return;}
      if (listOpen) { setListOpen(false); listButton.current?.focus(); return; }
      if (currentView.current === 'entry') return;
      movingRef.current = false;
      restoreFocus.current = true;
      choose('entry');
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [listOpen, choose, activity, chatOpen, siteMenuOpen, receptionOpen]);

  const returnHome = () => { movingRef.current = false; restoreFocus.current = true; choose('entry'); };
  const panelNavigation = (<><button className="exhibit-panel-close" aria-label="關閉面板並自由探索" onClick={()=>choose('free')}><X aria-hidden="true"/></button><nav className="exhibit-panel-nav" aria-label="展品導覽">
                  <Button variant="contactLink" size="sm" onClick={returnHome}><span className="relative z-10 flex items-center gap-2"><Home aria-hidden="true" />回入口</span></Button>
                  <div className="exhibit-panel-steps">
                    {[{ destination: previousExhibit, direction: '上一個', Icon: ArrowLeft }, { destination: nextExhibit, direction: '下一個', Icon: ArrowRight }].map(({ destination, direction, Icon }) => <Tooltip key={direction} delayDuration={150}>
                      <TooltipTrigger asChild><Button variant="contactLink" size="icon" aria-label={`${direction}展品：${destination.title}`} onClick={() => choose(destination.id)}><span className="relative z-10"><Icon aria-hidden="true" /></span></Button></TooltipTrigger>
                      <TooltipPortal><TooltipContent side="top">{direction}：{destination.title}</TooltipContent></TooltipPortal>
                    </Tooltip>)}
                  </div>
                </nav></>);
  const fallback = status !== 'ready';

  return (
    <div className={`exhibit-page exhibit-view-${view} ${moving ? 'is-travelling' : ''} ${action === 'coffee' ? 'is-serving-coffee' : ''}`} data-render-mode={status} data-lighting={phase}>

      <VisitorActivities activity={activity} onClose={()=>{setActivity(null);controller.current?.rest();}} onPhoto={()=>controller.current?.rest()} onCoffee={()=>{controller.current?.act('coffee');setActivity(null);}} night={phase==='night'} background={()=>controller.current?.captureEntry()} />
      <Head>
        <title>Jack Chen Portfolio 2026｜互動產品展館</title>
        <meta name="description" content="走進 Jack 的產品展館，認識 B2B／AI 產品經理求職方向與 MoldMage 企業合作案例。" />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <header className="exhibit-header">
        <Link to="/" className="exhibit-brand" aria-label="回作品集首頁"><span aria-hidden="true" className="exhibit-monogram">J<span /></span></Link>
        <div className="exhibit-identity">
          <h1>Jack Chen <span>陳泰運</span></h1><p className="exhibit-job-direction">求職方向 · B2B／AI 產品經理</p>
        </div>

      <div className="exhibit-header-actions"><Link className="exhibit-resume-link" to="/resume">履歷</Link>      <SiteMenu open={siteMenuOpen} onOpenChange={open=>{stopMovement();setSiteMenuOpen(open);}}/>
      <AskJack open={chatOpen} onOpenChange={open=>{stopMovement();setChatOpen(open);}} /></div></header>

      <main className="exhibit-main" aria-label="Jack 產品展館">
        <div className="exhibit-stage" aria-label="可互動的 3D 展館">
          <picture className={`exhibit-fallback ${fallback ? '' : 'is-hidden'}`} aria-hidden={!fallback}>
            <source media="(max-width: 700px)" srcSet={`${import.meta.env.BASE_URL}exhibit/entry-mobile${phase === 'night' ? '-night' : ''}.png`} />
            <img src={`${import.meta.env.BASE_URL}exhibit/entry-desktop${phase === 'night' ? '-night' : ''}.png`} alt="Jack 站在展館入口左側，MoldMage 圖面處理展台在他身後，右側是服務型機器人展台。" />
          </picture>
          <div ref={host} className="exhibit-canvas-host" />
          <Reception open={receptionOpen} onOpenChange={open=>{stopMovement();setReceptionOpen(open);}}/>
          <div className="exhibit-toolbar" role="toolbar" aria-label="展館控制">
            <span className="sr-only" role="status">{status === 'ready' ? '3D 展館已就緒' : status === 'static' ? '靜態瀏覽' : '正在開啟展館…'}</span>
            <button className="exhibit-tool" title={sound?'關閉音效':'開啟音效'} aria-label={sound?'關閉音效':'開啟音效'} aria-pressed={sound} onClick={()=>{enableSound(!sound);setSound(!sound);if(!sound)playSound('arrival');}}>{sound?<Volume2/>:<VolumeX/>}</button>
            <Select value={lighting} onValueChange={value=>changeLighting(value as LightingMode)}><SelectTrigger className="exhibit-tool exhibit-light-trigger" aria-label="展館光線模式" title="展館光線">{lighting==='night'?<Moon/>:lighting==='day'?<Sun/>:<Clock/>}</SelectTrigger><SelectContent className="exhibit-light-menu"><SelectItem value="auto"><span><Clock/>跟隨時間</span></SelectItem><SelectItem value="day"><span><Sun/>白天</span></SelectItem><SelectItem value="night"><span><Moon/>夜晚</span></SelectItem></SelectContent></Select>
            <button ref={listButton} className="exhibit-tool" title="展品清單" aria-label="展品清單" aria-expanded={listOpen} aria-controls="exhibit-list" onClick={()=>setListOpen(!listOpen)}><List/></button>
          </div>
          {listOpen && <aside id="exhibit-list" className="exhibit-list" aria-label="展品清單">
            <div className="exhibit-list-heading"><strong>選一件作品</strong><button onClick={() => { setListOpen(false); listButton.current?.focus(); }} aria-label="關閉展品清單"><X size={18} /></button></div>
            {exhibits.map(exhibit => <button key={exhibit.id} disabled={moving} onClick={() => choose(exhibit.id)}><img src={exhibit.thumbnail} alt="" width={48} height={38}/><span>{exhibit.title}</span><ArrowRight aria-hidden="true" size={16} /></button>)}
            <div className="exhibit-list-lounge"><button disabled={moving} onClick={() => choose('directory')}><span>完整展館導覽 · 入口導覽機</span><ArrowRight size={16}/></button><button disabled={moving} onClick={() => choose('lounge')}><span><Coffee aria-hidden="true" size={16} />展館休息區</span><ArrowRight aria-hidden="true" size={16} /></button></div>
          </aside>}
          {view === 'free' && <>
            <p className="exhibit-pan-hint"><Move aria-hidden="true" size={15} />{status === 'ready' ? <><span className="exhibit-desktop-instructions">↑↓ 前後 · ←→ 左右 · WASD · 左鍵環看 · 滾輪縮放 · 中鍵平移</span><span className="exhibit-mobile-instructions">單指環看 · 雙指縮放 · 方向鍵移動</span></> : '從展品清單選擇案例'}</p>
            {status === 'ready' && <div className="exhibit-move-pad" role="group" aria-label="展館移動控制">
              {([{ direction: 'forward', label: '向前移動', Icon: ArrowUp }, { direction: 'left', label: '向左移動', Icon: ArrowLeft }, { direction: 'backward', label: '向後移動', Icon: ArrowDown }, { direction: 'right', label: '向右移動', Icon: ArrowRight }] as const).map(({ direction, label, Icon }) => <button
                key={direction} className={`exhibit-move-${direction}`} aria-label={label}
                onPointerDown={event => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); controller.current?.move(direction, true); }}
                onPointerUp={() => controller.current?.move(direction, false)}
                onPointerCancel={() => controller.current?.move(direction, false)}
                onLostPointerCapture={() => controller.current?.move(direction, false)}
                onKeyDown={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); controller.current?.move(direction, true); } }}
                onKeyUp={event => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); controller.current?.move(direction, false); } }}
                onBlur={() => controller.current?.move(direction, false)}
              ><Icon aria-hidden="true" size={20} /></button>)}
            </div>}
          </>}
          {(selected || view === 'lounge') && !moving && status === 'ready' && <p className="exhibit-dock-hint"><Move aria-hidden="true" size={14} /><span className="exhibit-desktop-instructions">左鍵環看 · 滾輪縮放 · 中鍵平移</span><span className="exhibit-mobile-instructions">單指環看 · 雙指縮放</span></p>}
        </div>
          {(actionMessage || idleBubble) && <aside className="exhibit-idle-bubble" aria-label="Jack 的小提醒"><span>Jack</span>{actionMessage || idleBubble}</aside>}

        <div ref={dialogContainer} className={`exhibit-dialog-wrap ${view === 'entry' ? 'is-entry' : ''} ${view === 'free' ? 'is-free' : ''} ${selected || view === 'directory' || view === 'lounge' || view === 'jack' ? 'is-exhibit' : ''}`}>
          {moving ? <section className="exhibit-dialog exhibit-travel" aria-live="polite"><span className="exhibit-travel-dot" /><p>Jack 正帶你{view === 'entry' ? '回到入口' : view === 'jack' ? '走近一點' : `前往 ${view === 'lounge' ? '展館休息區' : view === 'directory' ? '入口導覽機' : selected?.title ?? '展館'}`}…</p><button onClick={() => controller.current?.goTo(view, true)}>略過移動</button></section>
            : view === 'free' ? <nav className="exhibit-free-dock" aria-label="展館導覽"><Button variant="contactLink" onClick={() => choose('jack')}><span className="relative z-10 flex items-center gap-2"><UserRound aria-hidden="true" />找 Jack</span></Button><Button variant="contactLink" onClick={returnHome}><span className="relative z-10 flex items-center gap-2"><Home aria-hidden="true" />回入口</span></Button></nav>
              : view === 'directory' ? <section className="exhibit-dialog exhibit-plaque" aria-labelledby="exhibit-dialog-title">
                {panelNavigation}<h2 id="exhibit-dialog-title" ref={heading} tabIndex={-1}>入口導覽機</h2><p className="exhibit-subtitle">選一件想看的作品，Jack 帶你前往。</p>
                <div className="exhibit-directory-options">{exhibits.map(item=><button key={item.id} onClick={()=>choose(item.id)}><img src={item.thumbnail} alt=""/><span>{item.title}</span><ArrowRight size={16}/></button>)}</div>
              </section> : selected ? <section className="exhibit-dialog exhibit-plaque" aria-labelledby="exhibit-dialog-title">
                {panelNavigation}
                <div className="exhibit-plaque-top">
                  <img className="exhibit-thumbnail" src={selected.thumbnail} alt={selected.thumbnailAlt} width={110} height={90} />
                  <div><h2 id="exhibit-dialog-title" ref={heading} tabIndex={-1}>{selected.title}</h2><p className="exhibit-subtitle">{selected.subtitle}</p></div>
                </div>
                <p className="exhibit-description">{selected.description}</p>
                <div className="exhibit-actions">
                  {selected.path && <Button asChild variant="heroOutline"><Link to={selected.path}><span className="relative z-10 flex items-center gap-2">看完整案例<ArrowRight aria-hidden="true" /></span></Link></Button>}
                  {selected.externalLinks?.map(link => <Button asChild key={link.href} variant="heroOutline"><a href={link.href} target="_blank" rel="noopener noreferrer"><span className="relative z-10 flex items-center gap-2">{link.label}<ExternalLink aria-hidden="true" /><span className="sr-only">（另開新分頁）</span></span></a></Button>)}
                  <Button variant="contactLink" onClick={() => choose('free')}><span className="relative z-10">自由探索</span></Button>
                </div>
              </section> : view === 'lounge' ? <section className="exhibit-dialog exhibit-plaque" aria-labelledby="exhibit-dialog-title">
                {panelNavigation}
                <h2 id="exhibit-dialog-title" ref={heading} tabIndex={-1}>展館休息區</h2>
                <p className="exhibit-description">{loungeIntroduction}</p>
                <div className="exhibit-actions">
                  <Button asChild variant="heroOutline"><Link to="/about-v1"><span className="relative z-10 flex items-center gap-2">更多關於我<ArrowRight aria-hidden="true" /></span></Link></Button>
                  <Button variant="contactLink" onClick={() => choose('free')}><span className="relative z-10">自由探索</span></Button>
                </div>
                {status === 'ready' && !moving && <JackInteractions actions={['photo', 'coffee', 'cycle']} action={action} onAct={act} />}
              </section> : <section onMouseEnter={()=>setIntroPaused(true)} onMouseLeave={()=>setIntroPaused(false)} onFocusCapture={()=>setIntroPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setIntroPaused(false);}} className={`exhibit-dialog ${view === 'jack' ? 'exhibit-plaque' : ''}`} aria-labelledby="exhibit-dialog-title">
                {view === 'jack' && panelNavigation}
                {view !== 'entry' && <p className="exhibit-eyebrow">{view === 'jack' ? 'MEET YOUR GUIDE' : 'PROJECT EXHIBIT'}</p>}
                <h2 id="exhibit-dialog-title" ref={heading} tabIndex={-1}>{view === 'entry' ? `嗨，我是 Jack。${introduction.text}` : '認識 Jack'}</h2>
                {view === 'jack' && <>
                  <div className="exhibit-jack-direction"><span>目前求職方向</span><strong>B2B／AI 產品經理</strong></div>
                  <p className="exhibit-description">{jackIntroduction}</p>
                  <dl className="exhibit-jack-strengths">{jackStrengths.map(item=><div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl>
                </>}
                <div className="exhibit-actions">
                  {view === 'entry' ? <>
                    <div className="exhibit-entry-explore" role="group" aria-label="選擇導覽方式">
                      <Button ref={entryButton} variant="heroOutline" onClick={() => choose(introduction.id)}><span className="relative z-10 flex items-center gap-2">看 {introduction.name}<ArrowRight aria-hidden="true" /></span></Button>
                      <Button variant="contactLink" onClick={() => choose('free')}><span className="relative z-10">自己逛</span></Button>
                    </div>
                    <div className="exhibit-entry-intro"><Button variant="contactLink" onClick={() => choose('jack')}><span className="relative z-10">認識 Jack</span></Button></div>
                  </> : view === 'jack' ? <>
                    <Button asChild variant="heroOutline"><Link to="/about"><span className="relative z-10">看我的工作方式</span></Link></Button>
                    <Button asChild variant="contactLink"><Link to="/resume"><span className="relative z-10">看履歷</span></Link></Button>
                    <Button variant="contactLink" onClick={()=>choose('free')}><span className="relative z-10">自由探索</span></Button>
                  </> : null}
                </div>
                {view === 'jack' && status === 'ready' && !moving && <JackInteractions actions={['wave', 'joy', 'angry', 'sad', 'delight']} action={action} onAct={act} />}
              </section>}
        </div>
      </main>
    </div>
  );
};
export default ExhibitPreview;
