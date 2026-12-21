import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { exhibits } from './data';
export function SiteMenu({open,onOpenChange,onWorkshop}:{onWorkshop?:()=>void;open:boolean;onOpenChange(open:boolean):void}){
  const pages=[['我怎麼做產品決定','/about'],['個人背景與興趣','/about-v1'],['履歷','/resume'],['聯絡 Jack','/index-backup#contact']];
  return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Trigger asChild><button className="exhibit-site-menu-trigger" aria-label="全站選單" title="全站選單"><Menu size={21}/></button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="jack-chat-overlay"/><Dialog.Content className="jack-chat exhibit-site-menu"><header><div><Dialog.Title>探索作品集</Dialog.Title><Dialog.Description>直接前往想看的頁面</Dialog.Description></div><Dialog.Close className="jack-chat-close" aria-label="關閉全站選單"><X size={20}/></Dialog.Close></header><nav className="exhibit-site-links" aria-label="全站導覽"><h3>認識 Jack</h3>{pages.map(([label,path])=><Link key={path} to={path} onClick={()=>onOpenChange(false)}>{label}<ArrowUpRight size={16}/></Link>)}<h3>作品案例</h3><Link to="/index-backup#projects" onClick={()=>onOpenChange(false)}>所有專案<ArrowUpRight size={16}/></Link>{exhibits.filter(e=>e.path).map(e=><Link key={e.id} to={e.path!} onClick={()=>onOpenChange(false)}>{e.title}<ArrowUpRight size={16}/></Link>)}<h3>資源與合作</h3><Link to="/workshop" state={{source:'site_menu'}} onClick={e=>{
    if(onWorkshop&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();onWorkshop()}
    else onOpenChange(false)
  }}>Jack 工作室 · 資源與合作<ArrowUpRight size={16}/></Link><h3>個人實驗</h3><Link to="/#play-lab" onClick={()=>onOpenChange(false)}>Play Lab · 極速天際 SKY RUSH<ArrowUpRight size={16}/></Link><a href="https://babyflow-app.vercel.app/official" target="_blank" rel="noopener noreferrer">BabyFlow 官方介紹<span className="sr-only">（另開分頁）</span><ArrowUpRight size={16}/></a></nav></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
