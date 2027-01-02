;(()=>{
 const byId=id=>document.getElementById(id)
 const form=byId('letter'),text=byId('bodyText'),email=byId('reply'),send=byId('sendLetter'),feedback=byId('receipt')
 const hints=['你最喜歡遊戲裡的哪個細節？','希望下次更新加入哪款車或哪條賽道？','可以告訴我發生的情況、手機型號和瀏覽器嗎？','請簡單介紹你、合作方式和預計時程。','請提供作品名稱、相關頁面網址、權利關係與希望的處理方式。請勿填寫身分證件。']
 function update(){
  const index=[...form.elements.category].findIndex(i=>i.checked)
  text.placeholder=hints[index]
  text.setCustomValidity(text.value&&!text.value.trim()?'請輸入留言內容。':'')
  email.required=index>=3
  email.setCustomValidity(email.value&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email.value)?'請填寫完整的電子信箱。':'')
  email.placeholder=index>=3?'請留下方便聯絡的 Email':'希望我回信的話，請留下 Email'
  byId('replyLabel').textContent=email.required?'回覆信箱（必填）':'回覆信箱（選填）'
  byId('lettersLeft').textContent=text.value.length+' / 1500'
  byId('messageHint').textContent=index===4?'版權申訴會以私人訊息處理，請勿提供身分證件。':'此留言不會顯示在公開頁面。'
 }
 let id,submitting=false,config
 form.oninput=()=>{
  id=null
  feedback.textContent=''
  update()
 }
 function notice(message,error=false){
  feedback.toggleAttribute('data-error',error)
  feedback.textContent=message
 }
 async function submit(data){
  const signal=AbortSignal.timeout(18000)
  if(!config){
   const response=await fetch('../admin/config.json',{signal,credentials:'omit',cache:'no-store'})
   if(!response.ok)throw Error()
   const value=await response.json()
   if(value.url!=='https://katroinlctpczjoobvjj.supabase.co'||!value.publishableKey.startsWith('sb_publishable_'))throw Error()
   config=value
  }
  const res=await fetch(config.url+'/rest/v1/rpc/sky_feedback',{
   method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',
   headers:{apikey:config.publishableKey,'Content-Type':'application/json'},
   body:JSON.stringify(data),signal
  })
  const result=await res.json()
  if(res.ok&&result===true)return true
  if(res.status===429||result?.message==='cooldown')return '送出得太頻繁了，請稍候再試。'
  if(result?.message==='invalid feedback')return '請確認留言內容與信箱格式，再送出一次。'
  throw Error()
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  if(submitting)return
  update()
  if(!form.reportValidity())return
  const data={p_id:id??=crypto.randomUUID(),p_category:form.elements.category.value,
   p_message:text.value.trim(),p_email:email.value.trim(),p_website:form.elements.website.value}
  submitting=true
  const fields=[...form.elements]
  fields.forEach(c=>c.disabled=true)
  byId('sendLabel').textContent='送出中…'
  notice('正在送出留言…')
  try{
   const result=await submit(data)
   if(result===true){
    form.reset()
    id=null
    notice('謝謝你！留言已送到 Jack 的私人收件匣。')
   }else notice(result,true)
  }catch{
   notice('還沒確認留言是否送達，內容已保留。請再試一次，或直接寫信給我。',true)
  }finally{
   fields.forEach(c=>c.disabled=false)
   byId('sendLabel').textContent='送出留言'
   submitting=false
   update()
   feedback.focus()
  }
 }
 send.disabled=false
 update()
})()
