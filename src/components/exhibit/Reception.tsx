import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Download, Mail, ArrowUpRight } from 'lucide-react';
const links = [['Email','mailto:taiyun0614@gmail.com'],['LinkedIn','https://www.linkedin.com/in/tai-yun-chen/'],['Medium','https://medium.com/@taiyunchen'],['GitHub','https://github.com/ubechen']];
function download(text:string,type:string,name:string){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function Reception({open,onOpenChange}:{open:boolean;onOpenChange:(open:boolean)=>void}){
 const [name,setName]=useState(''),[message,setMessage]=useState('');
 const saveCard=()=>download('BEGIN:VCARD\r\nVERSION:3.0\r\nN:Chen;Jack;;;\r\nFN:Jack Chen 陳泰運\r\nTITLE:B2B / AI 產品經理\r\nEMAIL:taiyun0614@gmail.com\r\nURL:https://taiyun.design\r\nEND:VCARD\r\n','text/vcard;charset=utf-8','Jack-Chen.vcf');
 const saveDesign=()=>{
   const canvas=document.createElement('canvas');
   canvas.width=2100;canvas.height=1200;
   const c=canvas.getContext('2d')!;
   c.scale(2,2);
   c.fillStyle='#fffaf3';c.fillRect(0,0,1050,600);
   c.fillStyle='#172f4d';c.fill(new Path2D('M0 0H330L180 600H0Z'));
   c.fillStyle='#efb83e';c.fill(new Path2D('M60 80H110L88 135H38Z'));
   c.fillStyle='#172f4d';c.font='bold 62px Arial,sans-serif';c.fillText('Jack Chen',360,200);
   c.fillStyle='#526579';c.font='30px sans-serif';c.fillText('陳泰運 · B2B / AI 產品經理',364,265);
   c.fillStyle='#d3c8b5';c.fillRect(364,315,586,1);
   c.fillStyle='#172f4d';c.font='27px Arial,sans-serif';c.fillText('taiyun0614@gmail.com',364,390);c.fillText('taiyun.design',364,450);
   c.fillStyle='#9c762a';c.font='18px Arial,sans-serif';c.letterSpacing='3px';c.fillText('LET’S BUILD SOMETHING MEANINGFUL.',364,540);
   const link=document.createElement('a');
   link.href=canvas.toDataURL('image/png');link.download='Jack-Chen-business-card.png';link.click();
 };
 return <Dialog.Root open={open} onOpenChange={onOpenChange}><Dialog.Trigger asChild><button className="reception-launch" title="櫃檯資訊與交換名片"><span aria-hidden="true">ⓘ</span> 資訊與名片</button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="jack-chat-overlay"/><Dialog.Content className="reception-dialog"><Dialog.Close className="jack-chat-close" aria-label="關閉資訊櫃檯"><X size={20}/></Dialog.Close><Dialog.Title>很高興認識你</Dialog.Title><Dialog.Description>帶走我的名片，也歡迎留下你的故事。</Dialog.Description><div className="jack-business-card"><span className="card-monogram">J<span>▰</span></span><div><small>JACK’S PRODUCT GALLERY</small><h3>Jack Chen <span>陳泰運</span></h3><p>B2B／AI 產品經理</p><a href="mailto:taiyun0614@gmail.com">taiyun0614@gmail.com</a><p>taiyun.design</p></div></div><div className="reception-buttons"><button onClick={saveCard}><Download size={16}/>儲存聯絡人 .vcf</button><button onClick={saveDesign}><Download size={16}/>下載名片 PNG</button></div><nav aria-label="Jack 的聯絡平台">{links.map(([label,url])=><a key={label} href={url} target={url.startsWith('https')?'_blank':undefined} rel="noopener noreferrer">{label}<ArrowUpRight size={16}/></a>)}</nav><form onSubmit={e=>{e.preventDefault();window.location.href=`mailto:taiyun0614@gmail.com?subject=${encodeURIComponent('展館訪客交流｜'+(name.trim()||'新朋友'))}&body=${encodeURIComponent(`Jack 你好，\n\n我是 ${name.trim()||'展館訪客'}。\n\n${message.trim()}\n\n（如要交換名片，請在寄信前自行附上名片檔案。）`)}`;}}><h3>交換名片・留下回饋</h3><label>怎麼稱呼你<input value={name} maxLength={80} onChange={e=>setName(e.target.value)} placeholder="你的名字（選填）"/></label><label>想對 Jack 說的話<textarea required maxLength={2000} value={message} onChange={e=>setMessage(e.target.value)} placeholder="合作邀請、參觀心得，或簡單打聲招呼…"/></label><p className="reception-note">下一步會開啟你的郵件程式，請自行附加名片並按下寄送。網站不會上傳或保存這些資料；若未開啟郵件程式，可直接寄至上方 Email。</p><button type="submit"><Mail size={17}/>開啟郵件寄給 Jack</button></form></Dialog.Content></Dialog.Portal></Dialog.Root>;
}
