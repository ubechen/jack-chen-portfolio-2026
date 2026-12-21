import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  ArrowLeft,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Flag,
  Gamepad2,
  Map as MapIcon,
  Palette,
  Play,
  Wrench,
  X,
} from 'lucide-react';
import './play-lab.css';

type Vehicle = { code: string; tier: string };
type Course = {
  id: 'exhibit' | 'outer';
  name: string;
  difficulty: string;
  km: number;
  points: [number, number][];
};
type Catalog = { cars: Vehicle[]; courses: Course[] };
type Props = {
  initial: 'media' | 'collection';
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
  const [lights, setLights] = useState(true);
  const url = gameURL('turntable.html?v=spin1');
  const ready = loaded === car.code;

  function sync() {
    viewer.current?.contentWindow?.postMessage(
      { type: 'turntable:select', code: car.code, lights }, url.origin,
    );
  }
  useEffect(() => {
    function status(event: MessageEvent) {
      if (event.source !== viewer.current?.contentWindow || event.origin !== url.origin) return;
      if (event.data?.type === 'turntable:ready') setLoaded(event.data.code);
      if (event.data?.type === 'turntable:lost') setLoaded('');
    }
    window.addEventListener('message', status);
    return () => window.removeEventListener('message', status);
  }, [url.origin]);
  useEffect(() => {
    setLoaded('');
  }, [car.code]);
  useEffect(sync, [car.code, lights, url.origin]);

  return (
    <figure>
      <div className="pl-display" data-ready={ready}>
        <img src={gameURL('lineup/' + car.code + '.webp').href} alt="" draggable={false} />
        <iframe ref={viewer} src={url.href} onLoad={sync} title={car.code + ' 360° 展示，拖曳旋轉'} />
      </div>
      <figcaption>
        <span aria-live="polite"><b>{car.tier}</b>{car.code}</span>
        <button
          type="button"
          className="pl-headlights"
          aria-label="展示車燈"
          title={lights ? '關閉展示車燈' : '開啟展示車燈'}
          aria-pressed={lights}
          disabled={!ready}
          onClick={() => setLights((value) => !value)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
            <path d="M10 6Q23 5 22 13q0 6-12 5a14 14 0 0 1 0-12ZM6 7 1 9m5 2-5 2m5 2-5 2" />
          </svg>
          <span>車燈</span>
        </button>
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
      <path d={path} stroke="#8de4d3" strokeWidth="8" fill="none" />
      <path d={path} stroke="#36757b" strokeDasharray="4 5" strokeWidth="1.7" fill="none" />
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

export default function PlayLab({ initial, audio, night }: Props) {
  const [catalog, setCatalog] = useState<Catalog>();
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const [courseIndex, setCourseIndex] = useState(0);
  const [code, choose] = useState('Revuelto');
  const [page, show] = useState(initial === 'collection' ? 'case.html' : '');
  const [loading, setLoading] = useState(false);
  const [inCollection, setInCollection] = useState(false);
  const [session, restart] = useState(0);
  const player = useRef<HTMLIFrameElement>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    let active = true;
    setError(false);
    fetch(gameURL('catalog.json?v=courses'), { signal: controller.signal, cache: 'no-cache' })
      .then(async (res) => {
        if (!res.ok) throw Error();
        const data: Catalog = await res.json();
        if (
          !data.cars?.length ||
          !data.courses?.length ||
          !data.cars.every((car) => /^[\w-]+$/.test(car.code) && typeof car.tier === 'string') ||
          !data.courses.every(
            (c) =>
              (c.id === 'exhibit' || c.id === 'outer') &&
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

  const playing = !!page && !!catalog;
  useEffect(() => {
    if (!playing) return;
    const origin = gameURL(page).origin;
    function onScreenChange(event: MessageEvent) {
      if (event.origin !== origin || !player.current || event.source !== player.current.contentWindow) return;
      if (event.data?.type === 'play-lab:fullscreen' && typeof event.data.active === 'boolean')
        setExpanded(event.data.active);
    }
    window.addEventListener('message', onScreenChange);
    return () => window.removeEventListener('message', onScreenChange);
  }, [playing, page]);
  useEffect(() => {
    if (!playing) return;
    audio?.game(true);
    return () => audio?.game(false);
  }, [audio, playing]);
  const car = catalog?.cars.find((v) => v.code === code) ?? catalog?.cars[0];
  const course = catalog?.courses[courseIndex];
  function switchCourse(step: number) {
    const count = catalog.courses.length;
    setCourseIndex((i) => (i + step + count) % count);
  }
  const isCase = page === 'case.html' || inCollection;
  const close = (
    <Dialog.Close aria-label="關閉並回到園區" className="pl-close">
      <X />
    </Dialog.Close>
  );
  function launch(mode: 'duel' | 'explore' | 'garage' | 'tour') {
    const query = new URLSearchParams({ car: car.code, lighting: night ? 'night' : 'day', v: 'frame1' });
    query.set('course', course.id);
    if (mode === 'explore' || mode === 'tour') query.set('mode', mode);
    setLoading(true);
    setInCollection(false);
    // Re-open the showroom even if the game navigated to the case inside the iframe.
    restart((n) => n + 1);
    show('route.html?' + query);
  }

  if (playing) {
    const src = gameURL(page === 'case.html' ? 'case.html?v=clear-glass' : page).href;
    return (
      <section className="pl-player">
        <header hidden={expanded}>
          {isCase ? (
            <button onClick={() => launch('garage')}>
              <Gamepad2 aria-hidden />
              開啟賽車遊戲
            </button>
          ) : (
            <button onClick={() => show('')}>
              <ArrowLeft aria-hidden />
              返回遊戲選單
            </button>
          )}
          <span>
            {isCase ? '模型車櫃' : '極速天際 SKY RUSH'}
            {isCase && <small>拖曳旋轉 · 滾輪或雙指縮放</small>}
          </span>
          {close}
        </header>
        {loading && !isCase && <p role="status">載入中…</p>}
        <iframe
          ref={player}
          key={session}
          title={isCase ? '模型車櫃' : '極速天際 SKY RUSH 賽車'}
          src={src}
          onLoad={(e) => {
            setInCollection(!!e.currentTarget.contentDocument?.location.pathname.endsWith('/case.html'));
            setLoading(false);
            setExpanded(false);
            e.currentTarget.focus();
          }}
          allow="fullscreen; gamepad; autoplay"
        />
      </section>
    );
  }

  return (
    <section className="pl-lobby">
      <header>
        <Gamepad2 aria-hidden />
        <h2>Play Lab</h2>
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
              <p>和 Jack 比兩圈，或自己開車看展。</p>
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
              <button
                className="pl-tour"
                onClick={() => launch('tour')}
                aria-label={'賽道導覽 · ' + course.name}
                title={'查看' + course.name + '的路段、展品與高度變化'}
              >
                <Circuit key={course.id} {...course} />
                <span className="pl-course-info" aria-live="polite" aria-atomic="true">
                  <strong>{course.name}</strong>
                  <span>
                    {course.km.toFixed(2)} km
                    <span className="pl-rating" data-course={course.id}>{course.difficulty}</span>
                  </span>
                </span>
                <span className="pl-guide-label">
                  <MapIcon aria-hidden />
                  賽道導覽
                  <ChevronRight aria-hidden />
                </span>
              </button>
              <button className="pl-next" aria-label="下一條賽道" onClick={() => switchCourse(1)}>
                <ChevronRight aria-hidden />
              </button>
            </div>
            <div className="pl-actions">
              <button className="pl-start" onClick={() => launch('duel')}>
                <Play fill="currentColor" />
                雙車競賽
              </button>
              <button onClick={() => launch('explore')}>自由探索</button>
            </div>
          </div>
          <div className="pl-fleet-title">
            <h3>
              選擇車款 <span>{catalog.cars.length}</span>
            </h3>
            <button onClick={() => launch('garage')}>
              <Palette aria-hidden />
              選車色、填車牌
              <ChevronRight aria-hidden />
            </button>
          </div>
          <div className="pl-fleet" role="group" aria-label="選擇車款">
            {catalog.cars.map((v) => (
              <button
                key={v.code}
                title={v.code}
                onClick={() => choose(v.code)}
                aria-pressed={v.code === car.code}
              >
                <img src={gameURL('lineup/' + v.code + '.webp').href} alt="" />
                {v.code}
              </button>
            ))}
          </div>
        </>
      )}
      <footer>
        {catalog && (
          <button
            onClick={() => {
              setLoading(true);
              show('case.html');
            }}
          >
            <CarFront />
            <span>
              模型車櫃<small>近看 Jack 的收藏</small>
            </span>
            <ChevronRight />
          </button>
        )}
        <div>
          <Wrench />
          <span>
            日常小工具<small>規劃中</small>
          </span>
        </div>
      </footer>
    </section>
  );
}
