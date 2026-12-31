const $=s=>document.querySelector(s)
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(url,label,kind='')=>/^https:\/\//.test(url)?'<a class="link '+kind+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>':''
const urlRx=/https:\/\/[^\s)]+/g
const urls=s=>s.match(urlRx)||[]
const authorLink=(s,title)=>urls(s).length?link(urls(s)[0],title):'<span>'+esc(title)+'</span>'
const textOnly=s=>s.replace(urlRx,'').replace(/\s*·\s*$/,'').trim()
const parts=s=>s.split(' · ').filter(x=>!x.startsWith('https://'))
const group=(title,desc='')=>({title,desc,rows:[]})
const add=(group,input,content,style='')=>group.rows.push({input,content:'<article class="'+style+'">'+content+'</article>'})
const row=(name,info,links='')=>'<div class="row"><h3>'+esc(name)+'</h3>'+(info?'<span>'+esc(info)+'</span>':'')+links+'</div>'
function parse(text){
 const blocks=text.trim().replaceAll('\r','').split(/\n\s*\n/)
 const [intro,info]=blocks
 const wheels=blocks.findIndex(s=>s.startsWith('改裝輪圈'))
 const sticker=blocks.findIndex(s=>s.startsWith('多元計程車貼紙'))
 const sound=blocks.findIndex(s=>s.startsWith('Original music'))
 const tool=blocks.findIndex(s=>s.startsWith('MeshoptDecoder'))
 if(wheels<5||sticker<wheels||sound<sticker||tool<sound)throw Error('資料格式已更新')
 const models=group('車輛模型',esc(info))
 const names=['LB744','Chiron','F40','XJ220','959','C12','JZA80','GC8','F56','595','Patrol','Hwy','Taxi','Uber','Post','Bin']
 const extra=group('其他展示模型')
 blocks.slice(5,wheels).forEach((block,i)=>{
  const lines=block.split('\n')
  const [name,artist]=lines
  const source=lines.findIndex(s=>s.startsWith('https://'))
  const [url,license,licenseURL,...rest]=lines.slice(source)
  const credit=lines.slice(2,source).join(' ')
  const detail=rest.join(' ')
  const pic=names[i]?'<div class="thumb"><img src="media/'+names[i]+'-alpha.webp" alt="" loading="lazy"></div>':''
  const meta=authorLink(credit,artist)+link(url,'模型來源')+link(licenseURL,license,'license')
  const note=credit&&!urls(credit).length?'<p>'+esc(credit)+'</p>':''
  const zh=['保留原始 GLB 模型檔。','調整模型朝向，車頭對準 +Z 軸。','','移除展示地台，將前輪、輪圈、煞車碟盤與卡鉗對齊至直行位置。','以 Meshopt 無損壓縮幾何資料，並調整車窗與頭燈罩的透明效果。','解碼 Meshopt 模型以便在本機顯示，調整車頭朝向、車漆、飾件、玻璃、座艙與金屬材質。','調整橘色車漆、玻璃與飾件。','整理頂點索引、縮減部分貼圖，並依空間分組高密度網格。車頭對準 +Z 軸。','調整車身角度與朝向，依材質合併網格、分離車輪，並修改車窗與車漆。','移除廠徽，修改車漆與材質，加入安全帶和扣具，重建輪胎並製作三組最佳化網格與遊戲燈光。'][i]
  const adaptation=zh?'<p>'+zh+'</p><details><summary>原始製作說明</summary><p>'+esc(detail)+'</p></details>':detail&&detail!=='None'?'<p>'+esc(detail)+'</p>':''
  const show=name==='Uber'?'多元計程車 · Uber':name
  const title=show+(i<10&&!name.includes(names[i])?'　'+names[i]:'')
  add(pic?models:extra,block+' '+(names[i]||'')+' '+show,pic+'<div><h3>'+esc(title)+'</h3><div class="meta">'+meta+'</div>'+note+adaptation+'</div>',pic?'vehicle':'')
 })
 const [,about,ref]=blocks[wheels].split('\n')
 const rims=group('改裝輪圈',esc(about)+' '+link(urls(ref)[0],textOnly(ref)))
 for(const block of blocks.slice(wheels+1,sticker)){
  const [title,...lines]=block.split('\n')
  const [n,name,by]=parts(title)
  const refs=urls(block)
  const note=lines.filter(x=>!x.startsWith('https://')).join(' ')
  add(rims,block,row(n+' · '+name,by,link(refs[0],'參考來源'))+(note?'<p>'+esc(note)+' '+link(refs[1],'其他參考')+'</p>':''))
 }
 const livery=group('車隊與標誌')
 for(const block of blocks.slice(sticker,sound)){
  const lines=block.split('\n')
  if(lines.length>1){
   const title=lines.shift(),note=lines.shift()
   add(livery,block,'<h3>'+esc(title)+'</h3><p>'+esc(note)+'</p>'+lines.map(s=>'<div class="meta">'+link(urls(s)[0],textOnly(s))+'</div>').join(''))
  }else add(livery,block,row('警徽',parts(block)[1],link(urls(block)[0],'圖形來源')))
 }
 const audio=group('音樂與音效')
 const kinds={'Vehicle recordings':'車輛錄音','Sound effects':'音效授權',Tires:'輪胎聲',Impact:'碰撞聲','Original music':'原創音樂'}
 for(const block of blocks.slice(sound,tool)){
  const [kind,...info]=parts(block)
  add(audio,block,row(kinds[kind]||kind,info.join(' · '),link(urls(block)[0]||'',kind==='Sound effects'?'CC0 條款':'音效來源')))
 }
 const resources=group('資料與工具',esc(intro))
 for(const block of blocks.slice(2,5)){
  const [title,...info]=parts(block)
  const list=urls(block)
  add(resources,block,row(title,'',list.map((url,i)=>link(url,i?'授權條款':'專案來源')).join(' '))+'<p>'+esc(info.join(' · '))+'</p>')
 }
 const licenses=blocks.slice(tool+1).join('\n\n').split(/(?=The MIT License\n)/)
 licenses.forEach((entry,i)=>{
  const [license,owner,...terms]=entry.split('\n\n')
  const title=i===0?blocks[tool]:'Three.js'
  add(resources,entry+' '+title,row(title,license)+'<p>'+esc(owner)+'</p><details><summary>閱讀完整授權條款</summary><div class="licenseText">'+esc(terms.join('\n\n').replace(/([^\n])\n([^\n])/g,'$1 $2'))+'</div></details>')
 })
 return [models,extra,rims,livery,audio,resources]
}
function init(groups){
 let active=-1
 const categories=$('#categories'),search=$('input'),reset=$('#reset')
 const total=groups.reduce((n,g)=>n+g.rows.length,0)
 categories.innerHTML=['全部來源',...groups.map(g=>g.title)].map((s,i)=>'<button data-i="'+(i-1)+'">'+s+'<span>'+(i?groups[i-1].rows.length:total)+'</span></button>').join('')
 const norm=s=>s.toLowerCase().replace(/[\s-]+/g,'')
 const render=()=>{
  const query=norm(search.value)
  for(const btn of categories.children)btn.setAttribute('aria-pressed',Number(btn.dataset.i)===active)
  let hits=0
  const html=groups.map((group,i)=>{
   if(active!==-1&&active!==i)return ''
   const rows=group.rows.filter(r=>norm(group.title+' '+r.input.replace(urlRx,'')+' '+r.content.replace(/<[^>]*>/g,'')).includes(query))
   hits+=rows.length
   return rows.length?'<section><div class="groupTitle"><h2>'+group.title+'</h2></div>'+(group.desc?'<p class="desc">'+group.desc+'</p>':'')+rows.map(r=>r.content).join('')+'</section>':''
  }).join('')
  $('#count').textContent='共 '+hits+' 筆資料'
  $('#entries').innerHTML=html||'<p class="desc">查無符合的來源。試試其他車名或清除篩選。</p>'
  reset.hidden=!query&&active===-1
  const y=$('main').getBoundingClientRect().top
  if(y<0)window.scrollBy(0,y)
 }
 categories.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  active=+b.dataset.i
  render()
  categories.scrollLeft=b.offsetLeft-categories.clientWidth/2+b.offsetWidth/2
 }
 search.oninput=render
 reset.onclick=()=>{active=-1;search.value='';categories.scrollLeft=0;render()}
 render()
}
fetch('../play-lab/credits.txt').then(res=>res.text()).then(text=>init(parse(text))).catch(err=>{console.warn(err);$('#count').textContent='清單暫時無法載入，請查看原始清單。'})
