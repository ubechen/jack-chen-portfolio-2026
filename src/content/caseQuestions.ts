import type { CaseId } from './search';
import { moldmageStatus } from './projectStatus';

type FollowUp = {
  question: string;
  answer: string;
  section: 'my-role' | 'what-we-did' | 'learnings' | 'challenges';
  link: string;
};

// Every answer points to the supporting passage on the same page.
export const followUps: Record<CaseId, FollowUp[]> = {
  moldmage: [
    {
      question: '報價前處理為什麼保留人工核對？',
      answer: '工程用語翻錯，估價人員就可能讀到不同的加工要求。業助可以在匯出前比對原文與譯文。現場有些圖面由同一人處理到底，所以我們也讓負責人直接確認，不必多等一位審核者。',
      section: 'what-we-did', link: '看匯入、遮蔽、翻譯與匯出流程',
    },
    {
      question: '現場實測快了多少？',
      answer: moldmageStatus.trial + moldmageStatus.limit,
      section: 'what-we-did', link: '看計時條件與後續調整',
    },
  ],
  angleasy: [
    {
      question: '從「每日膝」提案到穿戴產品，我負責什麼？',
      answer: '我在緯創黑客松發起「每日膝」。進入正式開發後，我研究市場與競品，參與命名和醫材法規可行性評估，也向潛在合作夥伴說明產品能用在哪些訓練情境。',
      section: 'my-role', link: '看提案與團隊分工',
    },
    {
      question: '有合作試用，為什麼還要重新評估產品？',
      answer: '我參與了 10 個以上單位的合作或試用，以及 12 場展覽。這些經驗能看出誰願意嘗試，還要再追問誰會持續使用、誰願意付費。約四年後，公司停止投入，專案也隨之結束。',
      section: 'learnings', link: '看專案結束後的反思',
    },
  ],
  'ai-pc': [
    {
      question: 'Kano 問卷怎麼區分基本需求與驚喜功能？',
      answer: '缺少就會不滿、提供了卻覺得理所當然，屬於基本型。缺少時不介意、提供時特別滿意，屬於吸引型。把兩種反應分開，團隊才知道哪些功能要先補齊，哪些適合用來展示差異。',
      section: 'what-we-did', link: '看十項功能的分類與排序',
    },
    {
      question: '有了排序，實機工作坊還要問什麼？',
      answer: '問卷能比較偏好，卻很難告訴我們 AI 助理該在何時出現。我們帶著散熱樣機與觸控實體鍵盤，沿著使用者一天的活動討論介入時機，整理出三組 AI Agent 與 AI Launcher 情境。',
      section: 'what-we-did', link: '看樣機與情境工作坊',
    },
  ],
  'amr-robot': [
    {
      question: '營運人員和現場人員各自需要哪些操作？',
      answer: '營運人員在後台查看多台機器人的狀態、管理路線、派送任務和處理異常。現場人員關心的是眼前這一趟配送，例如該在哪一步輸入密碼、何時可以開啟箱門。',
      section: 'what-we-did', link: '看後台儀表板與配送介面',
    },
    {
      question: '為什麼要到賣場、飯店和醫院觀察 AMR？',
      answer: '送餐、迎賓和消毒面對的使用者不同，兩代機器人的外型和能力也有變化。我們到現場觀察人員如何操作、顧客如何回應，再把實際遇到的問題帶回團隊調整流程。',
      section: 'what-we-did', link: '看場域驗證紀錄',
    },
  ],
  drone: [
    {
      question: '無人機地面控制站如何分配實體按鍵與觸控功能？',
      answer: '需要頻繁操作或立即反應的功能放在實體鍵，設定留給觸控介面。控制站外型確定後，再一起檢查按鍵位置、數量和操作者的視線移動，減少來回找按鍵的次數。',
      section: 'what-we-did', link: '看人因設計與按鍵配置',
    },
    {
      question: '地面控制站原型要測哪些畫面問題？',
      answer: '任務中要同時讀取地圖、即時影像、警示和系統狀態。我們在操作樣機時記下資訊被遮住、按鍵與畫面狀態不一致、容易誤觸的步驟，供展會概念驗證版本調整。',
      section: 'what-we-did', link: '看 App 架構與實機測試',
    },
  ],
  'esg-board-game': [
    {
      question: '約 125 張雙語卡牌，玩家該先讀哪一行？',
      answer: '試玩時，玩家容易被大量說明拖慢。我們先用版型與顏色區分事件類型，再讓玩家讀 ESG 面向和事件細節。中英文版本沿用這個順序，計分板、底板和說明書也一起檢查。',
      section: 'what-we-did', link: '看卡牌與桌遊配件設計',
    },
    {
      question: '多人用生成式 AI 畫卡牌，怎麼維持同一種風格？',
      answer: '我先把企業案例拆成每張卡需要呈現的元素，整理 Midjourney 和 Photoshop Firefly 共用的描述規則，再帶團隊分工。檢查時要回到事件本身，確認玩家能從圖像辨認卡牌內容。',
      section: 'what-we-did', link: '看團隊的 AI 圖像製作流程',
    },
  ],
};
