import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Angry,
  Check,
  Footprints,
  Frown,
  Glasses,
  Hand,
  Laugh,
  Meh,
  PersonStanding,
  Rotate3D,
  ScanFace,
  Shirt,
  Smile,
  UserRound,
} from 'lucide-react';
import type { Campus, View } from './engine';
import type { Pose } from './actor';
import type { Mood } from './expressions';
import { key, palettes, type Palette, type Outfit } from './visitor';
import './studio.css';

const FaceLab = lazy(() => import('./FaceLab').then((m) => ({ default: m.FaceLab })));

const angles = { front: '正面', side: '側面', back: '背面', close: '近景', spin: '360°' };
const emotions = [
  ['neutral', '自然', Meh],
  ['happy', '喜', Smile],
  ['angry', '怒', Angry],
  ['sad', '哀', Frown],
  ['laugh', '樂', Laugh],
] as const;

function Victory() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m9 12-3-8a1.65 1.65 0 0 1 3.1-1l3.1 7.3 3-7.3A1.65 1.65 0 0 1 18.3 4L16 11l2 .8q2 .8 1 5a7 7 0 0 1-13 1L4 14a1.6 1.6 0 0 1 2.9-1.3l1.4 2.8M16 11l-4 1a1.7 1.7 0 0 0 .5 3.3l2.5-.2-1 2.4M7 13l-.3-1a1.55 1.55 0 0 1 2.8-1.3l1 2.3q1 2-2 2.5" />
    </svg>
  );
}
const motions = [
  ['idle', '待機', PersonStanding],
  ['wave', '揮手', Hand],
  ['walk', '走路', Footprints],
  ['peace', '比 YA', Victory],
] as const;

function Wardrobe({ value, onChange }: { value: Outfit; onChange: (o: Outfit) => void }) {
  function change(patch: Partial<Outfit>) {
    const o = { ...value, ...patch };
    onChange(o);
    try {
      localStorage.setItem(key, JSON.stringify({ style: o.style, name: o.name, palette: o.palette }));
    } catch {
      /* session only */
    }
  }
  return (
    <>
      <div className="cp-identity">
        <div className="cp-choice" role="group" aria-label="訪客造型">
          <button aria-pressed={value.style === 'male'} onClick={() => change({ style: 'male' })}>
            男生
          </button>
          <button aria-pressed={value.style === 'female'} onClick={() => change({ style: 'female' })}>
            女生
          </button>
        </div>
        <label>
          <span>暱稱</span>
          <input
            maxLength={12}
            aria-label="訪客暱稱"
            placeholder="訪客暱稱"
            value={value.name}
            onChange={(e) => change({ name: e.target.value })}
          />
        </label>
      </div>
      <h3>整套配色</h3>
      <div className="cp-looks" role="group" aria-label="整套配色">
        {(Object.keys(palettes) as Palette[]).map((id) => {
          const set = palettes[id];
          const selected = value.palette === id;
          return (
            <button
              key={id}
              aria-pressed={selected}
              title={'整套配色 · ' + set.label}
              onClick={() => change({ palette: id })}
            >
              {selected && <Check />}
              <span aria-hidden>
                {[set.coat, set.pants, set.shoes].map((c) => (
                  <i key={c} style={{ backgroundColor: c }} />
                ))}
              </span>
              {set.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

type Props = {
  controller: Campus;
  guest: boolean;
  inspect: (guest: boolean) => void;
  value: Outfit;
  onChange: (value: Outfit) => void;
};
export function CharacterStudio({ controller, guest, inspect, value, onChange }: Props) {
  const [view, face] = useState<View>('front');
  const [pose, act] = useState<Pose>('idle');
  const [mood, feel] = useState<Mood>('neutral');
  const [moving, setMoving] = useState(false);
  const [editing, edit] = useState(false);
  const trial = guest && editing;
  function toggleFace(enabled: boolean) {
    edit(enabled);
    setMoving(false);
    const angle = enabled ? 'close' : 'front';
    face(angle);
    controller.face(angle);
  }
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const area = stage.current;
    function measure() {
      controller.frameStudio(area.getBoundingClientRect(), face);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    measure();
    return () => {
      observer.disconnect();
      controller.frameStudio(null);
    };
  }, [controller]);
  const settings = guest ? '穿搭' : '表情';
  const SettingsIcon = guest ? Shirt : Smile;
  return (
    <section
      className="cp-studio"
      aria-label="角色工作室"
      data-moving={moving}
      data-trial={trial || undefined}
    >
      <div ref={stage} className="cp-stage" />
      <button className="cp-leave" onClick={() => controller.inspect(false)}>
        <ArrowLeft />
        回園區
      </button>
      <div className="cp-roles" role="group" aria-label="切換角色">
        <button aria-pressed={guest} onClick={() => !guest && inspect(true)}>
          <UserRound />
          訪客
        </button>
        <button
          aria-pressed={!guest}
          onClick={() => {
            if (guest) {
              if (trial) toggleFace(false);
              inspect(false);
            }
          }}
        >
          <Glasses />
          Jack
        </button>
      </div>
      <div className="cp-controls">
        <div className="cp-switch" role="group" aria-label="設定分類">
          <button
            aria-pressed={!moving && !trial}
            onClick={() => (trial ? toggleFace(false) : setMoving(false))}
          >
            <SettingsIcon />
            {settings}
          </button>
          {guest && (
            <button aria-pressed={trial} onClick={() => toggleFace(true)}>
              <ScanFace />
              照片試配
            </button>
          )}
          <button
            aria-pressed={moving}
            onClick={() => {
              if (trial) toggleFace(false);
              setMoving(true);
            }}
          >
            <PersonStanding />
            動作
          </button>
        </div>
        <section className="cp-look">
          <h2>
            <SettingsIcon />
            {trial ? '試配臉型' : guest ? '訪客穿搭' : 'Jack 的表情'}
          </h2>
          {trial ? (
            <Suspense fallback={<p>正在準備試配工具…</p>}>
              <FaceLab
                initial={value.face}
                preview={(style) => controller.outfit({ ...value, face: style })}
                finish={(style) => {
                  if (style) {
                    const next = { ...value, face: style };
                    controller.outfit(next);
                    onChange(next);
                  }
                  toggleFace(false);
                }}
              />
            </Suspense>
          ) : guest ? (
            <Wardrobe
              value={value}
              onChange={(next) => {
                if (value.style !== next.style || value.palette !== next.palette) controller.outfit(next);
                onChange(next);
              }}
            />
          ) : (
            <div className="cp-reactions" role="group" aria-label="Jack 的表情">
              {emotions.map(([id, label, Icon]) => (
                <button
                  key={id}
                  aria-pressed={mood === id}
                  onClick={() => {
                    feel(id);
                    controller.emotion(id);
                  }}
                >
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
          )}
          {guest && !editing && (
            <button className="cp-try-face" onClick={() => toggleFace(true)}>
              <ScanFace />
              用照片試配臉型
            </button>
          )}
        </section>
        <section className="cp-motions" aria-label="角色動作">
          <h2>動作</h2>
          <div>
            {motions.map(([id, label, Icon]) =>
              !guest && id === 'peace' ? null : (
                <button
                  key={id}
                  aria-pressed={pose === id}
                  onClick={() => {
                    act(id);
                    controller.pose(id);
                  }}
                >
                  <Icon />
                  {label}
                </button>
              ),
            )}
          </div>
        </section>
      </div>
      <div className="cp-angles" role="group" aria-label="觀看角度">
        {(Object.keys(angles) as (keyof typeof angles)[]).map((id) => (
          <button
            key={id}
            aria-pressed={view === id}
            onClick={() => {
              face(id);
              controller.face(id);
            }}
          >
            {id === 'spin' ? <Rotate3D /> : id === 'close' ? <ScanFace /> : null}
            {angles[id]}
          </button>
        ))}
      </div>
    </section>
  );
}
