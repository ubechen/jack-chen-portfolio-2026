import { useState } from 'react';
import { ArrowRight, ChevronRight, Footprints, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { exhibits } from '../components/exhibit/data';
import { byId, type Stop } from './navigation';
import { face, interests, visits, type Interest, type Walk } from './visits';
import './walking.css';

export function GuideMenu({
  interest,
  start,
  close,
  initial = 'routes',
}: {
  interest?: Interest;
  start: (walk: Walk) => void;
  close: () => void;
  initial?: 'routes' | 'projects';
}) {
  const [page, setPage] = useState(initial);
  const routes = page === 'routes';
  const order = interest ? [interest, ...interests.filter((id) => id !== interest)] : interests;
  return (
    <div className="cp-guide-actions cp-guide-menu" aria-label="選擇導覽" role="group">
      <header>
        <img src={face()} alt="Jack" />
        <button aria-pressed={routes} onClick={() => setPage('routes')}>
          推薦路線
        </button>
        <button aria-pressed={!routes} onClick={() => setPage('projects')}>
          自己選專案
        </button>
        <button aria-label="收起導覽" onClick={close}>
          <X />
        </button>
      </header>
      {routes && <p className="cp-guide-note">想先了解什麼？我會帶你逛三站。</p>}
      <div className="cp-guide-list" key={page}>
        {routes
          ? order.map((id) => {
              const v = visits[id];
              return (
                <button key={id} onClick={() => start({ stops: v.stops, index: 0, interest: id })}>
                  <span>
                    {v.routeTitle}
                    <small>{v.description}</small>
                  </span>
                  <ChevronRight />
                </button>
              );
            })
          : exhibits.map((e) => (
              <button key={e.id} onClick={() => start({ stops: [e.id], index: 0 })}>
                <img src={e.thumbnail} alt="" />
                <span>
                  {e.title}
                  <small>{e.id === 'moldmage' && '精選案例 · '}{e.subtitle}</small>
                </span>
                <ChevronRight />
              </button>
            ))}
      </div>
    </div>
  );
}

export function WalkControls({
  walk,
  moving,
  start,
  show,
  end,
  skip,
}: {
  walk: Walk;
  moving: boolean;
  start: (walk: Walk) => void;
  show: (id: Stop) => void;
  end: () => void;
  skip: () => void;
}) {
  const { stops, index, interest } = walk;
  const id = stops[index];
  const name = byId(id).name;
  const label =
    (
      {
        studio: '進入工作室',
        booth: '拍張明信片',
        media: '開啟遊戲',
        collection: '靠近看車',
        babyflow: '看介紹',
        cafe: '去點餐',
      } as Partial<Record<Stop, string>>
    )[id] ?? '看案例';
  return (
    <div className="cp-guide-actions cp-walk" aria-live="polite">
      <strong>
        <Footprints />
        {moving ? '跟著 Jack 前往 ' : ''}
        {name}
        {stops.length > 1 && (
          <small>
            {index + 1} / {stops.length}
          </small>
        )}
      </strong>
      <div>
        {moving ? (
          <button onClick={skip}>略過移動</button>
        ) : (
          <>
            {id === 'studio' && interest === 'career' ? (
              <Link to="/resume" target="_blank">
                查看履歷 ↗
              </Link>
            ) : (
              <button onClick={() => show(id)}>{label}</button>
            )}
            {stops[index + 1] && (
              <button className="primary" onClick={() => start({ ...walk, index: index + 1 })}>
                下一站 <ArrowRight />
              </button>
            )}
          </>
        )}
        <button onClick={end}>結束導覽</button>
      </div>
    </div>
  );
}
