const $ = id => document.getElementById(id)
const dialog = $('modal')
const labels = {add:'新增',hide:'隱藏',restore:'恢復',delete:'刪除',edit:'修改',password:'更改密碼'}
const messages = {
  'duplicate keyword':'這個關鍵字已存在，請直接修改原有規則。',
  'invalid keyword':'請輸入 1 至 36 字，至少包含一個文字或數字。',
  'hidden best':'原成績已手動隱藏。請先到排行榜確認是否恢復原紀錄。',
  blocked:'請移除不當文字、廣告或網址後再儲存。',
  stale:'資料已有變動，請重新整理後再操作。',
  'invalid text':'請確認文字內容及長度。',
  auth:'信箱或後台密碼不正確，或帳戶沒有管理權限。',
  password:'無法更改密碼，請確認使用不同的新密碼或重新登入。',
  limited:'操作過於頻繁，請稍後再試。'
}
const describe = error => messages[error.message] || '連線失敗，請重新整理並檢查最新狀態。'
if (window.top !== window.self) { document.body.replaceChildren(); throw Error('請從獨立頁面開啟。') }
let config, token = '', kind = 'scores', filter = 'all', page = 0, version = 0
let timer, expiry, searchTimer, current, action
const buttons = selector => [...document.querySelectorAll(selector)]

async function request(path, data, method = 'POST', session = token) {
  if (!config) {
    const url = './config.json'
    const conf = await (await fetch(url, {cache:'no-store'})).json()
    if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(conf.url) ||
        !conf.publishableKey.startsWith('sb_publishable_')) throw Error()
    config = conf
  }
  const res = await fetch(config.url + path, {
    method, body:JSON.stringify(data), cache:'no-store', credentials:'omit',
    headers:{apikey:config.publishableKey, 'Content-Type':'application/json',
      ...(session ? {Authorization:'Bearer '+session} : {})},
    signal:AbortSignal.timeout(15000)
  })
  if (res.status === 204) return
  const result = await res.json()
  if (res.ok) return result
  if (res.status === 429) throw Error('limited')
  if (path.includes('/token')) throw Error('auth')
  if (res.status === 401 || res.status === 403 || result.message === 'forbidden') {
    if (session === token) logout('登入已失效或沒有管理權限，請重新登入。')
    throw Error('auth')
  }
  if (path === '/auth/v1/user') throw Error('password')
  throw Error(result.message)
}
const admin = args => request('/rest/v1/rpc/sky_admin', {p_kind:kind,...args})

function logout(note = '') {
  const old = token
  token = ''
  version++
  clearTimeout(timer)
  clearTimeout(expiry)
  clearTimeout(searchTimer)
  dialog.close()
  $('change').reset()
  $('login').reset()
  $('search').value = ''
  $('rows').replaceChildren()
  $('badge').hidden=true
  $('explain').textContent = ''
  $('loginNote').textContent = note
  $('account').hidden = $('workspace').hidden = true
  $('entry').hidden = false
  if (old) request('/auth/v1/logout?scope=local', {}, 'POST', old).catch(()=>{})
}
function touch() {
  clearTimeout(timer)
  if (token) timer=setTimeout(()=>logout('已閒置 15 分鐘，請重新登入。'), 900000)
}
for (const event of ['keydown','pointerdown','input']) document.addEventListener(event,touch)
window.addEventListener('pagehide',()=>logout())
$('logout').onclick = ()=>logout('已登出。')
$('login').onsubmit = async e => {
  e.preventDefault()
  const attempt = ++version
  $('loginButton').disabled = true
  $('loginNote').textContent = '正在驗證帳戶…'
  try {
    const auth = await request('/auth/v1/token?grant_type=password',
      {email:$('email').value.trim(), password:$('pass').value})
    if (attempt !== version) return
    if (!auth.access_token) throw Error('auth')
    token = auth.access_token
    kind = 'scores'
    resetFilters()
    await load(true)
    if (!token) return
    $('entry').hidden = true
    $('account').hidden = $('workspace').hidden = false
    touch()
    expiry = setTimeout(()=>logout('登入已到期，請重新登入。'), auth.expires_in*1000)
  } catch (error) { logout(describe(error)) }
  finally {
    $('pass').value = ''
    $('loginButton').disabled = false
  }
}
function resetFilters() {
  filter='all'
  page=0
  $('search').value=''
  const rules=kind==='keywords', pending=kind==='review'
  $('rules').hidden=!rules
  $('reviewHint').hidden=!pending
  $('filters').hidden=rules||kind==='inbox'
  $('inboxHint').hidden=kind!=='inbox'
  const filters=pending ? [['all','全部'],['scores','排行榜'],['cards','聖誕卡片']] :
    [['all','全部'],['visible','公開'],['hidden','已隱藏']]
  buttons('#filters button').forEach((button,i)=>{
    button.dataset.filter=filters[i][0]
    button.textContent=filters[i][1]
  })
  $('search').placeholder={scores:'搜尋暱稱或車款',cards:'搜尋署名或卡片內容',
    inbox:'搜尋留言、類別或信箱',keywords:'搜尋關鍵字',review:'搜尋內容、車款或攔截原因'}[kind]
}
function element(tag, text, cls) {
  const node = document.createElement(tag)
  node.textContent = text
  if (cls) node.className=cls
  return node
}
function item(row) {
  const card=element('article',''), body=element('div',''), opts=element('div','','actions')
  const detail=element('div','','detail')
  const time=new Date(row.stamp).toLocaleString('zh-TW',{dateStyle:'short',timeStyle:'short',hour12:false})
  if(kind==='inbox'){
    card.className='letter'
    detail.append(element('span',row.category,'mode'),element('time',time))
    body.append(detail,element('p',row.message,'wish'))
    if(row.email){
      const reply=element('a','回覆 '+row.email)
      reply.href='mailto:'+encodeURIComponent(row.email).replace('%40','@')+'?subject='+encodeURIComponent('Re: SKY RUSH｜'+row.category)
      body.append(reply)
    }
    const remove=element('button','刪除','danger')
    remove.onclick=async()=>{
      if(!confirm('確定永久刪除這則私人留言？'))return
      const seq=version
      remove.disabled=true
      try{
        await request('/rest/v1/rpc/sky_inbox',{p_remove:row.id})
        if(seq===version)await load(false,'留言已刪除。')
      }catch(e){
        remove.disabled=false
        if(seq===version)feedback(describe(e),true)
      }
    }
    opts.append(remove)
    card.append(body,opts)
    return card
  }
  const pending=kind==='review', rule=kind==='keywords'
  const modes={contains:'包含關鍵字',exact:'整段相同',word:'完整單字'}
  const status=rule ? modes[row.mode] : pending ? (row.kind==='cards'?'聖誕卡片':'排行榜') : row.hidden?'已隱藏':'公開'
  detail.append(element('span',status,rule?'mode':pending?'await':row.hidden?'off':''),element('time',time))
  body.append(detail,element('strong',row.name || '匿名訪客'))
  if (rule) card.className='keyword'
  else if ((row.kind||kind)==='cards') body.append(element('p',row.message,'wish'))
  else {
    const t=row.centis
    const duration=Math.floor(t/6000)+':'+String(Math.floor(t/100)%60).padStart(2,'0')+'.'+String(t%100).padStart(2,'0')
    body.append(element('p',[displayCar(row.car),row.grade+' 組',duration].join(' · ')),
      element('p',[row.circuit.split('-')[0]==='outer'?'四彎外圈':'展場賽道',(row.circuit.split('-')[1]||2)+' 圈',row.backwards?'反向':'正向',row.difficulty==='hard'?'困難':row.difficulty==='sport'?'運動':'簡單'].join(' · ')))
  }
  if(pending) body.append(element('p',(row.revision>1?'原攔截原因 · ':'')+row.reason,'reason'))
  const operations=rule?['edit','delete']:[pending||row.hidden?'restore':'hide','edit','delete']
  for (const op of operations) {
    const button=element('button',labels[op],op==='delete'?'danger':op==='edit'?'':'toggle')
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
    const use=document.createElementNS(icon.namespaceURI,'use')
    use.setAttribute('href','#'+(op==='restore'?'eye':op))
    icon.append(use)
    button.prepend(icon)
    button.onclick=()=>openDialog(op,row)
    opts.append(button)
  }
  card.append(body,opts)
  return card
}
function feedback(text, error=false) {
  $('feedback').className=error?'error':''
  $('feedback').textContent=text
}
async function load(first=false, note='') {
  clearTimeout(searchTimer)
  if (!token) return
  const seq=++version
  for (const button of buttons('[data-kind],[data-filter]')) {
    const d=button.dataset
    button.setAttribute('aria-pressed',String(d.kind ? d.kind===kind : d.filter===filter))
  }
  $('rows').replaceChildren()
  $('pages').hidden=true
  $('count').textContent='讀取中…'
  feedback(note)
  try {
    const search={p_page:page,p_search:$('search').value.trim()}
    const data=kind==='inbox'?await request('/rest/v1/rpc/sky_inbox',search):await admin({p_filter:filter,...search})
    if (seq!==version) return
    if(kind!=='inbox'){
      $('badge').hidden=!data.pending
      $('badge').textContent=data.pending>99?'99+':String(data.pending||0)
    }
    const total=kind==='review'||filter==='all'?data.total:filter==='hidden'?data.hidden:data.total-data.hidden
    if (!data.rows.length && page>0) { page--;return load(first,note) }
    $('count').textContent=total+' 筆紀錄'
    if (!data.rows.length) feedback([note,'目前沒有符合的紀錄。'].filter(Boolean).join(' '))
    $('rows').replaceChildren(...data.rows.map(item))
    $('pages').hidden=total<=20
    $('prev').disabled=!page
    $('next').disabled=(page+1)*20>=total
    $('page').textContent=(page+1)+' / '+Math.ceil(total/20)
  } catch(error) {
    if (first) throw error
    if (seq===version) {
      $('count').textContent='讀取失敗'
      feedback([note,describe(error)].join(' '),true)
    }
  }
}
for (const b of buttons('[data-kind]')) b.onclick=()=>{kind=b.dataset.kind;resetFilters();load()}
for (const b of buttons('[data-filter]')) b.onclick=()=>{filter=b.dataset.filter;page=0;load()}
$('prev').onclick=()=>{page--;load();window.scrollTo(0,0)}
$('next').onclick=()=>{page++;load();window.scrollTo(0,0)}
$('search').oninput=()=>{
  clearTimeout(searchTimer)
  searchTimer=setTimeout(()=>{page=0;load()},300)
}
$('refresh').onclick=()=>load()
$('add').onclick=()=>openDialog('add')
$('password').onclick=()=>openDialog('password')
$('cancel').onclick=()=>dialog.close()
dialog.oncancel=e=>{if ($('save').disabled) e.preventDefault()}
dialog.onclose=()=>{$('change').reset();current=null;$('explain').textContent=''}
function openDialog(op,row) {
  action=op
  current=row
  const rule=kind==='keywords', pending=kind==='review', card=(row?.kind||kind)==='cards'
  const edit=op==='edit'||op==='add'
  const subject=rule?'關鍵字':card?'卡片':edit?'暱稱':'成績'
  $('title').textContent=op==='password'?labels[op]:labels[op]+subject
  const text=op==='password'?'請使用後台專用密碼，儲存後請重新登入。':
    op==='delete'?(rule?'刪除後，新送出的內容不再套用這個關鍵字。待審資料仍需逐筆處理。':'永久刪除後無法恢復。'):
    rule?'可輸入 1 至 36 字。比對時忽略英文大小寫、全半形、空格與常見標點。':
    pending&&edit?'儲存後仍留在待審核，確認無誤再按恢復。':
    pending?'僅核准這一筆，過濾規則保持不變。'+(card?'卡片會立即公開。':'同組有更快或相同成績時，會保留原紀錄。'):
    op==='restore'?'恢復後，訪客可再次查看這筆資料。':
    op==='hide'?'公開頁面將不再顯示這筆資料，之後可以恢復。':row.hidden?'修改後仍會保持隱藏。':'修改後會直接公開。'
  $('explain').textContent=(row && !edit ? (row.name||'匿名訪客')+(rule?'':' · '+(row.message||displayCar(row.car)))+'\n':'')+text
  $('fields').hidden=!edit
  $('modeField').hidden=!(rule&&edit)
  $('messageField').hidden=!card
  $('credentials').hidden=op!=='password'
  for (const field of buttons('dialog input,dialog textarea,dialog select')) field.disabled=!!field.closest('[hidden]')
  if(edit){
    $('label').textContent=rule?'關鍵字':card?'署名（可留空）':'玩家暱稱'
    $('name').required=!card
    $('name').maxLength=rule?36:card?10:12
    $('name').value=row?.name||''
    $('message').value=row?.message||''
    $('mode').value=row?.mode||'contains'
  }
  $('problem').textContent=''
  $('save').className=op==='delete'?'danger':'primary'
  $('save').textContent=op==='edit'||op==='password'?'儲存':'確認'+labels[op]
  dialog.showModal()
  if(op==='delete') $('cancel').focus()
}
$('change').onsubmit=async e=>{
  e.preventDefault()
  if ($('save').disabled) return
  const session=token
  $('problem').textContent=''
  $('save').disabled=$('cancel').disabled=true
  try {
    if(action==='password'){
      const password=$('newPass').value
      if (password!==$('again').value){$('problem').textContent='兩次輸入的密碼不同。';return}
      await request('/auth/v1/user',{password},'PUT')
      logout('密碼已更新，請用新密碼登入。')
      return
    }
    const result=await admin({p_action:action,p_id:current?.id,p_revision:current?.revision,
      ...(['edit','add'].includes(action)?{p_name:$('name').value.trim(),
        p_message:kind==='keywords'?$('mode').value:$('message').value.trim()}:{})})
    if (token!==session) return
    dialog.close()
    if(kind==='keywords'&&action!=='delete') {resetFilters();window.scrollTo(0,0)}
    const note=result.keptBest?'已核准，保留原本更快或相同的成績。':
      kind==='keywords'?'已'+labels[action]+'關鍵字。':kind==='review'&&action==='edit'?'已修改，仍待審核。':
      '已'+labels[action]+'這筆資料。'
    await load(false,note)
  } catch(error) { $('problem').textContent=describe(error) }
  finally { $('save').disabled=$('cancel').disabled=false }
}

function displayCar(code){return ({Patrol:'警車',Hwy:'國道警車',Taxi:'計程車',Van:'郵局廂車',Post:'郵局貨車',Bin:'垃圾車'})[code]||code}
