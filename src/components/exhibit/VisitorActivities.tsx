import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { portraitCrop } from './portrait';
import { playSound } from './sound';
export type Activity = 'photo' | 'coffee' | null;
export function VisitorActivities({ activity, onClose, onCoffee, onPhoto, night, background }: {activity: Activity;onClose:()=>void;onCoffee:()=>void;onPhoto:()=>void;night:boolean;background:()=>string|undefined}) {
  const video=useRef<HTMLVideoElement>(null), stream=useRef<MediaStream>(), active=useRef(false);
  const [error,setError]=useState(''),[ready,setReady]=useState(false),[pending,setPending]=useState(false),[photo,setPhoto]=useState(''),[flavor,setFlavor]=useState('');
  useEffect(()=>{active.current=activity==='photo';setError('');setPhoto('');setReady(false);setPending(false);setFlavor('');return()=>{active.current=false;stream.current?.getTracks().forEach(t=>t.stop());stream.current=undefined;};},[activity]);
  async function openCamera(){setPending(true);setError('');try{const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280}},audio:false});if(!active.current){media.getTracks().forEach(t=>t.stop());return;}stream.current=media;if(video.current){video.current.srcObject=media;await video.current.play();setReady(true);}}catch{if(active.current)setError('無法開啟相機。請確認瀏覽器權限，或關閉後繼續逛展館。');}finally{if(active.current)setPending(false);}}
  async function capture(){if(!video.current?.videoWidth)return;setPending(true);setError('');try{
    const v=video.current, frame=document.createElement('canvas');frame.width=v.videoWidth;frame.height=v.videoHeight;frame.getContext('2d')!.drawImage(v,0,0);playSound('photo');
    const crop=await portraitCrop(frame);if(!active.current)return;
    const image=new Image();image.src=background()??`${import.meta.env.BASE_URL}exhibit/entry-desktop${night?'-night':''}.png`;await image.decode();
    await document.fonts.load('500 28px Poppins');await document.fonts.ready;
    const {default:QRCode}=await import('qrcode');const qr=await QRCode.toDataURL('https://taiyun.design',{errorCorrectionLevel:'M',margin:4,width:180,color:{dark:'#142846',light:'#fffaf1'}});const qrImage=new Image();qrImage.src=qr;await qrImage.decode();if(!active.current)return;
    const canvas=document.createElement('canvas');canvas.width=1600;canvas.height=1100;const c=canvas.getContext('2d')!;c.fillStyle='#fffaf1';c.fillRect(0,0,1600,1100);c.drawImage(image,0,0,1600,900);
    c.fillStyle='#fffaf1';c.beginPath();c.arc(1305,650,232,0,Math.PI*2);c.fill();c.save();c.beginPath();c.arc(1305,650,218,0,Math.PI*2);c.clip();c.translate(1523,432);c.scale(-1,1);c.drawImage(frame,crop.x,crop.y,crop.size,crop.size,0,0,436,436);c.restore();
    c.fillStyle='#142846';c.font='600 42px Poppins, sans-serif';c.fillText('謝謝你來參觀 Jack 的展場',60,977);c.font='500 27px Poppins, sans-serif';const date=new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());c.fillText(`${date}  ·  taiyun.design`,60,1038);c.drawImage(qrImage,1360,916,170,170);
    setPhoto(canvas.toDataURL('image/png'));onPhoto();stream.current?.getTracks().forEach(t=>t.stop());setReady(false);
  }catch{setError('照片製作失敗，請再試一次。');}finally{setPending(false);}}

  return <Dialog open={activity!==null} onOpenChange={open=>{if(!open)onClose();}}><DialogContent className="exhibit-activity" onEscapeKeyDown={event=>event.stopPropagation()}><DialogHeader><DialogTitle>{activity==='photo'?'留一張展館合照':'今天想喝哪一杯？'}</DialogTitle><DialogDescription>{activity==='photo'?'開啟前鏡頭後拍攝。照片會製成純展館背景與圓形人像的紀念明信片，只在此瀏覽器處理，不上傳。':'選一顆膠囊，讓 Jack 為你準備咖啡。'}</DialogDescription></DialogHeader>
    {activity==='photo'?<>{photo?<img src={photo} alt="你的展館紀念明信片"/>:<video ref={video} muted playsInline aria-label="前鏡頭預覽" style={{display:ready?'block':'none',transform:'scaleX(-1)'}}/>}{ready&&<p role="status">Jack：看這邊，一、二、三！</p>}{error&&<p role="alert">{error}</p>}<div className="exhibit-actions">{!photo&&!ready&&<Button variant="contactLink" disabled={pending} onClick={openCamera}><span>{pending?'正在開啟…':'同意並開啟前鏡頭'}</span></Button>}{ready&&<Button disabled={pending} onClick={capture}><span>{pending?'正在製作…':'拍照'}</span></Button>}{photo&&<><Button asChild variant="contactLink"><a href={photo} download="Jack-Gallery-Photo.png"><span>下載紀念照</span></a></Button><Button variant="contactLink" onClick={()=>{setPhoto('');void openCamera();}}><span>重拍</span></Button></>}</div></>:<><div className="exhibit-coffee-options">{[{name:'衣索比亞',note:'花香・柑橘',color:'#c88647'},{name:'尼加拉瓜',note:'可可・堅果',color:'#8461a5'},{name:'低咖啡因',note:'柔和・焦糖',color:'#468c80'}].map(item=><button key={item.name} disabled={!!flavor} onClick={()=>{setFlavor(item.name);onCoffee();}}><span style={{background:item.color}} className="exhibit-capsule"/><strong>{item.name}</strong><small>{item.note}</small></button>)}</div>{flavor&&<p role="status">已選擇 {flavor}。Jack 正在準備你的咖啡。</p>}<Button variant="contactLink" onClick={onClose}><span>{flavor?'看 Jack 泡咖啡':'回展館'}</span></Button></>}
  </DialogContent></Dialog>;
}
