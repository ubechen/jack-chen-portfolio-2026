import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import SearchHead from "@/components/SearchHead";
import * as Dialog from '@radix-ui/react-dialog';
import * as Menu from '@radix-ui/react-dropdown-menu';
import {
  bedtime,
  clockMinute,
  timeLabel,
  period,
  getLighting,
  isDark,
  type Lighting,
} from '../campus/lighting';
import {
  Baby,
  Gamepad2,
  TreePine,
  ScanEye,
  LayoutGrid,
  DoorOpen,
  FlaskConical,
  Laptop,
  Armchair,
  Mountain,
  RotateCcw,
  Flame,
  Snowflake,
  MonitorPlay,
  Facebook,
  Youtube,
  LocateFixed,
  Camera,
  ArrowRight,
  Ban,
  ArrowUpRight,
  Map,
  Sun,
  Moon,
  Music2,
  VolumeX,
  Volume2,
  Home,
  UserRound,
  Footprints,
  Shirt,
  PawPrint,
  Bird,
  Cat,
  Dog,
  Clock3,
  Check,
  X,
  Stamp,
  Compass,
  MessageCircle,
  ChevronRight,
  Coffee,
  Bike,
  Info,
  Keyboard,
} from 'lucide-react';
import portrait from '../assets/portrait-jack.webp';
import { angleasyFacebook } from '../content/productReferences';
import { SelfieEditor } from '../campus/SelfieEditor';
import { AskJack } from '../components/exhibit/AskJack';
import { SiteMenu, ReadingDirectory } from '../components/exhibit/SiteMenu';
import { useSharedWishes } from '../campus/sharedWishes';
import { Christmas } from '../campus/WishPanel';
import { readHoliday, saveHoliday, type Holiday } from '../campus/season';
import { Reception } from '../components/exhibit/Reception';
import { exhibits, jackIntroduction, jackStrengths } from '../components/exhibit/data';
import { defaults, readOutfit } from '../campus/visitor';
import { DrinkIcon, DrinkMenu, SnackIcon } from '../campus/Drinks';
import { bites, dailyPlate, type Snack, type Drink, type Temperature } from '../campus/menu';
import { CharacterStudio } from '../campus/Outfit';
import type { GuideView } from '../campus/guideCamera';
import { CampusMap } from '../campus/Map';
import { mapHelpMs } from '../campus/plan';
import { GuideMenu, WalkControls } from '../campus/WalkingGuide';
import { face, readInterest, rememberInterest, type Interest, type Walk } from '../campus/visits';
import { Postcard } from '../campus/Postcard';
import { soundtrack, type SoundState } from '../campus/audio';
import { byId, places, stools, homes, type Point, type Stop } from '../campus/navigation';
import { isModuleLoadError } from '../lib/pageRecovery';
import type { Campus as Controller, Status, SelfieView } from '../campus/engine';
import spec from '../campus/campus.json';
import '../components/exhibit/exhibit.css';
import '../campus/campus.css';

import type { StudioView } from '../content/studioRoutes';
import type { Entry } from '../components/studio/events';

const PlayLab = lazy(() => import('../components/playlab/PlayLab'));
const Studio = lazy(() => import('../components/studio/Studio'));
const { decision } = spec;
const viewpoints = [
  ['plan', '全園俯視', LayoutGrid],
  ['entrance', '拱門入口', DoorOpen],
  ['lab', 'AI 實驗室', FlaskConical],
  ['products', '產品展區', Laptop],
  ['studio', '工作室', Armchair],
  ['cafe', '咖啡庭院', Coffee],
  ['overlook', '城市觀景台', Mountain],
] as const;
function CityCredit() {
  return (
    <div className="cp-city-credit">
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
        © OpenStreetMap contributors
      </a>
      <span aria-hidden="true">·</span>
      <a href={import.meta.env.BASE_URL + 'city/sources.html'} target="_blank" rel="noreferrer"
        aria-label="查看信義區街廓資料來源、授權與下載（另開分頁）">
        白模所與資料來源
      </a>
    </div>
  );
}

const selfieViews: Record<SelfieView, string> = {
  here: '原地取景',
  view: '眼前的城市',
  city: '信義天際線',
  wheel: '摩天輪',
  hotel: '圓山飯店',
  cable: '貓空纜車',
  port: '台北港',
};
type Panel = Stop | 'christmas' | 'garage' | 'menu' | 'chat' | 'controls' | 'selfie' | null;
const title = (id: Panel) =>
  id === 'christmas'
    ? '聖誕許願樹'
    : id === 'selfie'
      ? '訪客自拍'
      : id === 'controls'
        ? '園區操作說明'
        : id === 'jack'
          ? '認識 Jack'
          : id === 'directory'
            ? '園區導覽'
            : id === 'booth'
              ? '拍貼機 · 園區紀念卡'
              : byId(id as Stop)?.name;
function ViewingTip() {
  return (
    <p className="cp-viewing-tip">
      <MonitorPlay aria-hidden="true" />
      <span className="cp-device-tip">電腦版體驗最佳</span>
      <span className="cp-size-tip">建議解析度 1280 × 720 以上</span>
    </p>
  );
}
const loadingSteps = ['載入園區資源', '建立 3D 展區', '準備參觀角色', '準備開場畫面'];

function CampusProgress({ step }: { step: number }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const timer = window.setInterval(() => setSeconds(Math.floor((performance.now() - start) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="cp-progress">
      <div role="status">
        <span>{loadingSteps[step - 1]}…</span>
        <strong>{step} / {loadingSteps.length}</strong>
      </div>
      <div className="cp-steps" aria-hidden="true">
        {loadingSteps.map((label, i) => (
          <i key={label} className={i + 1 < step ? 'complete' : i + 1 === step ? 'active' : ''} />
        ))}
      </div>
      {seconds >= 6 && <small>已等待 {seconds} 秒，可先閱讀下方內容。</small>}
    </div>
  );
}

declare const __CAMPUS_STILLS__: Record<string, string>;
const albumKey = 'campus-stamps-v1';
let album: string[] = [];
export default function Campus() {
  const canvas = useRef<HTMLCanvasElement>(null),
    engine = useRef<Controller>(),
    audio = useRef<ReturnType<typeof soundtrack>>();
  const [loadingStep, setLoadingStep] = useState(1);
  const [render, ready] = useState('loading'),
    [panel, setPanel] = useState<Panel>(null);
  const [status, set] = useState<Status>({ mode: 'entry' });
  const [interest, setInterest] = useState<Interest>();
  const [guideMenu, setGuideMenu] = useState<'routes' | 'projects'>();
  function chooseInterest(id?: Interest) {
    setInterest(id);
    rememberInterest(id);
  }
  function startWalk(walk: Walk) {
    if (!ok || check || status.activity) return;
    if (walk.interest) chooseInterest(walk.interest);
    mapWait.current = false;
    returnFromChat.current = false;
    open(null);
    engine.current.lead(walk);
  }
  // The static HTML doesn't know the visitor's time or holiday preference yet.
  const [lighting, selectLighting] = useState<Lighting>(),
    [night, darken] = useState(false),
    [sound, setSound] = useState<SoundState>('waiting'),
    [guest, choose] = useState(false);
  const [holiday, setHoliday] = useState<Holiday>({ enabled: false, music: false, wish: '' });
  const board = useSharedWishes(holiday.enabled, panel === 'christmas');
  useEffect(() => {
    if (holiday.enabled) engine.current?.sharedWishes(board.cards.slice(0, 6).map((card) => card.message));
  }, [board.cards, holiday.enabled, render]);
  const [persistent, setPersistent] = useState(true);
  function updateHoliday(value: Holiday, play = false) {
    setHoliday(value);
    setPersistent(saveHoliday(value));
    engine.current?.holiday(value);
    audio.current?.christmas(value.music);
    if (play && !playing) audio.current?.on(true);
  }
  const playing = sound === 'playing';
  const soundHint = {
    muted: '開啟音效',
    playing: '關閉音效',
    waiting: '點一下園區即可播放音樂',
    unavailable: '裝置不支援音效',
  }[sound];
  const [touchDevice, setTouchDevice] = useState(false);
  const [minute, setMinute] = useState(720);
  const lastLightUpdate = useRef(0);
  function chooseTime(mode: Lighting, value = clockMinute(mode)) {
    selectLighting(mode);
    setMinute(value);
    try {
      if (mode === 'custom') localStorage.setItem('campus-minute', String(value));
      localStorage.setItem('campus-lighting', mode);
    } catch {
      /* Keep the current session working in private browsing. */
    }
  }
  const [portraitPhoto, setPortraitPhoto] = useState('');
  const [portraitInset, setPortraitInset] = useState('');
  const [backdrop, setBackdrop] = useState<SelfieView>('here');
  const [photoView, setPhotoView] = useState<SelfieView>('here');
  function takeSelfie(view: SelfieView, inset = '') {
    if (panel === 'selfie') {
      open(null);
      engine.current.pause(false);
    }
    engine.current.selfie((png) => {
      setBackdrop(view);
      setPhotoView(view);
      audio.current.shutter();
      setPortraitPhoto(png);
      setPortraitInset(inset);
      openRef.current('selfie');
    }, view);
  }
  const [answer, select] = useState(-1);
  const [snack, chooseSnack] = useState<Snack>();
  const special = dailyPlate(night);
  const [temperature, setTemperature] = useState<Temperature>('hot');
  const [coffee, brew] = useState<Drink | ''>(''),
    [stamps, collect] = useState<string[]>([]),
    [outfit, change] = useState(defaults);
  const { hash, key: routeKey } = useLocation();
  const opener = useRef<HTMLElement>(),
    openRef = useRef<(id: Panel) => void>();
  const { mode, going, near } = status,
    check = mode === 'inspect',
    ok = render === 'ready';
  const sleeping = bedtime(minute / 60);
  const item = exhibits.find((e) => e.id === panel);
  const [studioView, setStudioView] = useState<StudioView>('studio');
  const [studioSource, setStudioSource] = useState<Entry>('3d_studio');
  const returnFromChat = useRef(false);
  function open(id: Panel, destination: StudioView = 'studio', source: Entry = '3d_studio') {
    setGuideMenu(undefined);
    if (id === 'studio') {
      setStudioView(destination);
      setStudioSource(source);
      returnFromChat.current = false;
    }
    if (id === 'bench' || id === 'terrace') {
      if (ok && !status.activity && near === id) engine.current.act('sit');
      return;
    }
    if (!panel && id) {
      opener.current = id === 'studio'
        ? document.querySelector<HTMLButtonElement>('.cp-arrival') ?? canvas.current
        : document.activeElement as HTMLElement;
    }
    if (id === 'directory' && ok) setMapPosition(engine.current.location());
    if (id === 'moldmage') select(-1);
    if (id === 'cafe') brew('');
    if (id === 'bar') chooseSnack(undefined);

    if (exhibits.some((e) => e.id === id) && !album.includes(id)) {
      album = [...album, id];
      collect(album);
      audio.current?.stamp();
      try {
        sessionStorage.setItem(albumKey, JSON.stringify(album));
      } catch {
        /* session memory */
      }
    }
    if (id !== 'selfie') {
      setPortraitPhoto('');
      setPortraitInset('');
    }
    setViewpoint(undefined);
    setPanel(id);
  }
  openRef.current = open;
  useEffect(() => {
    if (panel || check || !ok) return;
    function help(e: KeyboardEvent) {
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) {
        e.preventDefault();
        openRef.current('controls');
      }
    }
    window.addEventListener('keydown', help);
    return () => window.removeEventListener('keydown', help);
  }, [panel, check, ok]);
  useEffect(() => {
    const preferences = readHoliday();
    setInterest(readInterest());
    const sound = soundtrack(setSound, preferences.music);
    audio.current = sound;
    setHoliday(preferences);
    const savedLight = getLighting();
    darken(isDark(savedLight));
    // iPadOS can identify itself as a desktop Mac with a trackpad attached.
    setTouchDevice(
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
        matchMedia('(hover: none) and (pointer: coarse)').matches ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    );
    selectLighting(savedLight);
    setMinute(clockMinute(savedLight));
    try {
      const saved = JSON.parse(sessionStorage.getItem(albumKey));
      if (Array.isArray(saved)) album = saved.filter((id) => exhibits.some((e) => e.id === id));
    } catch {
      /* private session */
    }
    collect(album);
    let alive = true,
      controller: Controller;
    const lost = () => {
      if (alive) ready('static');
    };
    import('../campus/engine')
      .catch((error) => {
        if (!isModuleLoadError(error)) throw error;
        if (alive) window.showPageRecovery(true);
        return null;
      })
      .then(async (module) => {
        if (!alive || !module) return;
        controller = await module.createCampus(canvas.current, {
          loading: async (step) => {
            if (!alive) return;
            flushSync(() => setLoadingStep(step));
            // Let the browser paint the new step before synchronous 3D scene construction.
            if (step !== 3 && !document.hidden)
              await new Promise<void>((resolve) => requestAnimationFrame(() => window.setTimeout(resolve, 0)));
          },
          state: (s) => alive && set(s),
          open: (id) => openRef.current(id),
          step: sound.step,
          greet: sound.greet,
          chirp: sound.chirp,
          hushPets: sound.hushPets,
          lost,
        });
        if (!alive) {
          controller.dispose();
          return;
        }
        engine.current = controller;
        const guest = readOutfit();
        controller.outfit(guest);
        change(guest);
        ready('ready');
      })
      .catch((e) => {
        console.warn('Campus unavailable', e);
        lost();
      });
    return () => {
      alive = false;
      controller?.dispose();
      sound.dispose();
    };
  }, []);
  useEffect(() => {
    if (hash === '#play-lab') openRef.current('media');
    if (hash === '#collection') openRef.current('collection');
  }, [hash, routeKey]);
  const [mapPosition, setMapPosition] = useState<Point>(spec.spawn.visitor as Point);
  const [mapHelp, setMapHelp] = useState(false);
  const [viewpoint, setViewpoint] = useState<GuideView>();
  const preview = ok && panel === 'directory' ? viewpoint : undefined;
  const readingMap = panel === 'directory' && !preview;
  function visitPreview() {
    if (!preview) return;
    mapWait.current = false;
    engine.current.visitView(preview);
    open(null);
  }
  useEffect(() => {
    if (ok) engine.current.preview(preview);
  }, [ok, preview]);
  useEffect(() => {
    if (!ok) return;
    function sync() {
      const value = lighting === 'auto' ? clockMinute(lighting) : minute;
      if (lighting === 'auto') setMinute(value);
      lastLightUpdate.current = performance.now();
      const dark = isDark(lighting, value / 60);
      darken(dark);
      audio.current?.light(dark);
      engine.current?.light(dark, value / 60);
    }
    // Dragging updates the clock label immediately. Coalesce full skydome
    // texture uploads while the thumb moves.
    if (lighting === 'custom') {
      const timer = window.setTimeout(sync, Math.max(0, 86 - (performance.now() - lastLightUpdate.current)));
      return () => window.clearTimeout(timer);
    }
    sync();
    if (lighting !== 'auto') return;
    // Align changes such as bedtime and wake-up with the local clock.
    const timer = window.setTimeout(sync, 60000 - (Date.now() % 60000) + 20);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('focus', sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('focus', sync);
    };
  }, [ok, lighting, minute]);
  const mapWait = useRef(false);
  useEffect(() => {
    engine.current?.pause(!!panel, !panel && mapWait.current);
    setMapHelp(false);
    mapWait.current = false;
    if (!readingMap) return;
    const reminder = setTimeout(() => {
      mapWait.current = true;
      setMapHelp(true);
    }, mapHelpMs);
    return () => clearTimeout(reminder);
  }, [panel, render, readingMap]);
  useEffect(() => {
    if (!coffee || panel !== 'cafe') return;
    const t = setTimeout(() => {
      openRef.current(null);
      engine.current.act('coffee', coffee, temperature);
    }, 1550);
    return () => clearTimeout(t);
  }, [coffee, panel, temperature]);
  function go(id: Stop) {
    if (!ok) {
      open(id);
      return;
    }
    open(null);
    engine.current.go(id);
  }
  function inspect(guest = false) {
    open(null);
    choose(guest);
    engine.current.inspect(true, guest);
    engine.current.face('front');
    engine.current.pose('idle');
  }
  function props(id: Panel) {
    return { open: panel === id, onOpenChange: (v: boolean) => open(v ? id : null) };
  }
  const lab = panel === 'garage' ? 'media' : panel === 'media' || panel === 'collection' ? panel : undefined;
  const menu = guideMenu && <GuideMenu initial={guideMenu} interest={interest} start={startWalk}
    close={() => setGuideMenu(undefined)} />;
  const invite = status.invitation && !status.activity && !going && !status.doorway;
  const nearbyExhibit = invite && exhibits.find((e) => e.id === near);
  const walking = status.walk && !status.activity;
  const guideVisible = !!menu || !!walking || invite;
  useEffect(() => {
    if (!guideMenu) return;
    function dismiss(e: KeyboardEvent) {
      if (e.key === 'Escape' || /^(w|a|s|d|arrowup|arrowdown|arrowleft|arrowright)$/i.test(e.key))
        setGuideMenu(undefined);
    }
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [guideMenu]);
  const standard = panel && !['chat', 'menu', 'card'].includes(panel);
  return (
    <main
      data-activity={status.activity}
      data-viewpoint={preview}
      className="campus"
      onKeyDownCapture={panel === 'studio' ? (event) => {
        // Handle a quick E → Escape even before the lazy panel has received focus.
        if (event.key === 'Escape' && !event.defaultPrevented && !event.nativeEvent.isComposing) {
          event.preventDefault();
          open(null);
        }
      } : undefined}
      data-render-mode={render}
      data-mobile-device={touchDevice || undefined}
      data-night={night || undefined}
      data-mode={mode}
      data-near={near}
      data-going={going}
    >
      <SearchHead />
      <ReadingDirectory />
      <canvas
        ref={canvas}
        onPointerDown={() => setGuideMenu(undefined)}
        aria-label="產品園區，點地面移動、拖曳環看、中鍵平移、空白鍵跳躍、Shift 加速、滾輪或雙指縮放"
        tabIndex={0}
      />
      {mode === 'entry' && render !== 'static' && (
        <div className="cp-overview" aria-hidden="true">
          {render === 'loading' && lighting && (
            <img
              alt=""
              width={3000}
              height={1200}
              {...{ fetchpriority: 'high' }}
              src={import.meta.env.BASE_URL + __CAMPUS_STILLS__[(night ? 'night' : 'day') + (holiday.enabled ? '-christmas' : '')]}
            />
          )}
        </div>
      )}
      <div className="cp-talk" role="status" hidden />
      {ok && !check && status.tour && (
        <aside className="cp-tour" role="status" aria-atomic="true">
          <strong>
            {status.pushing ? <Baby /> : <Bike />}
            {status.tour.note.title}
            <small>
              {status.tour.step} / {status.tour.total}
            </small>
          </strong>
          <p>{status.tour.note.text}</p>
          <i aria-hidden="true" style={{ width: (100 * status.tour.step) / status.tour.total + '%' }} />
        </aside>
      )}
      <header className="cp-bar">
        <button className="cp-brand" onClick={() => engine.current?.reset()} aria-label="回到入口">
          <b>J</b>
          <span>
            Jack Chen <em>陳泰運</em>
            <small>求職方向 · B2B / AI 產品經理</small>
          </span>
        </button>
        <nav>
          <Link to="/resume">
            履歷
            <ArrowUpRight />
          </Link>
          <AskJack open={panel === 'chat'} outfit={outfit} interest={interest} onInterest={chooseInterest}
            onWalk={ok && !check && !status.activity ? startWalk : undefined} onOpenChange={active => {
            if (!active && returnFromChat.current) open('studio', studioView, studioSource);
            else open(active ? 'chat' : null);
          }} onStudio={view => open('studio', view, 'ask_jack')} />
          <SiteMenu {...props('menu')} onWorkshop={() => open('studio', 'workshop', 'site_menu')} />
        </nav>
      </header>
      {!check && (
        <>
          <div className="cp-tools">
            <button
              title={soundHint}
              aria-pressed={playing}
              data-audio-toggle
              disabled={sound === 'unavailable'}
              aria-label={playing ? '關閉音樂與音效' : sound === 'muted' ? '開啟音樂與音效' : soundHint}
              onClick={() => audio.current?.on(!playing)}
            >
              {playing ? <Volume2 /> : sound === 'waiting' ? <Music2 /> : <VolumeX />}
            </button>
            {ok && (
              <>
                <Menu.Root>
                  <Menu.Trigger
                    title="日夜設定"
                    aria-label={
                      '日夜設定，' + (lighting === 'auto' ? '自動跟隨時間，' : '') + (night ? '夜晚' : '白天')
                    }
                  >
                    {lighting === 'auto' ? <Clock3 /> : night ? <Moon /> : <Sun />}
                  </Menu.Trigger>
                  <Menu.Portal>
                    <Menu.Content className="cp-clock" sideOffset={12} collisionPadding={12}>
                      <Menu.Label>園區光線</Menu.Label>
                      <Menu.RadioGroup
                        value={lighting}
                        onValueChange={(value) => chooseTime(value as Lighting)}
                      >
                        {(
                          [
                            ['auto', '跟隨時間', Clock3],
                            ['day', '白天', Sun],
                            ['night', '夜晚', Moon],
                          ] as const
                        ).map(([value, label, Icon]) => (
                          <Menu.RadioItem key={value} value={value} title={'切換' + label}>
                            <Icon />
                            <span>{label}</span>
                            <Menu.ItemIndicator>
                              <Check />
                            </Menu.ItemIndicator>
                          </Menu.RadioItem>
                        ))}
                      </Menu.RadioGroup>
                      <div className="cp-time">
                        <label htmlFor="cp-time-of-day">
                          <span>
                            {lighting === 'custom'
                              ? '自訂時間'
                              : lighting === 'auto'
                                ? '裝置時間'
                                : '園區時間'}
                          </span>
                          <output>
                            {period(minute / 60)} {' · '} {timeLabel(minute)}
                          </output>
                        </label>
                        <input
                          id="cp-time-of-day"
                          aria-label="24 小時時間軸"
                          aria-valuetext={timeLabel(minute) + ' ' + period(minute / 60)}
                          type="range"
                          min={0}
                          max={1440}
                          step={1}
                          value={minute}
                          onKeyDown={(e) => {
                            if (e.key !== 'Escape' && e.key !== 'Tab') e.stopPropagation();
                          }}
                          onChange={(e) => chooseTime('custom', e.currentTarget.valueAsNumber)}
                        />
                        <div className="cp-ticks" aria-hidden="true">
                          <span>0</span>
                          <span>6</span>
                          <span>12</span>
                          <span>18</span>
                          <span>24</span>
                        </div>
                        <div className="cp-times">
                          {[
                            [360, '日出'],
                            [720, '正午'],
                            [1050, '夕陽'],
                            [1260, '星空'],
                            [1320, '深夜'],
                          ].map(([v, label]) => (
                            <button
                              key={v}
                              onClick={() => chooseTime('custom', Number(v))}
                              aria-pressed={minute === v}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                        <p>嬰兒車 08:00 到園 · 12:00–15:00 午睡 · 21:00 回家</p>
                        {sleeping && !check ? (
                          <>
                            <p>牠們睡著了。輕輕摸摸，看看牠們的夢。</p>
                            <div className="cp-bed-links">
                              <Menu.Item onSelect={() => engine.current.go('dog')}>
                                <Dog />
                                Eric 的狗屋
                              </Menu.Item>
                              <Menu.Item onSelect={() => engine.current.go('cat')}>
                                <Cat />
                                Mi-chan 的貓床
                              </Menu.Item>
                            </div>
                          </>
                        ) : (
                          <p>拖曳可預覽全天。選「跟隨時間」回到現在。</p>
                        )}
                      </div>
                    </Menu.Content>
                  </Menu.Portal>
                </Menu.Root>
                <button
                  title="操作說明 · ?"
                  aria-label="操作說明"
                  aria-keyshortcuts="?"
                  onClick={() => open('controls')}
                >
                  <Keyboard />
                </button>
                <button aria-label="角色檢視" title="角色裝扮與檢視" onClick={() => inspect(true)}>
                  <Shirt />
                </button>
              </>
            )}
            <button onClick={() => open('directory')} title="園區導覽">
              <Map />
              園區導覽
            </button>
          </div>
          <div className="cp-info">
            <Reception {...props('card')} />
            <button
              type="button"
              className="cp-holiday"
              data-on={holiday.enabled}
              aria-label="聖誕佈置與許願卡"
              title="聖誕佈置與許願卡"
              onClick={() => open('christmas')}
            >
              <TreePine />
              <span>聖誕許願樹</span>
            </button>
          </div>
        </>
      )}
      {!ok ? (
        <div className="cp-fallback">
          <div className="cp-loading-title">
            <Compass />
            <h1>Jack’s Product Campus<span className="sr-only">｜Jack Chen 陳泰運的 B2B／AI 產品作品集</span></h1>
          </div>
          {render === 'loading' ? (
            <CampusProgress step={loadingStep} />
          ) : (
            <p>這台裝置無法顯示 3D，歡迎直接閱讀。</p>
          )}
          <div className="cp-row">
            <Link to="/about">關於我</Link>
            <Link to="/index-backup/#projects" onClick={event => {
              if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                open('directory');
              }
            }}>全部作品</Link>
          </div>
          <ViewingTip />
        </div>
      ) : check ? (
        <CharacterStudio
          key={guest ? 'guest' : 'jack'}
          controller={engine.current}
          guest={guest}
          inspect={inspect}
          value={outfit}
          onChange={change}
        />
      ) : mode === 'entry' ? (
        <section className="cp-welcome">
          {menu || <>
          <div>
            <small>JACK’S PRODUCT CAMPUS</small>
            <h1><span>嗨，我是 Jack！第一次來嗎？</span><span>讓我帶你逛逛吧。</span></h1>
            <ViewingTip />
          </div>
          <div className="cp-row">
            <button className="hot" onClick={() => setGuideMenu('routes')}>
              帶我導覽
              <ArrowRight />
            </button>
            <button onClick={() => setGuideMenu('projects')}>選專案</button>
            <button onClick={() => engine.current.roam()}>自己逛</button>
            <button onClick={() => open('jack')}>認識 Jack</button>
          </div>
          </>}
        </section>
      ) : (
        <div className="cp-play">
          {status.atLimit && !status.garage && (
            <div className="cp-boundary" role="status">
              <Ban aria-hidden="true" />
              已到園區邊界，請換個方向
            </div>
          )}
          <div className="cp-row">
            <button title="回入口" onClick={() => {setGuideMenu(undefined); engine.current.reset()}}>
              <Home />
            </button>
            <button onClick={() => go('jack')}>
              <UserRound />找 Jack
            </button>
            <button
              title="重設視角"
              aria-label="重設視角"
              aria-keyshortcuts="R"
              onClick={() => engine.current.resetView()}
            >
              <LocateFixed />
            </button>
            <button
              onClick={() => takeSelfie(status.overlook ? 'view' : 'here')}
              title="訪客自拍"
              aria-label="訪客自拍"
            >
              <Camera />
              {status.overlook && '城市自拍'}
            </button>
            <button onClick={() => open('directory')}>
              <Stamp />
              {stamps.length} / {exhibits.length}
            </button>
          </div>
          {menu || (walking ? (
            <WalkControls walk={status.walk} moving={!!going} start={startWalk} show={open}
              end={() => engine.current.decline()} skip={() => engine.current.skip()} />
          ) : invite && (
            <div className="cp-guide-actions cp-invite">
              {near === 'cafe' ? <button className="primary" onClick={() => open('cafe')}>去點餐</button>
                : nearbyExhibit
                  ? <button className="primary" onClick={() => engine.current.introduceHere(nearbyExhibit.id, nearbyExhibit.summary)}>介紹這件作品</button>
                  : <button className="primary" onClick={() => setGuideMenu('routes')}>帶我導覽</button>}
              <button onClick={() => setGuideMenu('projects')}>選專案</button>
              <button onClick={() => engine.current.decline()}>自己逛</button>
            </div>
          ))}
          {!guideVisible && sleeping && status.atBed && (
            <div className="cp-prompt" role="status">
              <span className="cp-hint">
                {homes[status.atBed].name}{status.restingPet ? ' 睡著了，早上 6 點起床陪你玩。' : ' 正在回窩休息。'}
              </span>
            </div>
          )}
          {!guideVisible && status.friend && !status.activity && !going && (
            <div className="cp-prompt cp-pet" aria-live="polite">
              <button className="hot" onClick={() => engine.current.pet()}>
                <PawPrint />
                {status.friend === 'cat' ? '摸摸小貓' : '摸摸小狗'}
              </button>
            </div>
          )}
          {!guideVisible && status.garage && (
            <div className="cp-prompt cp-garage" aria-live="polite">
              <div>
                <strong>Sky Rush 車庫</strong>
                <p>
                  {status.garage === 'both'
                    ? 'F40 和 Supra 都能在遊戲裡開'
                    : `可以開這輛 ${status.garage === 'F40' ? 'F40' : 'Supra A80'} 上場`}
                </p>
              </div>
              <button className="hot" onClick={() => open('garage')}>
                <Gamepad2 aria-hidden="true" />試玩賽車{!touchDevice && <kbd>E</kbd>}
              </button>
              <button aria-label="關閉車庫提示" onClick={() => engine.current.dismissGarage()}><X /></button>
            </div>
          )}
          {!guideVisible && !status.garage && !(sleeping && status.atBed) && (!status.friend || near || going || status.activity) && (
            <div className="cp-prompt" aria-live="polite">
              {status.birdNearby && !near && !going && !status.activity ? (
                <button className="hot" onClick={() => engine.current.greetBird()}>
                  <Bird /> 跟小鳥打招呼
                </button>
              ) : status.activity ? (
                status.activity === 'coffee' ? (
                  <button className="hot" onClick={() => engine.current.acceptCoffee()}>
                    <DrinkIcon type={coffee || '美式咖啡'} />
                    {status.accepting
                      ? '前往庭院座椅'
                      : coffee === '鮮奶茶'
                        ? '接過奶茶，去坐坐'
                        : '接過咖啡，去坐坐'}
                  </button>
                ) : (
                  <>
                    {near === 'bar' && status.activity === 'sit' && (
                      <button onClick={() => open('bar')}>吧台菜單</button>
                    )}
                    <button onClick={() => engine.current.act()}>
                      {status.activity === 'sit' ? '站起來' : status.pushing ? '結束散步' : '結束騎乘'}
                    </button>
                  </>
                )
              ) : going ? (
                <>
                  <span>
                    <Footprints />
                    前往
                    {going === 'jack'
                      ? ' Jack'
                      : going === 'overlook'
                        ? '城市觀景台'
                        : going === 'dog'
                          ? ' Eric 的狗屋'
                          : going === 'cat'
                            ? ' Mi-chan 的貓床'
                            : title(going)}
                  </span>
                  <button className="hot" onClick={() => engine.current.skip()}>
                    略過移動
                  </button>
                </>
              ) : status.doorway ? (
                <>
                  {status.doorway === 'outside' && (
                    <button className="cp-vista" onClick={() => engine.current.toggleOverlook()}>
                      <Mountain />
                      {status.overlook ? '回看拱門' : '眺望城市'}
                    </button>
                  )}
                  <button className="hot" onClick={() => engine.current.crossGate()}>
                    <Footprints />
                    {status.doorway === 'outside' ? '走回園區' : '走出拱門'}
                    <ChevronRight />
                  </button>
                </>
              ) : near ? (
                <button key={near} className="hot cp-arrival" onClick={() => open(near)}>
                  {near === 'bench' || near === 'terrace' ? '坐下休息' : near === 'collection' ? '靠近看模型櫃' : near === 'bike' ? '單車與嬰兒車導覽' : '開啟 ' + title(near)} {!touchDevice && <kbd>E</kbd>}
                  <ChevronRight />
                </button>
              ) : (
                <span className="cp-hint">
                  點地面走動 · 拖曳環看<span className="cp-desktop"> · 中鍵平移</span>
                </span>
              )}
            </div>
          )}
        </div>
      )}
      <Dialog.Root
        open={!!standard}
        onOpenChange={(v) => {
          if (!v) open(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className={preview ? 'cp-guide-shade' : 'cp-shade'} />
          <Dialog.Content
            className={
              lab ? 'pl-modal' : preview
                ? 'cp-panel cp-aerial'
                : 'cp-panel' +
                  (panel === 'directory'
                    ? ' cp-directory'
                    : panel === 'jack'
                      ? ' cp-profile'
                      : panel === 'studio' ? ' cp-workroom' : '')
            }
            key={preview ? 'viewpoints' : panel}
            onKeyDown={(e) => {
              if (!preview || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.nativeEvent.isComposing) return;
              if (e.key.toLowerCase() === 'j') {
                e.preventDefault();
                visitPreview();
              }
            }}
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              (opener.current?.isConnected ? opener.current : canvas.current)?.focus({ preventScroll: true });
            }}
          >
            {lab ? (
              <>
                <Dialog.Title className="sr-only">{title(lab)}</Dialog.Title>
                <Suspense fallback={<Dialog.Close className="cp-close" aria-label="關閉"><X /></Dialog.Close>}>
                  <PlayLab
                    initial={lab}
                    initialCar={panel === 'garage' ? (status.garage === 'A80' ? 'A80' : 'F40') : undefined}
                    audio={audio.current}
                    night={night}
                  />
                </Suspense>
              </>
            ) : panel === 'studio' ? (
              <>
                <Dialog.Title className="sr-only">Jack 工作室</Dialog.Title>
                <Suspense fallback={<Dialog.Close className="cp-close" aria-label="關閉工作室"><X /></Dialog.Close>}>
                  <Studio view={studioView} go={setStudioView} source={studioSource}
                    close={<Dialog.Close aria-label="關閉工作室" className="ws-close"><X /></Dialog.Close>}
                    ask={<button className="ws-button" onClick={() => {
                      returnFromChat.current = true;
                      open('chat');
                    }}><MessageCircle />問問 Jack</button>}
                  />
                </Suspense>
              </>
            ) : preview ? (
              <>
                <div className="cp-aerial-top">
                  <button onClick={() => setViewpoint(undefined)}>
                    <Map />
                    回到地圖
                  </button>
                  <Dialog.Title>切換視角</Dialog.Title>
                  <Dialog.Close>
                    <UserRound />
                    回到人物
                  </Dialog.Close>
                </div>
                {preview === 'overlook' && <CityCredit />}
                <div className="cp-aerial-actions">
                  <div role="group" aria-label="園區視角" className="cp-aerial-options">
                    {viewpoints.map(([key, label, Icon]) => (
                      <button key={key} aria-pressed={preview === key} onClick={() => setViewpoint(key)}>
                        <Icon />
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="cp-aerial-travel">
                    {preview === 'overlook' && (
                      <button className="cp-aerial-walk" onClick={() => {
                        mapWait.current = false;
                        open(null);
                        engine.current.go('overlook');
                      }}>
                        <Footprints />
                        帶我走過去
                      </button>
                    )}
                    <button className="cp-aerial-visit" onClick={visitPreview} aria-keyshortcuts="J">
                      <LocateFixed />
                      直接前往{preview === 'plan' ? '接待廣場' : viewpoints.find(([key]) => key === preview)?.[1]}
                      <kbd aria-hidden="true">J</kbd>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Dialog.Close aria-label="關閉" className="cp-close">
                  <X />
                </Dialog.Close>
                <small>
                  {item
                    ? 'PRODUCT  /  ' + String(exhibits.indexOf(item) + 1).padStart(2, '0')
                    : 'JACK’S PRODUCT CAMPUS'}
                </small>
                {panel === 'directory' && ok && (
                  <button className="cp-view-switch" onClick={() => setViewpoint('plan')}>
                    <ScanEye />
                    切換視角
                  </button>
                )}
                <Dialog.Title>{panel === 'bike' ? '單車與嬰兒車導覽' : title(panel)}</Dialog.Title>
              </>
            )}
            {panel === 'christmas' && (
              <Christmas
                board={board}
                value={holiday}
                change={updateHoliday}
                persistent={persistent}
                muted={sound === 'muted'}
                hang={() => {
                  open(null);
                  engine.current?.visitTree();
                }}
              />
            )}
            {panel === 'selfie' && (
              <SelfieEditor photo={portraitPhoto} alt={'訪客自拍 · ' + selfieViews[photoView]}
                initial={portraitInset} close={() => open(null)} shutter={() => audio.current.shutter()}>
                {(inset) => (
                <div className="cp-photo-tools">
                  <label htmlFor="cp-background">背景</label>
                  <select
                    id="cp-background"
                    value={backdrop}
                    onChange={(e) => setBackdrop(e.target.value as SelfieView)}
                  >
                    {(Object.keys(selfieViews) as SelfieView[])
                      .filter((v) => (status.overlook ? v !== 'here' : v !== 'view'))
                      .map((v) => (
                        <option key={v} value={v}>
                          {selfieViews[v]}
                        </option>
                      ))}
                  </select>
                  <button type="button" onClick={() => takeSelfie(backdrop, inset)}>
                    <RotateCcw />
                    重拍
                  </button>
                </div>
                )}
              </SelfieEditor>
            )}
            {panel === 'controls' && (
              <>
                <p>點地面走動，點展品就能靠近。想直接選一站，可以打開右上角的園區導覽。</p>
                <dl className="cp-shortcuts">
                  {[
                    ['走動', 'W A S D', '方向鍵'],
                    ['按住加速', 'Shift'],
                    ['跳躍', 'Space'],
                    ['開啟附近展品或互動', 'E'],
                    ['環看', '左鍵拖曳'],
                    ['重設視角，回到人物背後', 'R'],
                    ['平移', '中鍵拖曳'],
                    ['縮放', '滾輪'],
                    ['關閉面板或退出角色檢視', 'Esc'],
                    ['操作說明', '?'],
                  ].map(([action, ...keys]) => (
                    <div key={action}>
                      <dt>{action}</dt>
                      <dd>
                        {keys.map((key) => (
                          <kbd key={key}>{key}</kbd>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p>手機點地面移動，點展品就能靠近。用單指拖曳環看、雙指縮放。</p>
              </>
            )}
            {item && (
              <>
                <p>{item.subtitle}</p>
                <img
                  className={answer >= 0 && panel === 'moldmage' ? 'cp-cover answered' : 'cp-cover'}
                  src={item.thumbnail}
                  alt={item.thumbnailAlt}
                />
                {panel === 'moldmage' ? (
                  <>
                    <Link className="cp-link" to={decision.route}>
                      直接看案例 <ArrowUpRight />
                    </Link>
                    <h3>{decision.question}</h3>
                    <div className="cp-row">
                      {decision.options.map((o, i) => (
                        <button aria-pressed={answer === i} onClick={() => select(i)} key={i}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                    {answer >= 0 && (
                      <div aria-live="polite">
                        <p className="cp-reply">{decision.options[answer].reply}</p>
                        <p>{decision.takeaway}</p>
                        <p>{decision.evidence}</p>
                        <div className="cp-row">
                          <Link className="hot" to={decision.route}>
                            {decision.cta}
                            <ArrowRight />
                          </Link>
                          <button onClick={() => go('cafe')}>
                            <Coffee />
                            去咖啡庭院
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <p>{item.description}</p>
                    {item.id === 'angleasy' && (
                      <div className="cp-media-links">
                        {item.externalLinks.map(({ label, href }) => (
                          <a href={href} key={href} target="_blank" rel="noopener noreferrer">
                            {href === angleasyFacebook ? <Facebook /> : <Youtube />}
                            {label}
                            <ArrowUpRight />
                          </a>
                        ))}
                      </div>
                    )}
                    <div className="cp-row">
                      {item.path ? (
                        <Link className="hot" to={item.path}>
                          看完整案例
                          <ArrowRight />
                        </Link>
                      ) : (
                        item.externalLinks.map((l) => (
                          <a href={l.href} key={l.label} target="_blank" rel="noreferrer">
                            {l.label}
                            <ArrowUpRight />
                          </a>
                        ))
                      )}
                      {item.id === 'angleasy' && (
                        <Link to="/project/angleasy#resources">
                          影片與專利 <ArrowRight />
                        </Link>
                      )}
                    </div>
                  </>
                )}
                <p className="cp-saved">
                  <Stamp />
                  已收錄於紀念卡 · {stamps.length} / {exhibits.length}
                </p>
              </>
            )}
            {panel === 'directory' && !preview && (
              <>
                {ok && (
                  <>
                    <p className="cp-map-note" aria-live="polite">
                      {mapHelp ? (
                        <>
                          <img src={face()} alt="" />
                          <span>
                            <strong>Jack</strong> 需要我帶路嗎？點選想去的地方吧。
                          </span>
                        </>
                      ) : (
                        '點選地圖前往各站。打勾的是已參觀的作品。'
                      )}
                    </p>
                    <CampusMap
                      go={(id) => {
                        mapWait.current = false;
                        if (id === 'bar') open('bar');
                        else if (mapHelp && !status.activity && places.some(p => p.id === id && (exhibits.some(e => e.id === id) || ['studio','media','collection','booth','cafe'].includes(id)))) {
                          startWalk({ stops:[id as Stop], index:0 });
                        } else {
                          open(null);
                          engine.current.go(id);
                        }
                      }}
                      stamps={stamps}
                      position={mapPosition}
                      near={status.atBed ?? (near === 'christmas' ? undefined : near)}
                      home={() => {
                        mapWait.current = false;
                        open(null);
                        engine.current.entrance();
                      }}
                    />
                    <button className="cp-studio-map" onClick={() => go('studio')}>
                      <Armchair /><strong>Jack 工作室</strong><span>認識 Jack、免費資源與產品諮詢</span><ChevronRight />
                    </button>
                  </>
                )}
                <button className="cp-studio-map" onClick={() => open('media')}>
                  <MonitorPlay /><strong>Play Lab</strong><span>試玩《極速天際》、近看模型車櫃</span><ChevronRight />
                </button>
                <details open={!ok}>
                  <summary>
                    直接閱讀作品 · {stamps.length} / {exhibits.length}
                  </summary>
                  <div className="cp-list">
                    {places
                      .filter((p) => exhibits.some((e) => e.id === p.id))
                      .map((p) => {
                        const e = exhibits.find((item) => item.id === p.id);
                        return (
                          <div key={e.id}>
                            <button onClick={() => go(e.id)}>
                              <img src={e.thumbnail} alt="" />
                              <span>
                                {p.name}
                                {stamps.includes(e.id) && <Stamp />}
                              </span>
                            </button>
                            {e.path ? (
                              <Link to={e.path}>
                                讀案例
                                <ArrowUpRight />
                              </Link>
                            ) : (
                              <button onClick={() => open(e.id)}>
                                看介紹
                                <Info />
                              </button>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </details>
                <CityCredit />
              </>
            )}
            {panel === 'jack' && (
              <>
                <div className="cp-bio">
                  <h3>求職方向 · B2B / AI 產品經理</h3>
                  <p>{jackIntroduction}</p>
                  <img alt="陳泰運 Jack Chen" src={portrait} width="148" height="148" />
                </div>
                <dl className="cp-strengths">
                  {jackStrengths.map((s) => (
                    <div key={s.title}>
                      <dt>{s.title}</dt>
                      <dd>{s.detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="cp-row">
                  <Link to="/about">工作方式</Link>
                  <Link to="/resume">履歷</Link>
                  <button className="hot" onClick={() => open('chat')}>
                    問問 Jack
                  </button>
                </div>
              </>
            )}
            {panel === 'bike' && (
              <>
                <p>{spec.bikeStory}</p>
                <p>
                  騎一圈約 {spec.bikeTourSeconds / 60}{' '}
                  分鐘，沿途會介紹七件作品，也會經過拍貼機和資訊台。隨時可以下車。
                </p>
                <div className="cp-row">
                  <button
                    className="hot"
                    onClick={() => {
                      open(null);
                      engine.current.ride('loop');
                    }}
                  >
                    <Bike />
                    騎一圈
                  </button>
                  <button
                    onClick={() => {
                      open(null);
                      engine.current.ride('cafe');
                    }}
                  >
                    <Coffee />
                    騎去喝杯咖啡
                  </button>
                </div>
                <p>{status.strollerReason
                  ? status.strollerReason + '現在可以改騎單車。'
                  : '陪她散步約 ' + spec.bikeTourSeconds / 60 + ' 分鐘，沿途會有導覽。隨時結束，推車會回到原位。'}</p>
                <div className="cp-row">
                  <button disabled={!!status.strollerReason} style={status.strollerReason ? { opacity: 0.54, cursor: 'not-allowed' } : undefined} onClick={() => {
                    open(null);
                    engine.current.ride('stroll');
                  }}>
                    <Baby />
                    推嬰兒車導覽
                  </button>
                </div>
              </>
            )}
            {panel === 'bar' && (
              <div className="cp-bites">
                <p>選個座位，Jack 會送上熱美式和{special}。也可以先換一份輕食。</p>
                <h3>輕食菜單</h3>
                <div className="cp-bite-list" role="group" aria-label="輕食菜單">
                  {bites.map((label) => (
                    <button
                      key={label}
                      aria-pressed={(snack ?? special) === label}
                      onClick={() => chooseSnack(label === special ? undefined : label)}
                    >
                      <SnackIcon type={label} />
                      <span>
                        {label}
                        {label === special && <small>{night ? '晚間套餐' : '日間套餐'}</small>}
                      </span>
                      {(snack ?? special) === label && <Check />}
                    </button>
                  ))}
                </div>
                <h3>選位入座</h3>
                <div className="cp-stools" role="group" aria-label="吧台座位">
                  {stools.map((x, i) => (
                    <button
                      key={x}
                      aria-label={'吧台第 ' + (i + 1) + ' 席'}
                      onClick={() => {
                        open(null);
                        engine.current.sitAtBar(i, snack);
                      }}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {panel === 'cafe' && (
              <>
                <div className="cp-row cp-temperature" role="group" aria-label="飲品溫度">
                  <button
                    disabled={!!coffee}
                    aria-pressed={temperature === 'hot'}
                    onClick={() => setTemperature('hot')}
                  >
                    <Flame />
                    熱飲
                  </button>
                  <button
                    disabled={!!coffee}
                    aria-pressed={temperature === 'iced'}
                    onClick={() => setTemperature('iced')}
                  >
                    <Snowflake />
                    冰飲
                  </button>
                </div>
                <p>選一杯，讓 Jack 為你準備。</p>
                <DrinkMenu
                  selection={coffee || undefined}
                  choose={(c) => {
                    brew(c);
                    audio.current.brew();
                  }}
                />
                {ok && !coffee && (
                  <button className="cp-open-bar" onClick={() => open('bar')}>
                    <Coffee /> 後方吧台 · 輕食與選位 <ChevronRight />
                  </button>
                )}
                {coffee && (
                  <p role="status">
                    正在準備{temperature === 'iced' ? '冰' : '熱'}
                    {coffee}…
                  </p>
                )}
              </>
            )}
            {panel === 'booth' && (
              <Postcard
                capture={(loc, selfie) => {
                  audio.current.shutter();
                  return engine.current.photo(loc, selfie);
                }}
                stamps={stamps}
                name={outfit.name}
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
