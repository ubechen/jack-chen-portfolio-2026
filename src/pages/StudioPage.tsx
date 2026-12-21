import { useState } from 'react';
import { Head } from 'vite-react-ssg';
import { useNavigate, useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { AskJack } from '@/components/exhibit/AskJack';
import '@/components/exhibit/exhibit.css';
import Studio from '@/components/studio/Studio';
import { studioPaths, viewAt } from '@/content/studioRoutes';
import type { Entry } from '@/components/studio/events';

const titles = {
  studio: '認識 Jack',
  workshop: '創作與合作',
  resources: '免費資源',
  services: '產品體驗優化',
  contact: '產品體驗諮詢',
};
export default function StudioPage() {
  const [chat, setChat] = useState(false);
  const { pathname, state } = useLocation();
  const navigate = useNavigate();
  const view = viewAt(pathname) ?? 'studio';
  const source: Entry = ['traditional_home', 'site_menu', 'ask_jack'].includes(state?.source)
    ? state.source
    : 'direct_link';
  return (
    <>
      <Head>
        <title>{titles[view]}｜Jack 工作室 · Jack Chen 陳泰運</title>
      </Head>
      <Navigation />
      <main className="ws-page">
        <Studio
          view={view}
          source={source}
          go={(next) => navigate(studioPaths[next], { state: { source } })}
          ask={<AskJack open={chat} onOpenChange={setChat} triggerClass="ws-button" />}
        />
      </main>
    </>
  );
}
