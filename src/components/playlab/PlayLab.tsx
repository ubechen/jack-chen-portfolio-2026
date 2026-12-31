import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Flag,
  Gamepad2,
  Music2,
  VolumeX,
  Play,
  X,
} from 'lucide-react';
import { menuMusic, musicEnabled } from './menuMusic';
import './play-lab.css';

// The catalog is built with the same carLabel() as the garage and standings.
type Vehicle = { code: string; name: string; tier: string; thumbnail?: string };
type Course = {
  id: 'exhibit' | 'outer' | 'city';
  name: string;
  difficulty: string;
  km: number;
  points: [number, number][];
};
type Catalog = { cars: Vehicle[]; courses: Course[] };
type Props = {
  initial: 'media' | 'collection';
  initialCar?: string;
  audio?: { game: (active: boolean) => void };
  night: boolean;
};

function gameURL(file: string) {
  const directory = import.meta.env.VITE_PLAY_LAB_URL || import.meta.env.BASE_URL + 'play-lab/';
  const base = new URL(directory.endsWith('/') ? directory : directory + '/', location.origin);
  return new URL(file, base);
}

function Turntable({ car }: { car: Vehicle }) {
  const viewer = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState('');
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const url = gameURL('turntable.html?v=units33');
  const ready = loaded === car.code;

  function sync() {
    viewer.current?.contentWindow?.postMessage(
      { type: 'turntable:select', code: car.code, lights: true }, url.origin,
    );
  }
  useEffect(() => {
    function status(event: MessageEvent) {
      if (event.source !== viewer.current?.contentWindow || event.origin !== url.origin) return;
      if (event.data?.type === 'turntable:ready') setLoaded(event.data.code);
      if (event.data?.type === 'turntable:lost') {
        setLoaded('');
        setFailed(true);
      }
    }
    window.addEventListener('message', status);
    return () => window.removeEventListener('message', status);
  }, [url.origin]);
  useEffect(() => {
    setLoaded('');
    setFailed(false);
  }, [car.code]);
  useEffect(sync, [car.code, url.origin]);

  return (
    <figure>
      <div className="pl-display" data-ready={ready}>
        {failed ? (
          <button className="pl-retry" onClick={() => { setFailed(false); retry(n => n + 1); }}>
            重新載入車輛
          </button>
        ) : !ready && <span role="status" className="pl-loading-car">載入車輛中…</span>}
        <iframe key={attempt} ref={viewer} src={url.href} onLoad={sync} title={car.name + ' 360° 展示，拖曳旋轉'} />
      </div>
      <figcaption aria-live="polite">
        <b>{car.tier}</b>
        {car.name}
      </figcaption>
    </figure>
  );
}

function Circuit({ points, name }: Course) {
  const path = 'M' + points.map((point) => point.join(',')).join('L') + 'Z';
  const xs = points.map((p) => p[0]),
    ys = points.map((p) => p[1]);
  const [x, y] = points[0];
  const left = Math.min(...xs) - 14,
    top = Math.min(...ys) - 14;
  const box = [left, top, Math.max(...xs) - left + 14, Math.max(...ys) - top + 19];
  return (
    <svg className="pl-track" viewBox={box.join(' ')} role="img" aria-label={name + '路線圖'}>
      <path d={path} stroke="#071b2f" strokeWidth="15" fill="none" />
      <path d={path} stroke="#9fd3ff" strokeWidth="8" fill="none" />
      <path d={path} stroke="#346894" strokeDasharray="4 5" strokeWidth="1.7" fill="none" />
      <path d={`M${x},${y + 10}v-32h18v12h-18`} stroke="white" strokeWidth="2" fill="#162f49" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={x + (i % 3) * 6}
          y={y - 22 + Math.floor(i / 3) * 6}
          width="6"
          height="6"
          fill={i % 2 ? '#162f49' : 'white'}
        />
      ))}
      <circle className="pl-dot" r="6.5" fill="#ffcc3f" stroke="#112c46" strokeWidth="2">
        <animateMotion dur="14s" repeatCount="indefinite" path={path} />
      </circle>
    </svg>
  );
}

export default function PlayLab({ initial, initialCar, audio, night }: Props) {
  const [catalog, setCatalog] = useState<Catalog>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const [courseIndex, setCourseIndex] = useState(0);
  const [code, choose] = useState(initialCar ?? 'Revuelto');
  const manual = useRef(false);
  const source = initialCar ? 'garage' : 'playlab';
  const collection = initial === 'collection';
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    let active = true;
    setError(false);
    fetch(gameURL('catalog.json?v=units33'), { signal: controller.signal, cache: 'no-cache' })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const data: Catalog = await res.json();
        if (
          !data.cars?.length ||
          !data.courses?.length ||
          !data.cars.every((car) =>
            /^[\w-]+$/.test(car.code) && typeof car.tier === 'string' && typeof car.name === 'string',
          ) ||
          !data.courses.every(
            (c) =>
              (c.id === 'exhibit' || c.id === 'outer' || c.id === 'city') &&
              c.name && c.difficulty && Number.isFinite(c.km) && c.km > 0 &&
              c.points?.length && c.points.every((p) => p.length === 2 && p.every(Number.isFinite)),
          )
        )
          throw Error();
        if (active) setCatalog(data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [attempt]);

  const menu = useRef<ReturnType<typeof menuMusic>>();
  const [musicOn, setMusicOn] = useState(musicEnabled);
  useEffect(() => {
    if (collection || !catalog) return;
    const instance = menuMusic(setMusicOn, gameURL('audio/music/sky-lobby.mp3').href);
    menu.current = instance;
    return () => {
      menu.current = undefined;
      instance.dispose();
    };
  }, [collection, catalog]);
  useEffect(() => {
    // Keep campus audio out of the menu, including when its music is muted.
    audio?.game(true);
    return () => audio?.game(false);
  }, [audio]);
  const car = catalog?.cars.find((v) => v.code === code) ?? catalog?.cars[0];
  const course = catalog?.courses[courseIndex];
  function switchCourse(step: number) {
    const count = catalog.courses.length;
    setCourseIndex((i) => (i + step + count) % count);
  }
  const close = (
    <Dialog.Close aria-label="關閉並回到園區" className="pl-close">
      <X />
    </Dialog.Close>
  );
  function launch() {
    // Give the game its own document and release the campus WebGL scene.
    const url = gameURL('./');
    url.search = new URLSearchParams({
      v: 'units34', car: car.code, lighting: night ? 'night' : 'day', course: course.id,
    }).toString();
    const selection = manual.current ? 'manual' : initialCar ? 'garage' : 'default';
    url.searchParams.set('entry', source);
    url.searchParams.set('selection', selection);
    window.location.assign(url.href);
  }

  if (collection && catalog) {
    return (
      <section className="pl-player">
        <header>
          <button onClick={launch}><Gamepad2 aria-hidden />開啟賽車遊戲</button>
          <span>模型車櫃<small>拖曳旋轉 · 滾輪或雙指縮放</small></span>
          {close}
        </header>
        <iframe title="模型車櫃" src={gameURL('case.html?v=units33').href}
          onLoad={(e) => e.currentTarget.focus()} allow="fullscreen; gamepad; autoplay" />
      </section>
    );
  }

  return (
    <section className="pl-lobby">
      <header>
        <Gamepad2 aria-hidden />
        <h2>Play Lab</h2>
        <a className="pl-credit" href={import.meta.env.BASE_URL + 'sky-rush/'} target="_blank" rel="noopener">
          遊戲介紹<ArrowUpRight aria-hidden /><span className="sr-only">（另開分頁）</span>
        </a>
        {catalog && (
          <button
            className="pl-music" aria-pressed={musicOn} aria-label="背景音樂"
            title={musicOn ? '關閉背景音樂' : '開啟背景音樂'}
            onClick={() => menu.current?.toggle()}
          >
            {musicOn ? <Music2 aria-hidden /> : <VolumeX aria-hidden />}
          </button>
        )}
        {close}
      </header>
      {error ? (
        <div className="pl-message" role="alert">
          <strong>暫時無法連上遊戲與模型櫃</strong>
          <button onClick={() => retry((n) => n + 1)}>重新連線</button>
        </div>
      ) : !catalog ? (
        <p role="status" className="pl-message">
          載入車款與賽道…
        </p>
      ) : (
        <>
          <div className="pl-hero">
            <div className="pl-title">
              <small>
                <Flag /> SKY RUSH
              </small>
              <h3>極速天際</h3>
              <p>{course.id === 'city' ? '穿過樹冠隧道，停車拍下城市風景' : '自選圈數和對手，或自己開車看展'}</p>
            </div>
            <Turntable car={car} />
            <div
              className="pl-course"
              role="group"
              aria-label="選擇賽道"
              onKeyDown={(e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                switchCourse(e.key === 'ArrowLeft' ? -1 : 1);
              }}
            >
              <button className="pl-prev" aria-label="上一條賽道" onClick={() => switchCourse(-1)}>
                <ChevronLeft aria-hidden />
              </button>
              <div className="pl-tour">
                <Circuit key={course.id} {...course} />
                <span className="pl-course-info" aria-live="polite" aria-atomic="true">
                  <strong>{course.name}</strong>
                  <span>
                    {course.km.toFixed(2)} km
                    <span className="pl-rating" data-course={course.id}>{course.difficulty}</span>
                  </span>
                </span>
              </div>
              <button className="pl-next" aria-label="下一條賽道" onClick={() => switchCourse(1)}>
                <ChevronRight aria-hidden />
              </button>
            </div>
            <div className="pl-actions">
              <button className="pl-start" onClick={launch}>
                <Play fill="currentColor" />
                進入遊戲
              </button>
            </div>
          </div>
          <div className="pl-fleet" role="group" aria-label="選擇車款">
            {catalog.cars.map((v) => (
              <button
                key={v.code}
                title={v.name}
                onClick={() => {
                  manual.current = true;
                  choose(v.code);
                }}
                aria-pressed={v.code === car.code}
              >
                <img src={gameURL(v.thumbnail ?? ('lineup/' + v.code + '.webp')).href} alt="" />
                {v.name}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
