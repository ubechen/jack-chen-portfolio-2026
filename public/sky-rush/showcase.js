const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const cars=[
 ['F40','F40','F40',0],['XJ220','XJ220','XJ220',0],['959','959','959',0],['Zonda','C12','C12',0],
 ['Revuelto','LB744','LB744',0],['Chiron','Chiron','Chiron',0],['A80','JZA80','JZA80',0],['GC8','GC8','GC8',0],
 ['500','595','595',1],['F56','F56','F56',1],['Taxi','Taxi','計程車',2],['Uber','Uber','多元計程車',2],
 ['Patrol','Patrol','警車',2],['Hwy','Hwy','國道警車',2],['Post','Post','物流貨車',2],['Bin','Bin','垃圾車',2]
]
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
if(attribution)$('footer .cta').href='../play-lab/?'+attribution
let active=0,lit=true,seq=0
const room=$('.showroom'), model=$('#model'),stageLamp=$('#lampSwitch'),sound=$('#audioSwitch'),music=$('#music')
$('.progress').innerHTML='<span></span>'.repeat(featured.length)
function show(step=0){
 const token=++seq
 active=(active+step+featured.length)%featured.length
 const [code,,label]=featured[active]
 $('#pickCar').setAttribute('aria-label',label+'，第 '+(active+1)+' 台，共 16 台。展開全部車款')
 const source='art/'+code+(lit?'':'-off')+'.webp'
 stageLamp.setAttribute('aria-pressed',lit)
 stageLamp.title=lit?'關閉車燈':'打開車燈'
 $('#start').href=link(code)
 $('.counter strong').textContent=label
 $('.counter b').textContent=String(active+1).padStart(2,'0')
 all('.progress span').forEach((s,i)=>s.classList.toggle('current',i===active))
 if(step)model.classList.add('changing')
 const car=new Image()
 car.src=source
 Promise.all([car.decode().catch(()=>{}),new Promise(r=>setTimeout(r,step&&!reduced?190:0))]).then(()=>{
  if(token!==seq)return
  frame=lit?10:0
  model.classList.toggle('off',!lit)
  model.classList.toggle('other',!!active)
  $('.car').src=source
  $('.car').alt=label+(lit?'，開啟頭燈':'，關閉頭燈')
  $('.reflect').src='art/'+code+'-reflect.webp'
  model.classList.remove('changing')
 })
}
const carList=$('#carList')
$('#thumbnails').innerHTML=cars.map(([,asset,title])=>'<button><img loading="lazy" src="media/'+asset+'-alpha.webp" alt=""><span>'+title+'</span></button>').join('')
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
// The lift positions use the original 3D hinge, with identical camera and lighting.
let frame=10,frames
function headlights(on){
 lit=on
 if(active||reduced){show();return}
 const token=++seq
 stageLamp.setAttribute('aria-pressed',lit)
 stageLamp.title=lit?'關閉車燈':'打開車燈'
 model.classList.remove('changing','other')
 model.classList.add('off')
 if(!frames)frames=Array.from({length:11},(_,i)=>{
  const image=new Image()
  image.src='art/F40'+(i===10?'':i?'-'+i:'-off')+'.webp'
  return image
 })
 const target=on?10:0
 const move=()=>{
  if(seq!==token)return
  frame+=Math.sign(target-frame)
  $('.car').src=frames[frame].src
  if(frame!==target)setTimeout(move,35)
  else show()
 }
 move()
}
stageLamp.onclick=()=>{if(model.classList.contains('changing')){lit=!lit;show()}else headlights(!lit)}
if(!reduced){
 frame=0
 model.classList.add('off')
 $('.car').src='art/F40-off.webp'
 const token=++seq
 setTimeout(()=>{if(seq===token)headlights(true)},450)
}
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
tabs('#photos',i=>{
 const f=$('.album img')
 f.src='assets/'+['shelf.webp','XJ220-model.webp','XJ220-game.webp'][i]
 f.alt=$('.album span').textContent=['我的收藏櫃','XJ220 · 實體收藏','XJ220 · 數位車庫'][i]
})
function fleet(filter=0){
 $('.fleet').innerHTML=cars.map(([code,asset,title,group],i)=>filter&&filter!==group+1?'':'<a href="'+link(code)+'" aria-label="進入 '+title+' 車庫"><em>NO. '+String(i+1).padStart(2,'0')+'</em><img alt="" loading="lazy" src="media/'+asset+'-alpha.webp"><b>'+title+'</b><svg><use href="#arrow"/></svg></a>').join('')
}
fleet()
tabs('#filter',fleet)
const finishes=[[0, "法國藍", "#208ee8"], [2, "海軍藍", "#122442"], [1, "象牙白", "#eee7d4"], [6, "冰川銀 × 松石綠", "linear-gradient(120deg,#c9d6d7 54%,#005957 56%)"], [5, "向陽黃 × 墨黑", "linear-gradient(120deg,#ffbd00 54%,#111217 56%)"], [4, "競速紅 × 曜石黑", "linear-gradient(120deg,#c71023 54%,#101014 56%)"], [7, "黑夜霧碳", "linear-gradient(120deg,#262830 54%,#0e0f13 56%)"], [3, "黑金漸層", "linear-gradient(125deg,#15151a 30%,#e2bd80 68%,#be985d)"], [8, "300+ · 噴射橘", "linear-gradient(115deg,#16181f 37%,#ff6800 38% 45%,#16181f 46% 54%,#ff6800 55% 62%,#16181f 63%)"], [9, "Grand Prix · 32", "linear-gradient(126deg,#bd1125 0 19%,#daeef1 20% 74%,#cf1127 75% 81%,#942039 82%)"], [10, "110 週年 · 鋼藍", "linear-gradient(130deg,#29435e 44%,#004595 45% 51%,white 52% 58%,#e5223c 59% 65%,#15263f 66%)"], [11, "L’Ultime · 500", "linear-gradient(105deg,#159cf9 26%,#0474d6 47%,#061634 79%)"]]
$('#colors').innerHTML=finishes.map(([id,title,swatch],i)=>'<button data-paint="'+id+'" aria-pressed="'+(i===0)+'" title="'+title+'" aria-label="'+title+'" style="--c:'+swatch+'"></button>').join('')
tabs('#colors',(i,b)=>{
 const [paint,title]=finishes[i]
 $('#colorIndex').textContent=String(i+1).padStart(2,'0')+' / 12'
 $('#colorName').textContent=title
 $('#tuner').src='art/paint-'+paint+'.webp'
 $('#tuner').alt=title+' Chiron'
 $('#customize').href=link('Chiron','&paint='+paint)
})
const loadModel=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 loadModel.disconnect()
 const script=document.createElement('script')
 script.src='art/turn.js?v=chiron12'
 script.onerror=()=>$('#viewHelp').textContent='目前顯示配色照片，重新整理可再試一次。'
 document.head.append(script)
},{rootMargin:'550px'})
loadModel.observe($('#orbit'))
const viewer=$('#viewer'),film=$('#viewer video'),print=$('#viewer img')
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
  toggle.innerHTML=v.paused?'<svg><use href="#play"/></svg>':'Ⅱ'
  toggle.setAttribute('aria-label',v.paused?'播放影片':'暫停影片')
 }
 state()
 toggle.onclick=()=>{v.stopped=!v.paused;sync(v)}
 v.onpause=v.onplay=state
 observer.observe(v)
})
function clip(el,name,poster){
 el.poster=poster?'media/'+poster:''
 el.src=(['garage','tune','photo'].includes(name)?'assets/':'media/')+name+'.mp4?v=score-qr'
 el.stopped=false
 sync(el)
}
tabs('.details',i=>clip(clips[0],['F40-awake','F40-shift','available'][i],['F40-lights.webp','F40-gate.webp','available.jpg'][i]))
tabs('#racing',i=>{
 $('.race').classList.toggle('full',i>=2)
 clip(clips[1],['pocket','intercept','LB744-launch','garage','tune','photo'][i])
 $('#raceLink').firstChild.nodeValue=(i===5?'自由探索':i>=3?'進入車庫':'準備競賽')+' '
 $('#raceLink').href=link(['500','Patrol','Revuelto','Taxi','Patrol','959'][i],i===5?'&course=city&mode=explore':'&course=exhibit'+(i===1?'&lighting=night':''))
})
let course=0,time=1
function updateTrip(){
 const [code,tag,name,text]=[
 ['Taxi','city','Taxi','開著小黃，到城市裡找個拍照的好位置。'],
 ['Revuelto','exhibit','LB744','跟著連續彎道，繞一圈作品集展場。'],
 ['F40','outer','F40','帶著 F40，沿著四個大彎繞一圈。']
 ][course]
 const period=['day','dusk','night'][time]
 $('#scenery').src='media/'+name+'-'+period+'.webp'
 $('#scenery').alt=all('#time button')[time].textContent+'的'+all('#course button')[course].textContent
 $('#routeText').textContent=text
 $('#explore').href=link(code,'&mode=explore&course='+tag+'&lighting='+period)
}
tabs('#course',i=>{course=i;updateTrip()})
tabs('#time',i=>{time=i;updateTrip()})
updateTrip()
let resume=false
function openViewer(img){
 resume=!music.paused
 music.pause()
 print.hidden=!img
 $('.cinema').hidden=!!img
 viewer.classList.toggle('movie',!img)
 viewer.setAttribute('aria-label',img?img.alt:'SKY RUSH 完整預告片')
 if(img){print.src=img.src;print.alt=img.alt}
 viewer.showModal()
 clips.forEach(sync)
 if(!img){
  film.src='assets/SKY-RUSH-07.mp4?v=launch-mix-07'
  $('#play-film').focus({preventScroll:true})
  film.play().catch(()=>{})
 }
}
$('.watch').onclick=()=>openViewer()
all('.prints button').forEach(b=>b.onclick=()=>openViewer(b.querySelector('img')))
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.close'))viewer.close()}
viewer.onclose=()=>{
 viewer.classList.remove('wide')
 $('#seek').disabled=true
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
    image.src = 'assets/' + filename + '.webp'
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
  const split = one('#split')
  const real = one('.real')
  const game = one('.game')
  const nameFor = code => code === 'Taxi' ? '計程車' : code
  function reveal() {
    const percentage = split.valueAsNumber
    stage.style.setProperty('--at', percentage + '%')
    split.setAttribute('aria-valuetext','模型實拍 ' + percentage + '%，遊戲畫面 ' + (100-percentage) + '%')
    one('.tag.left').style.opacity = percentage < 20 ? '0' : '1'
    one('.tag.right').style.opacity = percentage > 80 ? '0' : '1'
  }
  split.addEventListener('input', reveal)
  reveal()
  let comparison = 0
  choose('match', async car => {
    const current = ++comparison
    const [photo, render] = await Promise.all([imageReady(car + '-model'),imageReady(car + '-game')])
    if (current !== comparison) return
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
