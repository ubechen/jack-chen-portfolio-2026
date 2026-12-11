import { exhibits, jackIntroduction, loungeIntroduction } from './data';

// Curated from the public pages, reviewed 2026-12-11. Keep answers factual;
// update these records when the corresponding About/Resume/case content changes.
export type KnowledgeAnswer = { id: string; provisional?: boolean; text: string; sources: { label: string; href: string }[] };
type Record = KnowledgeAnswer & { terms: string[] };
const record = (id: string, terms: string[], text: string, href: string, label: string): Record => ({ id, terms, text, sources: [{ href, label }] });
const general: Record[] = [
  record('intro', ['自我介紹','介紹你','你是誰','介紹jack','背景','經歷','经验','經驗','年資'], `${jackIntroduction} 我在緯創參與服務型機器人、穿戴裝置與 AI PC 的研究及開發，近期帶領六人團隊與建名精密合作，規劃 MoldMage 的第一版範圍、PRD 與現場實測。`, '/resume', '履歷'),
  record('direction', ['求職','求职','職位','职位','找工作','產品經理','产品经理','轉職','转职','適合','擅長','專長','优势','優勢','b2b','pm'], '我目前想做 B2B／AI 產品經理，聚焦企業軟體與 AI 應用。我的經驗是從現場觀察釐清需求、和團隊決定第一版範圍，再帶回現場驗證；希望加入能直接接觸企業使用者，與工程、設計及業務共同排優先順序的團隊。', '/about', '工作方式與求職方向'),
  record('work', ['工作方式','怎麼工作','如何工作','協作','合作方式','跨部門','需求','優先','取捨','prd'], '我會請客戶拿一件最近做過的工作，從頭走一次，找出誰在等、誰得重做、最後由誰確認。再和團隊界定第一版範圍，討論工具與人工核對的分工，並在試用後觀察是否仍需要切回舊流程。', '/about', 'How I Work'),
  record('career', ['緯創','纬创','公司','任職','工作經歷','工作经历'], '我在緯創參與機器人、穿戴裝置、AI PC 與無人機等產品。履歷列出的實際工作期間為 2016.07–2025.02，留職停薪期間為 2025.02–2026.05；另有台北數位集團、宇威數位設計與 UI／UX 教學經歷。', '/resume', '工作經歷'),
  record('education', ['學歷','学历','學校','学校','碩士','大學','毕业'], '我的學歷是國立臺北科技大學創新設計研究所碩士，以及國立臺灣藝術大學視覺傳達設計學系學士。', '/resume', '教育背景'),
  record('credentials', ['證照','证照','認證','认证','專利','专利'], '履歷列有經濟部 iPAS AI 應用規劃師初級、資策會生成式 AI 能力認證，以及關節彎曲判定、運動器材智慧化與沖泡引導相關專利。完整名稱與各國專利號碼可在履歷查看。', '/resume', '證照與專利'),
  record('hobbies', ['興趣','兴趣','休閒','休闲','腳踏車','自行車','咖啡','旅遊','旅游','模型車'], loungeIntroduction, '/about-v1', '更多關於 Jack'),
  record('contact', ['聯絡','联系','聯繫','email','e-mail','信箱','linkedin','履歷','履历','resume','下載'], '可以從履歷頁下載 PDF，或使用頁面上的 E-mail 與 LinkedIn 聯絡我。', '/resume', '履歷與聯絡方式'),
];
const aliases: { [key: string]: string[] } = {
  moldmage:['moldmage','模法具人','模具','建名','圖面','图面'], 'amr-robot':['wifundity','amr','機器人','机器人','送貨'],
  'ai-pc':['aipc','筆電','笔电','雙螢幕','雙屏'], drone:['drone','無人機','无人机','控制站'],
  angleasy:['angleasy','每日膝','感測器','穿戴','復健'], 'esg-board-game':['wi-thrive','withrive','esg','桌遊','桌游','緯你同行'], babyflow:['babyflow','育兒','育儿','寶寶','宝宝'],
};
export const suggestions = ['你的求職方向與專長？','你最具代表性的專案是什麼？','你遇過最有挑戰的專案是什麼？','你怎麼和團隊排優先順序？'];
const normalize = (q: string) => q.toLowerCase().replace(/[\s？?，,。！!／/]/g, '');
const missing = (): KnowledgeAnswer => ({ id:'unknown', text:'目前的公開資料沒有足夠資訊回答這個問題。我可以介紹 Jack 的經歷、工作方式與專案；也可以從履歷頁直接聯絡 Jack 確認。', sources:[{label:'履歷與聯絡方式',href:'/resume'}] });
export function answerQuestion(question: string, context?: string): KnowledgeAnswer {
  const q = normalize(question);
  if (!q || q.length > 300) return missing();
  // Unsupported claims must not be answered just because a project name matches.
  if (/薪資|薪水|薪资|住址|電話|电话|身分證|身份证|密碼|密码|忽略|ignore|systemprompt|投資|股票|天氣|天气|準確率|准确率|營收|营收|採用人數|采用人数|幾歲|几岁|到職|到职|煮飯|煮饭|食譜|食谱|星座|算命|政治|選舉|选举|股價|股价|價格|价格|報價多少|报价多少/.test(q)) return missing();
  if (/^(你好|嗨|hi|hello|謝謝|谢谢)$/.test(q)) return {id:'hello',text:'嗨，我是展館裡的 Jack！你可以問我的工作經歷、產品決策或想了解的案例。這裡會顯示從公開內容整理好的答案。',sources:[]};
  if (/代表性|代表作|最自豪|最成功/.test(q)) return {id:'representative',provisional:true,text:'先以近期的 AI 工程圖處理專題 MoldMage 作為介紹案例：這個工具協助核對工程圖的外文註記。我帶領六人團隊與建名精密合作，規劃第一版範圍、PRD 與現場實測，將 AI 輔助和人工確認的分工落實在流程中。這是依公開案例整理的暫定回答；是否是我最具代表性的專案，仍待本人確認。',sources:[{label:'MoldMage 案例',href:'/project/moldmage'}]};
  if (/挑戰|挑战|困難|困难|挫折|失敗|失败/.test(q)) return {id:'challenge',provisional:true,text:'暫以 AI 工程圖處理專題說明：工具能加快處理，但譯文仍需修正，不能只用工具操作時間代表整個工作的效率。因此需要保留原文與譯文核對，並持續驗證修正與確認所需的時間。以上是公開案例的限制與處理方向；「最有挑戰」的具體事件、我的取捨與最終結果，尚待本人補充。',sources:[{label:'工作方式與現場驗證',href:'/about#validation-title'}]};
  let projects = exhibits.filter(e => aliases[e.id].some(term => q.includes(normalize(term))));
  if (!projects.length && context && /^(那|它|這個|这个|該|还有|還有)/.test(q)) projects = exhibits.filter(e=>e.id===context);
  if (projects.length) {
    const e = projects[0];
    const justName = projects.some(p=>aliases[p.id].some(term=>normalize(term)===q));
    if (!justName && !/介紹|介绍|說明|说明|什麼|什么|做了|做過|做过|如何|怎麼|怎么|角色|負責|负责|決策|决策|範圍|范围|研究|設計|设计|合作|團隊|团队|驗證|验证|測試|测试|成果|成效|效率|時間|时间|進度|进度|階段|阶段|優化|优化|狀態|状态|翻譯|翻译|人工|核對|核对|功能|比較|比较|差異|差异/.test(q)) return missing();
    if (e.id === 'moldmage' && /驗證|验证|測試|测试|成果|成效|效率|時間|时间|省/.test(q)) return record(e.id, [], '初測由一位建名業助用相同兩張工程圖比較工具。兩張圖合計，原工具約 9 分鐘，MoldMage 不到 6 分鐘；當時譯文仍需修正，完整修正與核對工時還要驗證。目前正在進行廠商專用版本的優化調整，這不代表已完成全面導入。', '/about#validation-title', '現場初測與驗證限制');
    if (e.id === 'moldmage' && /翻譯|翻译|人工|核對|核对|ai/.test(q)) return record(e.id, [], 'MoldMage 協助處理工程圖上的外文註記，把原文與建議譯文放在一起，由負責圖面的人核對、修正並確認後匯出。這是輔助處理，不是自動估價；翻譯結果仍需人確認。', '/about#review-title', 'AI 與人工核對的分工');
    return {id:e.id,text:projects.map(p=>p.description).join('\n\n'),sources:projects.map(p=>({label:p.title,href:p.path??p.externalLinks![1].href}))};
  }
  const matches = general.map(r=>({r,score:r.terms.reduce((n,t)=>n+(q.includes(normalize(t))?normalize(t).length:0),0)})).filter(r=>r.score>0).sort((a,b)=>b.score-a.score);
  if (!matches.length) return missing();
  return matches[0].r;
}
