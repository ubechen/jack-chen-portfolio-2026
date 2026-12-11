import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { exhibits } from './data';
export function SiteMenu({open,onOpenChange}:{open:boolean;onOpenChange(open:boolean):void}){
  const pages=[['作品集首頁','/'],['How I Work · 工作方式','/about'],['Resume · 履歷','/resume'],['更多關於 Jack','/about-v1'],['所有專案','/index-backup#projects'],['聯絡 Jack','/index-backup#contact']];
  return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Trigger asChild><button className="exhibit-site-menu-trigger" aria-label="全站選單" title="全站選單"><Menu size={21}/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="jack-chat-overlay"/><Dialog.Content className="jack-chat exhibit-site-menu"><header><div><Dialog.Title>探索作品集</Dialog.Title><Dialog.Description>直接前往想看的頁面</Dialog.Description></div><Dialog.Close className="jack-chat-close" aria-label="關閉全站選單"><X size={20}/></Dialog.Close></header><nav className="exhibit-site-links" aria-label="全站導覽"><h3>關於 Jack</h3>{pages.map(([label,path])=><Link key={path} to={path} onClick={()=>onOpenChange(false)}>{label}<ArrowUpRight size={16}/></Link>)}<h3>專案案例</h3>{exhibits.filter(e=>e.path).map(e=><Link key={e.id} to={e.path!} onClick={()=>onOpenChange(false)}>{e.title}<ArrowUpRight size={16}/></Link>)}<h3>Side Project</h3><a href="https://babyflow-app.vercel.app/official" target="_blank" rel="noopener noreferrer">BabyFlow 官方介紹<span className="sr-only">（另開分頁）</span><ArrowUpRight size={16}/></a></nav></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
