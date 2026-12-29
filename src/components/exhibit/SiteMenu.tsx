import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseIds, cases } from '@/content/search';
import { designExperience } from '@/content/identity';

type MenuProps = { onWorkshop?: () => void; open: boolean; onOpenChange(open: boolean): void };
const pages = [
  ['我怎麼做產品決定', '/about/'],
  ['個人背景與興趣', '/about-v1/'],
  ['履歷', '/resume/'],
  ['聯絡 Jack', '/index-backup/#contact'],
];

function DirectoryLinks({ onWorkshop, close }: { onWorkshop?: () => void; close?: () => void }) {
  const link = (label: string, path: string) => (
    <Link key={path} to={path} onClick={close}>{label}<ArrowUpRight size={16} /></Link>
  );
  return (
    <nav className="exhibit-site-links" aria-label="全站導覽">
      <p className="mt-3 text-sm leading-6 text-[#364e65]">
        我是 Jack Chen 陳泰運，有 {designExperience}，目前尋找 B2B／AI 產品經理的機會。
        我在模具廠和業助一起測試 AI 讀圖，也為醫院、飯店與賣場設計過機器人的操作流程。
      </p>
      <h3>認識 Jack</h3>
      {pages.map(([label, path]) => link(label, path))}
      {link('Jack’s Studio · 產品設計背景', '/studio/')}
      <h3>作品案例</h3>
      {link('所有專案', '/index-backup/#projects')}
      {caseIds.map(id => link(cases[id].label, '/project/' + id + '/'))}
      <h3>資源與合作</h3>
      <Link to="/workshop/" state={{ source: 'site_menu' }} onClick={e => {
        if (onWorkshop && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
          e.preventDefault();
          onWorkshop();
        } else close?.();
      }}>Jack 工作室 · 資源與合作<ArrowUpRight size={16} /></Link>
      {link('ChatGPT 食品包裝教學與 PDF', '/workshop/resources/')}
      {link('網站與產品體驗諮詢', '/workshop/services/')}
      <h3>個人實驗</h3>
      {close && link('Play Lab · 遊戲介紹', '/#play-lab')}
      <a href={import.meta.env.BASE_URL + 'play-lab/'}>極速天際 SKY RUSH · 開啟賽車遊戲<ArrowUpRight size={16} /></a>
      <a href="https://babyflow-app.vercel.app/official" target="_blank" rel="noopener noreferrer">BabyFlow 官方介紹<span className="sr-only">（另開分頁）</span><ArrowUpRight size={16} /></a>
    </nav>
  );
}

// This is the same navigation as the interactive menu, available before WebGL or JS.
export function ReadingDirectory() {
  return (
    <section className="cp-reader mx-auto hidden max-w-2xl px-3 py-10">
      <div className="px-5">
        <strong className="text-sm font-semibold tracking-wide">JACK’S PRODUCT CAMPUS</strong>
        <h2 className="mt-3 text-2xl font-bold">產品設計案例與履歷</h2>
      </div>
      <DirectoryLinks />
    </section>
  );
}

export function SiteMenu({ open, onOpenChange, onWorkshop }: MenuProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <button className="exhibit-site-menu-trigger" aria-label="全站選單" title="全站選單"><Menu size={21} /></button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="jack-chat-overlay" />
        <Dialog.Content className="jack-chat exhibit-site-menu">
          <header>
            <div>
              <Dialog.Title>探索作品集</Dialog.Title>
              <Dialog.Description>直接前往想看的頁面</Dialog.Description>
            </div>
            <Dialog.Close className="jack-chat-close" aria-label="關閉全站選單"><X size={20} /></Dialog.Close>
          </header>
          <DirectoryLinks close={() => onOpenChange(false)} onWorkshop={onWorkshop} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
