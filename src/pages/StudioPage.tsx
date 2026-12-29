import { useState } from 'react';
import SearchHead from "@/components/SearchHead";
import { useNavigate, useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { AskJack } from '@/components/exhibit/AskJack';
import '@/components/exhibit/exhibit.css';
import Studio from '@/components/studio/Studio';
import { studioPaths, viewAt } from '@/content/studioRoutes';
import type { Entry } from '@/components/studio/events';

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
      <SearchHead />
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
