const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
// The static garage is also the source for the showroom and picker.
const cards=all('.fleet a')
const cars=cards.map(card=>[
 new URL(card.href).searchParams.get('car'),
 card.querySelector('img').getAttribute('src'),
 card.querySelector('b').textContent
])
const featured=cars
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
// Retain the original photo attribution only for the two in-game QR codes.
const entry=new URLSearchParams(location.search)
const attribution=entry.get('utm_source')==='photo' && entry.get('utm_medium')==='qr' &&
 ['garage','explore'].includes(entry.get('utm_content')) ?
 new URLSearchParams({utm_source:'photo',utm_medium:'qr',utm_content:entry.get('utm_content')}).toString() : ''
function link(code,extra=''){
 const path='../play-lab/?car='+encodeURIComponent(code)+extra
 return attribution?path+'&'+attribution:path
}
if(attribution)$('.storyLinks .cta').href='../play-lab/?'+attribution
// One selection per vehicle for this visit. The 595 uses paint 25 as its original finish.
const remembered=new Map()
function finishFor(code){
 const paint=remembered.get(code)
 const custom=paint!=null&&paint!==(code==='500'?25:0)
 const key=custom?code+'-'+paint:code
 return {key,custom,stem:(custom?'art/painted/':'art/')+key,href:link(code,paint==null?'':'&paint='+paint)}
}
let paintTimer
let active=0,lit=true,seq=0
const room=$('.showroom'), model=$('#model'),stageLamp=$('#lampSwitch'),sound=$('#audioSwitch'),music=$('#music')
$('.progress').innerHTML='<span></span>'.repeat(featured.length)
// A single status per surface, driven by the requested image or actual player events.
function loadStatus(parent){
 const status=document.createElement('div')
 status.className='loadStatus'
 status.hidden=true
 status.setAttribute('role','status')
 status.setAttribute('aria-live','polite')
 parent.append(status)
 return (text='',retry=null)=>{
  status.classList.toggle('failed',!!retry)
  status.hidden=!text
  if(status.dataset.message===text&&!retry)return
  status.dataset.message=text
  status.replaceChildren()
  if(text){
   const label=document.createElement('span')
   label.textContent=text
   status.append(label)
   if(retry){
    const button=document.createElement('button')
    button.type='button'
    button.textContent='重試'
    button.onclick=retry
    status.append(button)
   }
  }
 }
}
const carStatus=loadStatus(room)
const waitFor=ms=>new Promise(r=>setTimeout(r,ms))
function decode(src){
 const image=new Image()
 image.src=src
 return image.decode().then(()=>image)
}
const bodyImage=$('.car'),reflection=$('.reflect')
const hubPaths='art/rolling/'
// The game's silent light passes use the same 1800 × 990 camera as the wheel rig.
const signalBoxes={"Patrol":[[719,213,292,117],[868,226,306,122]],"Hwy":[[193,210,814,527],[312,220,859,554]],"Bin":[[422,238,913,134],[422,238,913,134],[422,238,913,134],[422,238,822,133]]}
function signalPasses(code){
 const positions=signalBoxes[code]
 if(!positions||(!lit&&code==='Bin'))return []
 return Promise.all(positions.map(async ([x,y,w,h],i)=>{
  const img=await decode(hubPaths+code+'-flash-'+i+'.webp')
  img.alt=''
  img.className='signal '+(code==='Bin'?'amber':'patrol')+(i===0?' first':'')
  img.setAttribute('aria-hidden','true')
  Object.assign(img.style,{left:x/18+'%',top:y/9.9+'%',width:w/18+'%',height:h/9.9+'%',animationDelay:(-((positions.length-i)%positions.length)*(code==='Bin'?187:480))+'ms'})
  return img
 })).catch(()=>[])
}
const cached=new Map()
async function wheels(code,key){
 if(cached.has(key))return cached.get(key)
 const request=Promise.all([
  fetch(hubPaths+code+'.json').then(r=>r.json()),
  decode(hubPaths+key+'-0-web.webp'),
  decode(hubPaths+key+'-1-web.webp')
 ]).then(([data,...images])=>data.rects.map(({x,y,size},i)=>{
  const hub=document.createElement('span')
  hub.className='hub'
  hub.setAttribute('aria-hidden','true')
  Object.assign(hub.style,{left:x/14.4+'%',top:y/7.92+'%',width:size/14.4+'%',height:size/7.92+'%'})
  images[i].alt=''
  hub.append(images[i])
  return hub
 })).catch(()=>{if(cached.get(key)===request)cached.delete(key);return []})
 if(cached.size>=2)cached.delete(cached.keys().next().value)
 cached.set(key,request)
 return request
}
function stopArrival(){
 model.classList.remove('arriving')
 model.querySelectorAll('.hub').forEach(hub=>hub.remove())
}
model.addEventListener('animationend',e=>{
 if(e.animationName==='pull-in')stopArrival()
})
if(!reduced){
 const hero=$('.hero')
 const streaks=document.createElement('div')
 streaks.className='traces'
 streaks.innerHTML='<i></i><i></i><i></i>'
 $('.grain').before(streaks)
 let inView=true
 const pause=()=>hero.classList.toggle('resting',!inView||document.hidden||!!document.querySelector('dialog[open]'))
 new IntersectionObserver(([e])=>{inView=e.isIntersecting;pause()}).observe(hero)
 document.addEventListener('visibilitychange',pause)
 const dialogs=new MutationObserver(pause)
 all('dialog').forEach(el=>dialogs.observe(el,{attributes:true,attributeFilter:['open']}))
}
const lightStrip=document.createElement('span')
lightStrip.className='light-strip'
lightStrip.setAttribute('aria-hidden','true')
// Frames rendered from the two different in-game hidden-lamp mechanisms.
const lampRigs={
 F40:{sheet:'lights.webp',columns:1,rows:11,duration:360},
 XJ220:{sheet:'xj-shutters.webp',columns:5,rows:5,duration:440}
}
let lightProgress=1,firstShow=true
// Keep only the active paint's pop-up frames. The body stays still while the lights move.
let lampCache
const heroVersion=code=>code==='F40'?'?v=studio-05':''
function lampImages(code){
 const {stem,custom}=finishFor(code)
 if(lampCache?.stem===stem)return lampCache.request
 const sheet=custom?stem+'-lights.webp':hubPaths+lampRigs[code].sheet
 const request=Promise.all([decode(sheet+heroVersion(code)),decode(stem+'-off.webp'+heroVersion(code)),decode(stem+'.webp'+heroVersion(code))])
  .catch(()=>{if(lampCache?.request===request)lampCache=null;return null})
 lampCache={stem,request}
 return request
}
function lampLabel(){
 stageLamp.setAttribute('aria-pressed',lit)
 const group=cars[active][0]==='Bin'?'車燈與警示燈':'車燈'
 stageLamp.title=(lit?'關閉':'打開')+group
 stageLamp.setAttribute('aria-label',group)
}
async function show(step=0){
 clearTimeout(paintTimer);paintTimer=0
 const token=++seq
 const initial=firstShow
 const enter=!reduced&&room.getBoundingClientRect().bottom>0&&(!!step||firstShow&&entry.get('start')!=='parked')
 if(firstShow)model.classList.add('preparing')
 firstShow=false
 active=(active+step+featured.length)%featured.length
 const [code,,label]=featured[active]
 $('#pickCar').setAttribute('aria-label',label+'，第 '+(active+1)+' 台，共 16 台。展開全部車款')
 lampLabel()
 const {key,custom,stem,href}=finishFor(code)
 $('#start').href=href
 document.dispatchEvent(new Event('showcar'))
 $('.counter strong').textContent=label
 $('.counter b').textContent=String(active+1).padStart(2,'0')
 all('.progress span').forEach((s,i)=>s.classList.toggle('current',i===active))
 if(step){
  stopArrival()
  model.classList.add('changing')
 }
 room.setAttribute('aria-busy','true')
 if(initial||step)carStatus(initial?'展示車庫載入中':label+' 載入中')
 else waitFor(160).then(()=>{if(token===seq&&room.getAttribute('aria-busy')==='true')carStatus(label+' 載入中')})
 if(step&&!reduced)await waitFor(55)
 if(token!==seq)return
 const source=stem+(lit?'':'-off')+'.webp'+heroVersion(code)
 const reflected=stem+'-reflect.webp'+heroVersion(code)
 const [hubs,body,mirror,signals]=await Promise.all([
  enter?Promise.race([wheels(code,key),waitFor(custom?2500:900).then(()=>[])]):[],
  decode(source).catch(()=>null),
  reflection.getAttribute('src')===reflected?null:decode(reflected).catch(()=>null),
  signalPasses(code),
  step&&!reduced?waitFor(115):null
 ])
 if(token!==seq||key!==finishFor(code).key)return
 room.setAttribute('aria-busy','false')
 carStatus()
 if(!body){
  carStatus('車輛載入失敗',()=>show())
  return
 }
 reflection.hidden=!mirror&&reflection.getAttribute('src')!==reflected
 lightStrip.remove()
 lightProgress=lit?1:0
 model.classList.toggle('off',!lit)
 model.classList.toggle('other',!!active)
 if(bodyImage.getAttribute('src')!==source)bodyImage.src=source
 if(custom||$('#tuner').getAttribute('src')?.startsWith('art/painted/'))$('#tuner').src=source
 bodyImage.alt=label+(lit?'，開啟頭燈':'，關閉頭燈')
 if(mirror)reflection.src=reflected
 model.querySelectorAll('.signal').forEach(node=>node.remove())
 model.append(...signals)
 if(code==='Patrol'||code==='Hwy'){
  // The two roof lenses share the same model transform as the baked light passes.
  const centers=code==='Patrol'?[[858,273],[1022,287]]:[[848,269],[1020,282]]
  centers.forEach(([x,y],i)=>{
   const glow=document.createElement('span')
   glow.className='signal beacon-glow'+(i?' red':'')
   glow.setAttribute('aria-hidden','true')
   Object.assign(glow.style,{left:x/18+'%',top:y/9.9+'%',animationDelay:i?'-480ms':'0ms'})
   model.append(glow)
  })
 }
 model.classList.remove('changing','preparing')
 if(enter&&hubs.length===2){
  model.append(...hubs)
  model.classList.add('arriving')
 }
}
const carList=$('#carList')
$('#thumbnails').innerHTML=cars.map(([,asset,title])=>'<button><img loading="lazy" src="'+asset+'" alt=""><span>'+title+'</span></button>').join('')
const picks=all('#thumbnails button')
picks.forEach((button,i)=>button.onclick=()=>{carList.close();show(i-active)})
$('#pickCar').onclick=()=>{
 picks.forEach((button,i)=>button.setAttribute('aria-pressed',active===i))
 carList.showModal()
 picks[active].focus({preventScroll:true})
 picks[active].scrollIntoView({block:'nearest',behavior:'instant'})
}
carList.querySelector('.circle').onclick=()=>carList.close()
carList.onclick=e=>{if(e.target===carList){const r=carList.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)carList.close()}}
show()
$('#prev').onclick=()=>show(-1)
$('#nextCar').onclick=()=>show(1)
// Only the upper nose changes while the pop-up lamps move. Keep the floor intact.
async function headlights(on){
 lit=on
 lampLabel()
 const code=featured[active][0],rig=lampRigs[code]
 if(!rig||reduced||model.matches('.changing,.preparing')||paintTimer||room.getAttribute('aria-busy')==='true')return show()
 const token=++seq,target=on?1:0
 if(!lightStrip.isConnected)waitFor(160).then(()=>{
  if(seq===token&&!lightStrip.isConnected&&lightProgress!==target)carStatus('車燈載入中')
 })
 const bundle=await lampImages(code)
 if(token!==seq)return
 carStatus()
 if(!bundle)return show()
 const [strip,closed,open]=bundle
 strip.alt=''
 lightStrip.dataset.car=code
 lightStrip.replaceChildren(strip)
 model.append(lightStrip)
 bodyImage.src=closed.src
 model.classList.add('off')
 // Reverse from the current position, keeping the timing of the game's hinge.
 const from=lightProgress,t0=performance.now()
 function move(now){
  if(token!==seq)return
  const travel=Math.max(0,now-t0)/rig.duration
  lightProgress=on?Math.min(1,from+travel):Math.max(0,from-travel)
  const t=lightProgress
  const pose=code==='XJ220'?t*t*(3-2*t):t
  const frame=Math.round(pose*(rig.columns*rig.rows-1))
  const x=-(frame%rig.columns)*100/rig.columns
  const y=-Math.floor(frame/rig.columns)*100/rig.rows
  strip.style.transform='translate('+x+'%,'+y+'%)'
  if(t!==target){requestAnimationFrame(move);return}
  bodyImage.src=(on?open:closed).src
  bodyImage.alt=code+(on?'，開啟頭燈':'，關閉頭燈')
  model.classList.toggle('off',!on)
  lightStrip.remove()
 }
 move(t0)
}
stageLamp.onclick=()=>headlights(!lit)
let px
room.onpointerdown=e=>{px=e.clientX;room.setPointerCapture(e.pointerId)}
room.onpointerup=e=>{if(Math.abs(px-e.clientX)>35)show(Math.sign(px-e.clientX));px=null}
room.onpointercancel=()=>px=null
const header=$('header')
function menu(open){
 header.classList.toggle('open',open)
 $('.nav-toggle').setAttribute('aria-expanded',open)
 $('.nav-toggle').setAttribute('aria-label',open?'關閉選單':'開啟選單')
 $('.nav-toggle use').setAttribute('href',open?'#close':'#menu')
}
$('.nav-toggle').onclick=()=>menu(!header.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.nav-toggle'))menu(false)})
document.onkeydown=e=>{
 if(document.querySelector('dialog[open]'))return
 if(e.key==='Escape')menu(false)
 if(scrollY<$('.hero').clientHeight*.55&&['ArrowRight','ArrowLeft'].includes(e.key))show(e.key==='ArrowRight'?1:-1)
}
music.volume=.35
const toggleMusic=()=>{
 const on=!music.paused
 sound.setAttribute('aria-pressed',on)
 sound.title=on?'暫停背景音樂':'播放背景音樂'
 $('#audioSwitch use').setAttribute('href',on?'#sound':'#silent')
}
music.onplay=music.onpause=toggleMusic
sound.onclick=()=>music.paused?music.play():music.pause()

function tabs(selector,select){
 const buttons=all(selector+' button')
 buttons.forEach((b,i)=>{
  if(!b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed','false')
  b.onclick=()=>{buttons.forEach(k=>k.setAttribute('aria-pressed',b===k));select(i,b)}
 })
}
// Lazy photographs retain their original aspect ratio while waiting for the network.
for(const pic of all('.album img,#scenery')){
 const shell=document.createElement('div')
 shell.className='photoSurface'
 shell.dataset.mark='right'
 pic.before(shell)
 shell.append(pic)
 const status=loadStatus(shell)
 const update=()=>{
  if(!pic.complete)status('圖片載入中')
  else if(pic.naturalWidth)status()
  else status('圖片無法載入',()=>{status('圖片載入中');pic.src=pic.src})
 }
 new MutationObserver(update).observe(pic,{attributes:true,attributeFilter:['src']})
 pic.addEventListener('load',update)
 pic.addEventListener('error',update)
 update()
}
tabs('#photos',i=>{
 const f=$('.album img')
 f.src='assets/'+['shelf.webp','XJ220-model.webp','XJ220-game.webp'][i]
 f.alt=$('.album span').textContent=['模型車合照','XJ220 · 實體收藏','XJ220 · 數位車庫'][i]
})
if(attribution)cards.forEach((card,i)=>{card.href=link(cars[i][0])})
tabs('#filter',filter=>{
 cards.forEach(card=>{card.hidden=filter!==0&&Number(card.dataset.group)!==filter})
})
const orbitStatus=loadStatus($('.viewerBox'))
const orbit=$('#orbit'),swatches=$('#colors'),help=$('#viewHelp')
const paintIntro=$('.paletteHead .lead')
const introCopy=paintIntro.innerHTML
let pendingCar
let near=false,turntable,selected,loading=false,loaded=false,failed=false,retry=0
$('#paintCar').onclick=$('#pickCar').onclick
function selectCar(){
 const [code,,label]=cars[active]
 if(selected===code)return
 selected=code
 loaded=false
 turntable?.clear()
 paintIntro.innerHTML=introCopy
 $('#paintCar strong').textContent=label
 $('#tuner').src=finishFor(code).stem+(lit?'':'-off')+'.webp'+heroVersion(code)
 $('#tuner').alt=label
 $('#customize').href=finishFor(code).href
 $('#colorName').textContent=''
 swatches.replaceChildren()
 $('.viewTools').hidden=true
 help.textContent=failed?'目前顯示車款照片，360° 瀏覽需要 WebGL。':'正在準備 360° 視角…'
 clearTimeout(pendingCar)
 if(near&&!failed){
  orbitStatus('360° 車模載入中')
  pendingCar=setTimeout(prepare,100)
 }
}
function modelLost(){
 failed=true
 orbit.classList.remove('ready')
 $('.viewTools').hidden=true
 swatches.replaceChildren()
 $('#colorName').textContent=''
 $('#customize').href=finishFor(selected).href
 help.textContent='目前顯示車款照片，360° 瀏覽需要 WebGL。'
 orbitStatus()
}
function palette(code,finishes){
 const fixed=finishes.length===1
 if(fixed)paintIntro.innerHTML='拖曳車身，360° 欣賞細節。<br>這台車有專屬塗裝，換台車試試其他配色。'
 const buttons=[]
 function choose([id,title]){
  turntable.paint(id)
  const previous=finishFor(code).key
  remembered.set(code,id)
  const {key,href}=finishFor(code)
  $('#start').href=href
  // The orbit updates immediately. Coalesce taps before fetching hero images.
  if(key!==previous){
   clearTimeout(paintTimer)
   paintTimer=setTimeout(()=>{if(code===featured[active][0])show()},240)
  }
  $('#colorName').textContent=title+(fixed?' · 固定塗裝':'')
  $('#customize').href=href
  for(const b of buttons)b.setAttribute('aria-pressed',Number(b.dataset.paint)===id)
 }
 if(!fixed)for(const finish of finishes){
  const [id,title,swatch]=finish
  const b=document.createElement('button')
  b.dataset.paint=id
  b.title=title
  b.setAttribute('aria-label',title)
  b.style.setProperty('--c',swatch)
  b.onclick=()=>choose(finish)
  buttons.push(b)
 }
 swatches.style.setProperty('--columns',buttons.length<=7?buttons.length:6)
 swatches.replaceChildren(...buttons)
 choose(finishes.find(([id])=>id===remembered.get(code))||finishes[0])
 help.textContent='拖曳環繞與俯視，雙指縮放'
 $('.viewTools').hidden=false
}
async function prepare(){
 if(!near||loading||loaded||failed)return
 const code=selected
 loading=true
 orbitStatus('360° 車模載入中')
 try{
  if(!turntable){
   const module=await import('./art/turn.js?v=beacons-1'+(retry?'-'+retry:''))
   try{turntable=module.setup(modelLost)}catch(err){modelLost();throw err}
  }
  if(code!==selected||!near)return
  const finishes=await turntable.load(code,()=>code===selected)
  if(!finishes||code!==selected)return
  palette(code,finishes)
  loaded=true
  orbitStatus()
 }catch(err){
  console.warn(err)
  if(!failed&&code===selected){
   help.textContent='目前顯示車款照片。'
   orbitStatus('車模載入失敗',()=>{retry++;prepare()})
  }
 }finally{
  loading=false
  if(selected!==code)prepare()
 }
}
selectCar()
document.addEventListener('showcar',selectCar)
$('#backToCar').addEventListener('click',()=>{
 if(paintTimer){clearTimeout(paintTimer);paintTimer=0;show()}
})
// A smooth jump to a later section can briefly pass through the 3D viewer.
let passing
new IntersectionObserver(([entry])=>{
 near=entry.isIntersecting
 clearTimeout(passing)
 if(!near)return
 const target=document.getElementById(location.hash.slice(1))
 if(target&&target.getBoundingClientRect().top>innerHeight)passing=setTimeout(prepare,350)
 else prepare()
},{rootMargin:'550px'}).observe(orbit)
const viewer=$('#viewer'),film=$('#viewer video')
const clips=all('.screen video')
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  entry.target.inView=entry.isIntersecting
  sync(entry.target)
 }
},{threshold:.2})
function sync(v){
 if(v.inView&&!v.stopped&&!document.hidden&&!viewer.open)v.play().catch(()=>{})
 else v.pause()
}
clips.forEach(v=>{
 const toggle=v.nextElementSibling
 v.stopped=reduced
 const state=()=>{
  toggle.innerHTML=v.paused?'<svg><use href="#playIcon"/></svg>':'Ⅱ'
  toggle.setAttribute('aria-label',v.paused?'播放影片':'暫停影片')
 }
 state()
 toggle.onclick=()=>{v.stopped=!v.paused;sync(v)}
 v.onpause=v.onplay=state
 observer.observe(v)
})
function clip(el,name,poster){
 el.poster=poster?'media/'+poster+'?v=studio-05':''
 el.src=(['garage','tune','photo'].includes(name)?'assets/':'media/')+name+'.mp4?v=beacons-1'
 el.stopped=false
 sync(el)
}
tabs('.details',i=>clip(clips[0],['F40-awake','wing-rise','available'][i],['F40-lights.webp','wing-rise.webp','available.jpg'][i]))
tabs('#racing',i=>{
 $('.race').classList.toggle('full',i>=2)
 const name=['pocket','intercept','LB744-launch','garage','tune','photo'][i]
 clip(clips[1],name)
 clips[1].poster=(i===0?'art/':i<3?'media/':'assets/')+name+'.jpg?v=beacons-1'
 $('#raceLink').firstChild.nodeValue=(i===5?'自由探索':i>=3?'進入車庫':'準備競賽')+' '
 $('#raceLink').href=link(['500','Patrol','Revuelto','Taxi','Patrol','Chiron'][i],i===5?'&course=city&mode=explore':'&course=exhibit'+(i===1?'&lighting=night':''))
})
const trips=[
 {code:'Taxi',tag:'city',file:'Taxi',views:[
  '沿著高架彎道往前開，左邊是河上的橋，右邊是山腰的纜車。',
  '在圓山觀景台，讓小黃和圓山飯店、台北 101 一起入鏡。',
  '夜裡從側面拍小黃，遠處的纜車沿著山腰排成一列。'
 ]},
 {code:'Revuelto',tag:'exhibit',file:'LB744',views:[
  '開上展場屋頂，從這裡能看見園區拱門和下一段起伏的彎道。',
  '傍晚站在彎道前方，等綠色跑車從晚霞下轉出來。',
  '從高處俯瞰，車燈把前方的彎道照亮了。'
 ]},
 {code:'F40',tag:'outer',file:'F40',views:[
  '從彎道上方往下拍，可以透過後擋風玻璃看見 F40 的引擎。',
  '把鏡頭放低，跟著 F40 朝夕陽駛上長直線。',
  '入夜後，F40 翻起頭燈，沿著紅白路緣駛出彎道。'
 ]}
]
let course=0,time=1
function updateTrip(){
 const {code,tag,file,views}=trips[course]
 const period=['day','dusk','night'][time]
 const scenery=$('#scenery')
 scenery.src='media/'+file+'-'+period+'.webp?v=studio-05'
 scenery.alt=all('#time button')[time].textContent+'的'+all('#course button')[course].textContent+'，'+(file==='Taxi'?'黃色計程車':file)+'。'+views[time]
 $('#routeText').textContent=views[time]
 $('#explore').href=link(code,'&mode=explore&course='+tag+'&lighting='+period)
}
tabs('#course',i=>{course=i;updateTrip()})
tabs('#time',i=>{time=i;updateTrip()})
all('[data-preview]').forEach(a=>a.addEventListener('click',()=>{
 const i=trips.findIndex(t=>t.tag===a.dataset.preview)
 all('#course button')[i].click()
}))
updateTrip()
const quality=document.createElement('select')
quality.id='movieQuality'
quality.setAttribute('aria-label','影片畫質')
quality.innerHTML='<option value="1080">1080p</option><option value="720">720p</option>'
$('#expand-film').before(quality)
const filmStatus=loadStatus($('.cinema'))
const fullFilm=film.getAttribute('src')
const sourceFor=q=>q==='720'?'art/rolling/trailer-720.mp4?v=beacons-1':fullFilm
const net=navigator.connection
let preferredQuality='',resumePoint=null,bufferTimer=0,stalls=0
function chooseQuality(){
 return preferredQuality||((innerWidth<800||net?.saveData||net?.downlink<5)?'720':'1080')
}
function videoReady(){
 clearTimeout(bufferTimer)
 filmStatus()
}
function videoRetry(){
 clearTimeout(bufferTimer)
 if(!viewer.open||!film.hasAttribute('src'))return
 filmStatus('影片暫時無法播放',()=>loadMovie(quality.value==='1080'?'720':quality.value))
}
function loadMovie(q,position=film.currentTime||0,playNow=true){
 clearTimeout(bufferTimer)
 quality.value=q
 stalls=0
 resumePoint=position
 filmStatus('影片載入中')
 $('#seek').disabled=true
 film.preload='auto'
 film.src=sourceFor(q)
 if(playNow)film.play().catch(e=>{
  if(e.name==='AbortError'||!viewer.open)return
  if(e.name==='NotAllowedError')videoReady()
  else videoRetry()
 })
}
quality.onchange=()=>{
 preferredQuality=quality.value
 loadMovie(preferredQuality,film.currentTime,!film.paused&&!film.ended)
}
film.addEventListener('loadedmetadata',()=>{
 if(resumePoint>0)film.currentTime=Math.min(resumePoint,film.duration)
 resumePoint=null
})
film.addEventListener('playing',videoReady)
film.addEventListener('ended',videoReady)
film.addEventListener('error',videoRetry)
film.addEventListener('canplay',()=>{if(film.paused)videoReady()})
film.addEventListener('pause',()=>{if(!film.error)videoReady()})
film.addEventListener('seeking',()=>filmStatus('正在跳轉'))
film.addEventListener('seeked',()=>{if(film.paused||film.readyState>=3)videoReady()})
film.addEventListener('waiting',()=>{
 if(!viewer.open||film.paused)return
 filmStatus(film.currentTime>0?'影片緩衝中':'影片載入中')
 clearTimeout(bufferTimer)
 if(!preferredQuality&&quality.value==='1080'&&!film.seeking&&film.currentTime>.1&&++stalls>=2){
  loadMovie('720',film.currentTime)
  return
 }
 if(!preferredQuality&&quality.value==='1080')bufferTimer=setTimeout(()=>{
  if(viewer.open&&!film.paused&&film.readyState<3)loadMovie('720',resumePoint??film.currentTime)
 },3000)
})
for(const v of clips){
 const status=loadStatus(v.parentElement)
 const ready=()=>status()
 v.addEventListener('waiting',()=>{if(!v.paused)status(v.currentTime?'影片緩衝中':'影片載入中')})
 for(const type of ['playing','pause','emptied','canplay'])v.addEventListener(type,ready)
 v.addEventListener('error',()=>status('短片無法載入',()=>{ready();v.load();v.stopped=false;sync(v)}))
}
// Keep the strip and the large viewer native scroll surfaces for touch and trackpads.
// Mouse drags release onto the nearest photograph without triggering its click.
function mouseScroll(el, snap) {
 let drag
 el.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('.loadStatus'))return
  drag={id:e.pointerId,x:e.clientX,left:el.scrollLeft}
 })
 el.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId||!(e.buttons&1)||el.scrollWidth<=el.clientWidth)return
  const distance=e.clientX-drag.x
  if(!drag.moved&&Math.abs(distance)<5)return
  if(!drag.moved){
   drag.moved=true
   el.setPointerCapture(e.pointerId)
   el.classList.add('dragging')
  }
  el.scrollLeft=drag.left-distance
 })
 function finish(e){
  if(!drag||drag.id!==e.pointerId)return
  const last=drag
  drag=null
  if(!last.moved)return
  const end=el.scrollLeft
  el.classList.remove('dragging')
  snap(last.left,end)
 }
 for(const type of ['pointerup','lostpointercapture','pointercancel'])el.addEventListener(type,finish)
}
const rail=$('.prints'),photos=all('.prints img')
const back=$('#photoBack'),forward=$('#photoForward')
const gridButton=$('#photoGrid'),stripButton=$('#photoStrip'),morePhotos=$('#morePhotos')
const smallAlbum=matchMedia('(max-width:740px)')
let overview=false,albumChoice=false,selectedPhoto=0
const motion=reduced?'instant':'smooth'
const photoLeft=i=>photos[i].parentElement.offsetLeft
function expandPhotos(expanded){
 rail.classList.toggle('expanded',expanded)
 morePhotos.setAttribute('aria-expanded',String(expanded))
 morePhotos.textContent=expanded?'收合相簿':'展開全部照片'
}
function albumLayout(grid){
 if(!overview)selectedPhoto=railIndex(rail.scrollLeft)
 overview=grid
 gridButton.setAttribute('aria-pressed',String(grid))
 stripButton.setAttribute('aria-pressed',String(!grid))
 $('#photoArrows').hidden=grid
 morePhotos.hidden=!grid
 rail.classList.toggle('overview',grid)
 expandPhotos(grid&&selectedPhoto>=(smallAlbum.matches?9:12))
 if(!grid)panRail(selectedPhoto,'instant')
}
gridButton.onclick=stripButton.onclick=e=>{
 albumChoice=true
 if(overview!==(e.currentTarget===gridButton))albumLayout(!overview)
}
smallAlbum.addEventListener('change',()=>{if(!albumChoice)albumLayout(smallAlbum.matches)})
morePhotos.onclick=()=>{
 const collapse=rail.classList.contains('expanded')
 expandPhotos(!collapse)
 if(collapse){
  selectedPhoto=0
  gridButton.focus({preventScroll:true})
  gridButton.scrollIntoView({behavior:motion,block:'start'})
 }
}
albumLayout(smallAlbum.matches)
function railIndex(left){
 return photos.reduce((best,_,i)=>Math.abs(photoLeft(i)-left)<Math.abs(photoLeft(best)-left)?i:best,0)
}
function panRail(i,behavior=motion){
 if(overview){
  selectedPhoto=i
  if(!photos[i].parentElement.offsetWidth)expandPhotos(true)
  photos[i].parentElement.scrollIntoView({block:'nearest',behavior})
  return
 }
 rail.scrollTo({left:photoLeft(Math.max(0,Math.min(photos.length-1,i))),behavior})
}
function railEnds(){
 back.disabled=rail.scrollLeft<=1
 forward.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1
}
back.onclick=()=>panRail(railIndex(rail.scrollLeft)-1)
forward.onclick=()=>panRail(railIndex(rail.scrollLeft)+1)
rail.addEventListener('scroll',railEnds,{passive:true})
new ResizeObserver(railEnds).observe(rail)
rail.addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)||(!overview&&['ArrowUp','ArrowDown'].includes(e.key)))return
 const i=photos.indexOf(e.target.querySelector('img'))
 if(i<0)return
 e.preventDefault()
 const direction=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1
 let next=Math.max(0,Math.min(photos.length-1,i+direction))
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  const current=photos[i].parentElement
  const center=b=>b.offsetLeft+b.offsetWidth/2
  let row=null,best=Infinity
  next=i
  for(let j=i+direction;j>=0&&j<photos.length;j+=direction){
   const button=photos[j].parentElement
   if(!button.offsetWidth){if(direction>0)next=j;break}
   if(current.offsetTop===button.offsetTop)continue
   row??=button.offsetTop
   if(row!==button.offsetTop)break
   const dx=Math.abs(center(button)-center(current))
   if(dx<best){best=dx;next=j}
  }
 }
 panRail(next)
 photos[next].parentElement.focus({preventScroll:true})
})
mouseScroll(rail,(start,end)=>{
 if(overview)return
 const i=railIndex(start)
 const step=Math.abs(end-start)>35?Math.sign(end-start):0
 const nearest=railIndex(end)
 panRail(i===nearest?i+step:nearest)
})
const reader=$('#photoReader'),slides=$('#photoSlides'),browse=$('#photoBrowse')
let currentPhoto=0
function readPhoto(index){
 const img=photos[index]
 currentPhoto=index
 for(const [i,slide] of Array.from(slides.children).entries()){
  slide.setAttribute('aria-hidden',i!==index)
  if(Math.abs(index-i)>2)slide.querySelector('img').removeAttribute('src')
 }
 $('#photoLabel').textContent=img.alt
 // Only request the full image and neighbours when someone opens the viewer.
 for(let i=Math.max(index-1,0);i<=Math.min(photos.length-1,index+1);i++){
  const full=slides.children[i].querySelector('img')
  if(!full.hasAttribute('src'))full.src=photos[i].dataset.full||photos[i].src
 }
}
function movePhoto(step){
 const next=(currentPhoto+photos.length+step)%photos.length
 const wrap=Math.abs(next-currentPhoto)>1
 readPhoto(next)
 slides.scrollTo({left:slides.children[next].offsetLeft,behavior:wrap?'instant':motion})
}
function showPhotos(img){
 const index=photos.indexOf(img)
 browse.hidden=index<0
 slides.replaceChildren()
 for(const source of index<0?[img]:photos){
  const frame=document.createElement('div'),photo=new Image()
  photo.alt=source.alt
  photo.draggable=false
  // Fit the wordmark to the photograph, excluding the viewer's letterbox.
  const print=document.createElement('figure')
  print.append(photo)
  frame.append(print)
  slides.append(frame)
  const status=loadStatus(frame)
  status('相片載入中')
  photo.onload=()=>{
   print.style.setProperty('--aspect',photo.naturalWidth/photo.naturalHeight)
   print.classList.toggle('vertical',photo.naturalHeight>photo.naturalWidth)
   print.dataset.mark=source.parentElement.dataset.mark
   status()
  }
  photo.onerror=()=>status('相片無法載入',()=>{status('相片載入中');photo.src=photo.src})
  if(index<0)photo.src=img.src
 }
 if(index>=0)readPhoto(index)
 slides.scrollLeft=slides.children[Math.max(index,0)].offsetLeft
}
slides.addEventListener('scroll',()=>{
 if(!viewer.open||reader.hidden||browse.hidden||!slides.clientWidth)return
 const i=Math.max(0,Math.min(photos.length-1,Math.round(slides.scrollLeft/slides.getBoundingClientRect().width)))
 if(i!==currentPhoto)readPhoto(i)
},{passive:true})
mouseScroll(slides,(start,end)=>{
 if(browse.hidden)return
 const delta=end-start
 const step=Math.abs(delta)>Math.min(50,slides.clientWidth*.12)?Math.sign(delta):0
 const i=Math.round(start/slides.clientWidth)+step
 slides.scrollTo({left:i*slides.clientWidth,behavior:motion})
})
$('#photoPrevious').onclick=()=>movePhoto(-1)
$('#photoNext').onclick=()=>movePhoto(1)
viewer.addEventListener('keydown',e=>{
 if(reader.hidden||browse.hidden||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  movePhoto(e.key==='ArrowRight'?1:-1)
 }
})

let resume=false
function openViewer(img){
 resume=!music.paused
 music.pause()
 reader.hidden=!img
 $('.cinema').hidden=!!img
 viewer.classList.toggle('movie',!img)
 viewer.setAttribute('aria-label',img?(photos.includes(img)?'愛車攝影相簿':img.alt):'SKY RUSH 完整預告片')
 viewer.showModal()
 if(img)showPhotos(img)
 clips.forEach(sync)
 if(!img){
  $('#elapsed').textContent='0:00';$('#seek').value=0
  loadMovie(chooseQuality(),0)
  $('#play-film').focus({preventScroll:true})
 }
}
$('.watch').onclick=()=>openViewer()
all('.prints button, .cabinet button').forEach(b=>b.onclick=()=>openViewer(b.querySelector('img')))
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.close'))viewer.close()}
viewer.onclose=()=>{
 if(!reader.hidden&&!browse.hidden){
  photos[currentPhoto].parentElement.focus({preventScroll:true})
  panRail(currentPhoto,'instant')
 }
 slides.replaceChildren()
 reader.hidden=true
 viewer.classList.remove('wide')
 $('#seek').disabled=true
 videoReady();resumePoint=null
 film.pause();film.removeAttribute('src');film.load()
 clips.forEach(sync)
 if(resume)music.play().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{clips.forEach(sync);if(document.hidden)film.pause()})

;(()=>{
  const one=$,dialog=viewer
  const icon=(button,id)=>button.querySelector('use').setAttribute('href','#'+id)
  function choose(attr, callback) {
    const buttons = all('button[data-' + attr + ']')
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
        callback(button.dataset[attr])
      })
      button.addEventListener('keydown', e => {
        if (!['ArrowRight','ArrowLeft'].includes(e.key)) return
        e.preventDefault()
        const next = buttons[(index + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length]
        next.focus({preventScroll: true})
        next.click()
      })
    })
  }
  const imageReady = async filename => {
    const image = new Image()
    image.src = 'assets/' + filename + '.webp?v=studio-05'
    await image.decode()
    return image.src
  }
  // Restrict the video context menu only. Links, text and controls keep normal browser behaviour.
  for (const video of [film, ...clips]) {
    video.addEventListener('contextmenu', e => e.preventDefault())
    video.addEventListener('dragstart', e => e.preventDefault())
  }
  const cinema = one('.cinema')
  const play = one('#play-film')
  const seek = one('#seek')
  const sound = one('#filmSound')
  const volume = one('#volume')
  const full = one('#expand-film')
  const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
  function buttonState(button, label, glyph) {
    button.title = label
    button.setAttribute('aria-label', label)
    icon(button, glyph)
  }
  function showTime() {
    const time = clock(film.currentTime)
    one('#elapsed').textContent = time
    seek.value = film.currentTime
    seek.setAttribute('aria-valuetext', time + ' / ' + one('#duration').textContent)
  }
  function showPlayback() {
    buttonState(play, film.ended ? '重新播放' : film.paused ? '播放' : '暫停', film.paused ? 'triangle' : 'pause')
  }
  function toggleFilm() {
    if (film.paused) film.play().catch(showPlayback)
    else film.pause()
  }
  function showVolume() {
    const silent = film.muted || !film.volume
    volume.value = silent ? 0 : film.volume
    buttonState(sound, silent ? '開啟聲音' : '靜音', silent ? 'quiet' : 'speaker')
  }
  function showSize() {
    const expanded = document.fullscreenElement === cinema || dialog.classList.contains('wide')
    buttonState(full, expanded ? '離開全螢幕' : '全螢幕', expanded ? 'shrink' : 'enlarge')
  }
  film.addEventListener('loadedmetadata', () => {
    if (!Number.isFinite(film.duration)) return
    seek.max = film.duration
    seek.disabled = false
    one('#duration').textContent = clock(film.duration)
    showTime()
  })
  for (const event of ['play','pause','ended']) film.addEventListener(event, showPlayback)
  film.addEventListener('timeupdate', showTime)
  film.addEventListener('volumechange', showVolume)
  film.addEventListener('click', toggleFilm)
  play.addEventListener('click', toggleFilm)
  seek.addEventListener('input', () => { film.currentTime = Number(seek.value) })
  sound.addEventListener('click', () => {
    if (!film.volume) {
      film.volume = 1
      film.muted = false
    } else film.muted = !film.muted
  })
  volume.addEventListener('input', () => {
    film.volume = Number(volume.value)
    film.muted = !film.volume
  })
  // iPhones that cannot expand a container use the system movie player.
  const canExpand = document.fullscreenEnabled && cinema.requestFullscreen
  function fitWindow(fit) {
    dialog.classList.toggle('wide', fit)
    showSize()
  }
  full.addEventListener('click', async () => {
    if (document.fullscreenElement === cinema) return document.exitFullscreen()
    if (dialog.classList.contains('wide')) return fitWindow(false)
    try {
      if (canExpand) return await cinema.requestFullscreen()
      if (film.readyState && film.webkitEnterFullscreen) return film.webkitEnterFullscreen()
    } catch {
      // Some browsers deny fullscreen for a modal. Keep controls usable in the viewport.
    }
    if (dialog.open) fitWindow(true)
  })
  dialog.addEventListener('cancel', e => {
    if (dialog.classList.contains('wide')) {
      e.preventDefault()
      fitWindow(false)
    }
  })
  document.addEventListener('fullscreenchange', showSize)
  dialog.addEventListener('keydown', e => {
    if (film.closest('.cinema').hidden || e.ctrlKey || e.altKey || e.metaKey || e.target.matches('input')) return
    if (e.key === 'k' || (e.key === ' ' && !e.target.matches('button'))) toggleFilm()
    else if (e.key === 'm') sound.click()
    else if (e.key === 'f') full.click()
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      if (film.readyState) film.currentTime = Math.max(0, Math.min(film.duration, film.currentTime + (e.key === 'ArrowRight' ? 5 : -5)))
    } else return
    e.preventDefault()
  })
  showPlayback()
  showVolume()
  showSize()
  film.controls = false
  one('.transport').hidden = false

  const stage = one('.splitStage')
  const compareStatus=loadStatus(stage)
  const split = one('#split')
  const real = one('.real')
  const game = one('.game')
  const nameFor = code => code === 'Taxi' ? '計程車' : code
  function reveal(at=split.valueAsNumber) {
    const percentage = Math.round(split.valueAsNumber)
    stage.style.setProperty('--at', at + '%')
    split.setAttribute('aria-valuetext','模型實拍 ' + percentage + '%，遊戲畫面 ' + (100-percentage) + '%')
    one('.tag.left').style.opacity = percentage < 20 ? '0' : '1'
    one('.tag.right').style.opacity = percentage > 80 ? '0' : '1'
  }
  split.addEventListener('input', () => reveal())
  // Capture the divider immediately. Elsewhere keep vertical page scrolling
  // until the first deliberate sideways movement, then hold that direction.
  let drag = null
  function positionSplit(x) {
    const fraction = (x - drag.left - drag.offset) / drag.width
    // Move at finger resolution while retaining one-percent keyboard steps.
    const percent = Math.max(0, Math.min(1, fraction)) * 100
    split.valueAsNumber = Math.round(percent)
    reveal(percent)
  }
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag || e.target.closest('.loadStatus')) return
    const {left,width} = stage.getBoundingClientRect()
    if (!width) return
    const handle = !!e.target.closest('.seam')
    const direct = e.pointerType !== 'touch'
    drag = {
      id:e.pointerId, x:e.clientX, y:e.clientY, left, width,
      offset:handle && !direct ? e.clientX-left-width*split.valueAsNumber/100 : 0,
      axis:handle || direct ? 'x' : null
    }
    stage.setPointerCapture(e.pointerId)
    if (direct) {
      e.preventDefault()
      split.focus({preventScroll:true})
      positionSplit(e.clientX)
    }
  })
  function lockAxis(x,y) {
    if (!drag.axis) {
      const dx = Math.abs(x-drag.x), dy = Math.abs(y-drag.y)
      if (Math.max(dx,dy) < 6) return
      drag.axis = dy > dx * 1.7 ? 'y' : 'x'
    }
    return drag.axis
  }
  // Pointer capture alone cannot stop a browser from claiming a diagonal pan.
  stage.addEventListener('touchmove', e => {
    if (!drag || e.touches.length !== 1 || !e.cancelable) return
    const finger = e.touches[0]
    if (lockAxis(finger.clientX,finger.clientY) === 'x') e.preventDefault()
  }, {passive:false})
  stage.addEventListener('touchstart', e => {
    if (e.touches.length > 1) drag = null
  }, {passive:true})
  stage.addEventListener('pointermove', e => {
    if (drag?.id === e.pointerId && lockAxis(e.clientX,e.clientY) === 'x') positionSplit(e.clientX)
  })
  stage.addEventListener('pointerup', e => {
    if (drag?.id !== e.pointerId) return
    if (drag.axis !== 'y') positionSplit(e.clientX)
    drag = null
  })
  for (const type of ['pointercancel','lostpointercapture']) {
    stage.addEventListener(type, e => {
      if (drag?.id === e.pointerId) drag = null
    })
  }
  reveal()
  let comparison = 0
  choose('match', async car => {
    const current = ++comparison
    compareStatus('對照圖載入中')
    const [photo, render] = await Promise.all([imageReady(car + '-model'),imageReady(car + '-game')]).catch(()=>[])
    if (current !== comparison) return
    if(!photo){compareStatus('圖片暫時無法載入',()=>{const btn=one('[data-match="'+car+'"]');btn.setAttribute('aria-pressed','false');btn.click()});return}
    compareStatus()
    const name = nameFor(car)
    stage.dataset.match = car
    real.src = photo
    real.alt = '實體 ' + name + ' 模型車'
    game.src = render
    game.alt = '遊戲裡的 ' + name
    one('#match-name').textContent = name
    split.setAttribute('aria-label', name + ' 模型實拍顯示比例')
    split.value = '50'
    reveal()
  })
})()
