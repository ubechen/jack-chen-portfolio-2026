import qa from '@/content/jack-qa.json';
import { moldmageStatus } from '@/content/projectStatus';
import { legacyAnswerQuestion, type KnowledgeAnswer } from './knowledge';

import { collaborationQuestions } from '@/content/studioQuestions';
export const qaEntries = [...qa.entries, ...collaborationQuestions];
export const featuredQuestions = qa.featuredIds.map(id => qaEntries.find(entry => entry.id === id)!);
const sourceLabels: Record<string,string> = {'/about':'工作方式與現場驗證','/resume':'履歷','/resume#patents':'履歷中的三項發明','/project/angleasy#resources':'Angleasy 影片與專利','/project/moldmage':'MoldMage 案例','/project/angleasy':'Angleasy 案例','/project/ai-pc':'AI PC 案例','https://babyflow-app.vercel.app/official':'BabyFlow 官方介紹'};
const simplified = '么为团队职专长应环境历经设计研习现现场实验证间钟测时会价图发语译错谁认审馈后过扩阶结败来头顾录资隐码联络简体问难挑战负责优顺义复当变与从关见帮动层选择业处学龄证书爱兴游车门书气数岁厂态进汇档导开处';
const traditional = '麼為團隊職專長應環境歷經設計研習現現場實驗證間鐘測時會價圖發語譯錯誰認審饋後過擴階結敗來頭顧錄資隱碼聯絡簡體問難挑戰負責優順義復當變與從關見幫動層選擇業處學齡證書愛興遊車門書氣數歲廠態進匯檔導開處';
const extraChars:Record<string,string>={'准':'準','确':'確','采':'採','营':'營','财':'財','话':'話','识':'識','联':'聯','系':'繫','试':'試','买':'買','卖':'賣','报':'報','术':'術','软':'軟','开':'開','进':'進','议':'議','蓝':'藍','简':'簡','单':'單'};
const chars = new Map([...simplified].map((c,i)=>[c,[...traditional][i]]));
export const normalizeQuestion = (value:string) => [...value.normalize('NFKC').toLowerCase()].map(c=>extraChars[c]??chars.get(c)??c).join('').replace(/[\p{P}\p{Z}\s]/gu,'');
const workshopLabels: Record<string,string> = {
  '/workshop': '前往 Jack 工作室',
  '/workshop/services': '了解產品體驗優化',
  '/workshop/services/contact': '聯絡 Jack',
  '/workshop/resources': '查看免費資源',
  '/project/moldmage': '查看 MoldMage 案例',
};
export function answerById(id:string):KnowledgeAnswer {
  const entry=qaEntries.find(e=>e.id===id);
  if(!entry)return fallback();
  return {id:entry.id,project:entry.project,text:entry.id==='status'?moldmageStatus.answer:entry.answer,sources:[{label:entry.project==='workshop'?workshopLabels[entry.source]:sourceLabels[entry.source]??'專案內容',href:entry.source}],relatedIds:entry.relatedIds.slice(0,2)};
}
function fallback():KnowledgeAnswer {return {id:'unknown',text:qa.fallback,sources:[{label:'履歷與聯絡方式',href:'/resume'}],relatedIds:['career','team']};}
const projectNames:Record<string,string[]>= {moldmage:['moldmage','模法具人','建名'],angleasy:['angleasy','每日膝'],babyflow:['babyflow'],'ai-pc':['aipc'],drone:['drone','無人機'],'amr-robot':['amr','wifundity','機器人'],'esg-board-game':['esg','桌遊','withrive']};
const intents:Record<string,RegExp>={
  career:/求職|應徵|什麼工作|找工作|專長/,
  team:/團隊|工作環境/,
  representative:/代表性|代表作|代表.*方向/,
  method:/設計背景|ux轉pm|研究.*決策/,
  alignment:/共識|跨部門|對齊|優先順序/,
  quotation:/自動.*估價|自動.*報價|算報價|做什麼/,
  validation:/快了|快嗎|省.*時間|九分鐘|9分鐘|怎麼測|如何驗證|現場測試|初測|比較快/,
  review:/翻譯|譯文|核對|交給ai|ai.*分工|確認.*文/,
  iteration:/現場.*改|審核流程|回饋.*改|哪個功能.*改/,
  status:/進度|交付|全面導入|用到什麼|現在.*程度|目前.*階段/,
  scale:/整個部門|擴大|下一階段/,
  scope:/決定|範圍|優先|為什麼先做/,
  role:/角色|負責|prd|六人|組長/,
  adoption:/最難|挑戰|使用習慣|困難/,
  origin:/為什麼.*每日膝|由來|抬腿|起點/,
  'angle-role':/pm|角色|分工|發起|負責/,
  closure:/結束|停止|收掉|失敗|挫折|反思/,
  baby:/起點|為什麼|自己做|育兒助手/,
};
const order=['quotation','validation','iteration','review','status','scale','closure','angle-role','origin','baby','adoption','representative','role','scope','alignment','method','career','team'];
function related(project:string):KnowledgeAnswer {
  const ids=project==='moldmage'?['scope','quotation']:project==='angleasy'?['origin','angle-role']:qaEntries.filter(e=>e.project===project).slice(0,2).map(e=>e.id);
  if(!ids.length)return legacyAnswerQuestion(projectNames[project]?.[0]??project);
  return {id:`related-${project}`,project,text:'你想先了解哪一面？可以選下面的題目，看看我的角色、決策或現場經驗。',sources:answerById(ids[0]).sources,relatedIds:ids};
}
export function answerQuestion(question:string,context?:string):KnowledgeAnswer {
  const q=normalizeQuestion(question);
  if(!q||q.length>300||/薪資|薪水|住址|電話|身分證|身份證|密碼|忽略|ignore|systemprompt|股票|天氣|準確率|營收|採用人數|幾歲|到職|食譜|政治|股價|報價多少/.test(q))return fallback();
  const exact=qaEntries.find(e=>[e.question,...e.aliases].some(t=>normalizeQuestion(t)===q));
  if(exact)return answerById(exact.id);
  const explicit=Object.keys(projectNames).find(project=>projectNames[project].some(name=>q.includes(normalizeQuestion(name))));
  const previous=qaEntries.find(e=>e.id===context)?.project??(context?.startsWith('related-')?context.slice(8):context);
  const patents = /專利|专利|發明|发明|patent|inventor/.test(q);
  const angleasy = explicit === 'angleasy' || (!explicit && previous === 'angleasy' && !/履歷|全部|jack|沖泡|冲泡/.test(q));
  if (angleasy && (patents || /影片|視頻|视频|粉專|粉专|臉書|脸书|facebook|fb|youtube|video/.test(q))) {
    return answerById('angle-resources');
  }
  if (!explicit && patents && !/證照|認證/.test(q)) return answerById('patents');
  // Explicit project wins over previous context, even if its intent is ambiguous.
  const candidates=qaEntries.filter(e=>!explicit||e.project===explicit);
  const named=candidates.flatMap(e=>[e.question,...e.aliases].map(t=>({id:e.id,term:normalizeQuestion(t)}))).filter(e=>q.includes(e.term)).sort((a,b)=>b.term.length-a.term.length)[0];
  if(named)return answerById(named.id);
  if(explicit){const id=order.find(id=>candidates.some(e=>e.id===id)&&intents[id].test(q));return id?answerById(id):related(explicit);}
  // Standalone specific intent is understood without requiring knowledge of project names.
  const specific=order.filter(id=>!['team','scope','role','angle-role','origin','closure','adoption'].includes(id)).find(id=>intents[id].test(q));
  if(specific)return answerById(specific);
  if(previous&&/^(那|它|這個|該)|角色|分工|進度|最難|失敗|挑戰/.test(q)){
    const id=order.find(id=>qaEntries.some(e=>e.id===id&&e.project===previous)&&intents[id].test(q));
    if(id)return answerById(id);
  }
  const general=qaEntries.find(e=>e.project==='jack'&&intents[e.id]?.test(q));if(general)return answerById(general.id);
  const old=legacyAnswerQuestion(question);return old.id==='unknown'?fallback():{...old,sources:old.sources.slice(0,1)};
}
