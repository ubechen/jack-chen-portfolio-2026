import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  NotebookPen,
  ScanSearch,
  UserRound,
  BriefcaseBusiness,
} from 'lucide-react';
import portrait from '@/assets/portrait-jack.webp';
import {
  profile,
  workshopIntro,
  sections,
  services,
  resources,
  type WorkshopResource,
} from '@/content/studio';
import { available, hasAsset, studioPaths, type StudioView } from '@/content/studioRoutes';
import { MailDraft } from '../exhibit/MailDraft';
import { record, type Entry } from './events';
import './studio.css';

type Props = {
  view: StudioView;
  go(view: StudioView): void;
  source: Entry;
  close?: ReactNode;
  ask: ReactNode;
};

const headings: Record<StudioView, string> = {
  studio: '認識 Jack Chen 陳泰運',
  workshop: '創作與合作',
  resources: 'ChatGPT 食品包裝設計教學',
  services: '產品體驗優化諮詢',
  contact: '聯絡 Jack',
};

function StudioLink({ dest, go, className, children }: Pick<Props, 'go'> & {
  dest: StudioView; className: string; children: ReactNode;
}) {
  return (
    <Link className={className} data-dest={dest} to={studioPaths[dest] + '/'} onClick={event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.shiftKey || event.metaKey) return;
      event.preventDefault();
      go(dest);
    }}>
      {children}
    </Link>
  );
}

function Points({ items }: { items: typeof profile.skills }) {
  return (
    <ol className="ws-points">
      {items.map((item, i) => (
        <li key={item.title}>
          <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}

function Bio({ go, ask }: Pick<Props, 'go' | 'ask'>) {
  return (
    <>
      <div className="ws-intro">
        <div>
          <h2>{profile.title}</h2>
          <strong className="ws-role">{profile.role}</strong>
        </div>
        <img src={portrait} width="116" height="116" alt="陳泰運 Jack Chen" />
        <div>
          {profile.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      <Points items={profile.skills} />
      <p>
        想看我怎麼做取捨？從 <Link className="ws-link" to="/project/ai-pc/#product-decision">AI PC 功能排序</Link>
        看問卷如何影響提案，或從 <Link className="ws-link" to="/project/drone/#product-decision">無人機地面控制站</Link>
        看實機操作如何影響按鍵設計。
      </p>
      <div className="ws-actions">
        <Link className="ws-button" to="/about">
          工作方式
          <ArrowUpRight />
        </Link>
        <Link className="ws-button ws-primary" to="/resume">
          查看履歷
          <ArrowUpRight />
        </Link>
        {ask}
      </div>
      <div className="ws-foot">
        <p>{profile.note}</p>
        <StudioLink className="ws-link" dest="workshop" go={go}>
          {profile.action}
          <ArrowRight />
        </StudioLink>
      </div>
    </>
  );
}

function Workshop({ go }: Pick<Props, 'go'>) {
  return (
    <>
      <div className="ws-kicker">JACK’S WORKSHOP</div>
      <h2>創作與合作</h2>
      <p>{workshopIntro}</p>
      <div className="ws-cards">
        {sections.map((card) => {
          const service = card.view === 'services';
          const Icon = service ? ScanSearch : NotebookPen;
          return (
            <StudioLink key={card.view} dest={card.view} className="ws-card" go={go}>
              <span className="ws-art">
                <Icon strokeWidth={1.75} />
              </span>
              {service && <span className="ws-badge">{services[0].consultationType}</span>}
              <span className="ws-card-title">
                <strong>{card.title}</strong>
                <span lang="en">{card.english}</span>
              </span>
              <span className="ws-desc">{card.description}</span>
              <span className="ws-link">
                {card.action}
                <ArrowRight />
              </span>
            </StudioLink>
          );
        })}
      </div>
    </>
  );
}

function Resource({ item, source }: { item: WorkshopResource; source: Entry }) {
  const [requested, setRequested] = useState(false);
  const base = import.meta.env.BASE_URL + 'workshop/';
  const [index, setIndex] = useState(0);
  const ready = available(item);
  const examples = item.examples ?? [{
    image: item.coverImage, label: item.title, alt: item.title, width: undefined, height: undefined,
  }];
  const gallery = examples.filter((example) => hasAsset(example.image));
  const photo = gallery[index];
  const url = base + item.file;
  return (
    <article>
      <div className="ws-kicker">FREE RESOURCES</div>
      <h2>{item.title}</h2>
      <ul className="ws-tags">
        {item.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <p>{item.description}</p>
      {ready && item.id === 'chatgpt-packaging' && (
        <p>同一款貢丸，換個銷售情境，包裝要怎麼改？一般款用黑底和色條區分口味，蔬食款用淺色袋身與植物圖案，奢華款則用分格盒和金色文字呈現食材。三組都是設計練習，圖上的成分與數值僅供示意。</p>
      )}
      {ready && photo && (
        <figure className="ws-preview">
          <a
            href={base + photo.image}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={'另開分頁放大' + photo.label + '包裝概念圖'}
          >
            <img
              decoding="async"
              className="ws-cover"
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              src={base + photo.image}
            />
            <span>
              <ScanSearch />
            </span>
          </a>
          {gallery.length > 1 && (
            <div role="group" aria-label="包裝設計範例">
              {gallery.map((example, i) => (
                <button key={example.image} aria-pressed={index === i} onClick={() => setIndex(i)}>
                  {example.label}
                </button>
              ))}
            </div>
          )}
        </figure>
      )}
      {ready && item.id === 'chatgpt-packaging' && (
        <p>練習時，先寫下希望讀者最先看見的資訊，再一次只改版面、顏色或攝影情境中的一項。把兩張圖縮到手機大小，確認口味還能一眼分辨。想看同一套方法如何用在多張圖上，可以讀 <Link className="ws-link" to="/project/esg-board-game/#product-decision">Wi-Thrive 桌遊插圖案例</Link>。</p>
      )}
      {ready && item.format && <strong className="ws-file">{item.format}</strong>}
      {ready ? (
        <>
          <div className="ws-actions">
            <a
              className="ws-button"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => record('workshop_resource_preview', source, 'resources', item.id)}
            >
              預覽 PDF
              <ArrowUpRight />
            </a>
            <a
              className="ws-button ws-primary"
              href={url}
              download={item.file}
              onClick={() => {
                record('workshop_download_click', source, 'resources', item.id);
                setRequested(true);
              }}
            >
              免費下載
              <Download />
            </a>
          </div>
          <p role="status">{requested ? '這份是我整理的 AI 創作筆記，希望對你有幫助！' : ''}</p>
        </>
      ) : (
        <div className="ws-notice">
          <FileText />
          <span>
            {import.meta.env.DEV
              ? '待補素材 · 請確認 PDF、封面與發布狀態。'
              : '這份筆記還在整理中，暫時無法預覽或下載 PDF。'}
          </span>
        </div>
      )}
    </article>
  );
}

function Services({ go, source }: Pick<Props, 'go' | 'source'>) {
  return services
    .filter((s) => s.status === 'published')
    .map((service) => (
      <article key={service.id}>
        <div className="ws-kicker">PRODUCT EXPERIENCE REVIEW</div>
        <h2>{service.title}</h2>
        {service.description.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <h3>我可以協助你</h3>
        <Points items={service.benefits} />
        {service.relatedProjects.map((project) => (
          <Link
            key={project.href}
            className="ws-case"
            to={project.href}
            onClick={() => record('workshop_case_click', source, 'services', service.id)}
          >
            <span>
              <strong>{project.title}</strong>
              <span>{project.description}</span>
            </span>
            <span className="ws-link">
              查看改善案例
              <ArrowRight />
            </span>
          </Link>
        ))}
        <h3>{service.consultationType}</h3>
        {service.terms.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <StudioLink
          className="ws-button ws-primary"
          dest="contact"
          go={() => {
            record('workshop_contact_click', source, 'services', service.id);
            go('contact');
          }}
        >
          {service.action}
          <ArrowRight />
        </StudioLink>
      </article>
    ));
}

function Contact() {
  const intent = services.find((item) => item.status === 'published')?.contactIntent;
  return (
    <section className="ws-contact">
      <div className="ws-kicker">CONTACT JACK</div>
      <h2>{intent}</h2>
      <a className="ws-link" href={'mailto:taiyun0614@gmail.com?subject=' + encodeURIComponent(intent)}>
        taiyun0614@gmail.com
        <ArrowUpRight />
      </a>
      <MailDraft intent={intent} />
    </section>
  );
}

export default function Studio({ view, go, source, close, ask }: Props) {
  const modal = !!close;
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef<StudioView>();
  const positions = useRef<Partial<Record<StudioView, number>>>({});
  const top = view === 'studio' || view === 'workshop';
  const change = (next: StudioView) => {
    if (next === view) return;
    positions.current[view] = modal ? root.current?.querySelector('.ws-scroll')?.scrollTop : window.scrollY;
    go(next);
  };
  useEffect(() => {
    const prev = previous.current;
    if (view === prev) return;
    previous.current = view;
    if (!prev) record('studio_open', source, view);
    if (top) record('studio_tab_view', source, view);
    if (view === 'workshop') record('workshop_open', source, view);
    if (view === 'services')
      for (const s of services)
        if (s.status === 'published') record('workshop_service_view', source, view, s.id);
    if (view === 'resources') for (const r of resources) record('workshop_resource_view', source, view, r.id);
    const el = root.current;
    const restore = prev && el.querySelector<HTMLElement>('[data-dest="' + prev + '"]');
    const focus = restore || el.querySelector<HTMLElement>(top ? '[aria-selected="true"]' : '.ws-back');
    if (modal || prev) focus?.focus({ preventScroll: true });
    const offset = positions.current[view] || 0;
    if (modal) el.querySelector('.ws-scroll').scrollTop = offset;
    else if (prev) {
      const id = requestAnimationFrame(() => window.scrollTo({ top: offset, behavior: 'instant' }));
      return () => cancelAnimationFrame(id);
    }
  }, [view, source, top, modal]);
  useEffect(() => {
    const v = window.visualViewport;
    const el = root.current?.closest<HTMLElement>('.cp-workroom');
    if (!el || !v) return;
    function resize() {
      el.style.setProperty('--ws-height', v.height + 'px');
      el.style.top = v.offsetTop + v.height / 2 + 'px';
      if (el.contains(document.activeElement) && document.activeElement?.matches('input,textarea')) {
        document.activeElement.scrollIntoView({ block: 'nearest' });
      }
    }
    resize();
    v.addEventListener('resize', resize);
    v.addEventListener('scroll', resize);
    return () => {
      v.removeEventListener('resize', resize);
      v.removeEventListener('scroll', resize);
    };
  }, []);
  const Heading = modal ? 'div' : 'h1';
  return (
    <div className="ws" ref={root}>
      {!top && !modal && <h1 className="sr-only">{headings[view]}</h1>}
      <header className="ws-header">
        {top ? (
          <div>
            <div className="ws-kicker">JACK’S PRODUCT CAMPUS</div>
            <Heading className="ws-title">Jack 工作室{!modal && <span className="sr-only"> · {headings[view]}</span>}</Heading>
          </div>
        ) : (
          <StudioLink className="ws-back ws-link" dest={view === 'contact' ? 'services' : 'workshop'} go={change}>
            <ArrowLeft />
            {view === 'contact' ? '返回產品體驗優化' : '返回工作坊'}
          </StudioLink>
        )}
        {close}
      </header>
      {top ? (
        <Tabs.Root className="ws-tabs" value={view} onValueChange={(v) => change(v as StudioView)}>
          <Tabs.List aria-label="Jack 工作室">
            <Tabs.Trigger value="studio">
              <UserRound />
              <span>認識 Jack</span>
              <span lang="en">Studio</span>
            </Tabs.Trigger>
            <Tabs.Trigger value="workshop">
              <BriefcaseBusiness />
              <span>創作與合作</span>
              <span lang="en">Workshop</span>
            </Tabs.Trigger>
          </Tabs.List>
          <div className="ws-scroll">
            <Tabs.Content value="studio">
              <Bio go={change} ask={ask} />
            </Tabs.Content>
            <Tabs.Content value="workshop">
              <Workshop go={change} />
            </Tabs.Content>
          </div>
        </Tabs.Root>
      ) : (
        <div key={view} className="ws-scroll ws-detail" tabIndex={0}>
          {view === 'resources' ? (
            resources.map((item) => <Resource item={item} key={item.id} source={source} />)
          ) : view === 'services' ? (
            <Services go={change} source={source} />
          ) : (
            <Contact />
          )}
        </div>
      )}
    </div>
  );
}
