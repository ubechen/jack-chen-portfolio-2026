import { profileDescription } from './identity';

export const cases = {
  moldmage: {
    label: 'MoldMage｜製造業 AI 報價',
    name: 'MoldMage｜製造業 AI 報價前處理',
    description: '陳泰運帶領六人團隊與建名精密合作，從業助整理工程圖的流程界定 AI 讀圖、翻譯與人工核對的分工，並以兩張圖進行現場操作初測。',
    question: 'MoldMage 在製造業報價流程中負責哪一步？',
    answer: '我帶領六人團隊和建名精密合作，把第一版範圍定在估價前的工程圖整理。業助匯入圖面、遮蔽指定區域，核對 AI 翻譯的工程註記，再匯出檔案交給估價人員決定報價。',
    related: 'ai-pc',
  },
  angleasy: {
    label: 'Angleasy｜穿戴式動作訓練',
    name: 'Angleasy｜穿戴式動作訓練系統',
    description: '從緯創黑客松「每日膝」到合作試用，陳泰運記錄穿戴式感測器、訓練 App 與專業人員網頁介面的設計，以及試用後的產品取捨。',
    question: 'Angleasy 如何讓練習者和專業人員共用一筆動作資料？',
    answer: '練習者當下要知道動作是否做到位，專業人員則需要回看一段時間的訓練紀錄。這兩種需求決定了 App 的即時回饋與網頁端的資訊分工。',
    related: 'amr-robot',
  },
  'ai-pc': {
    label: 'AI PC｜功能優先順序研究',
    name: 'AI PC｜使用者研究與 Kano 功能排序',
    description: '陳泰運以三個使用情境和 Kano 問卷比較十項 AI PC 功能，整理出供產品經理提案、設計與工程團隊評估技術方向的優先順序。',
    question: 'AI PC 的十項候選功能，哪些值得先做？',
    answer: '我用 Kano 問卷比較使用者對 AI 助理互動、情境切換和主動散熱等功能的期待，再透過實機工作坊整理三種情境。產品經理用排序挑選提案重點，設計和工程團隊則用情境評估硬體方案。',
    related: 'moldmage',
  },
  'amr-robot': {
    label: 'Wifundity AMR｜服務型機器人',
    name: 'Wifundity AMR｜服務型機器人後台與 App 設計',
    description: '陳泰運參與緯創四類服務型機器人開發，從賣場、飯店與醫院的現場回饋，調整管理後台與機器人端 App 的操作流程。',
    question: '為什麼服務型機器人需要把管理後台和 App 一起設計？',
    answer: '管理人員在後台安排工作，現場人員則面對機器人操作。把兩端畫在同一條服務流程上，才能看出任務在哪裡交接，以及哪一端需要顯示執行狀態。',
    related: 'drone',
  },
  drone: {
    label: '無人機地面控制站 GCS',
    name: '無人機地面控制站 GCS｜操作流程與原型測試',
    description: '陳泰運整理無人機地面控制站（GCS）的任務情境、操作流程與介面設計，說明如何用樣機與 App 測試，將問題回饋給開發團隊。',
    question: '無人機地面控制站（GCS）的操作流程如何驗證？',
    answer: '把任務畫成流程圖，接著操作樣機與 App 走完同一項任務。記錄問題出現的步驟與畫面，讓設計和工程能對照實機行為討論修改。',
    related: 'amr-robot',
  },
  'esg-board-game': {
    label: 'Wi-Thrive｜ESG 桌遊',
    name: 'Wi-Thrive 緯你同行｜ESG 桌遊與生成式 AI 視覺設計',
    description: '為企業內訓與人才招募設計的 ESG 桌遊。陳泰運與緯創 ESG、HR 和臺科大合作，從生成式 AI 圖像、原型試玩到印前調整，呈現永續議題如何轉成遊戲體驗。',
    question: '企業內訓用的 ESG 桌遊，印製前要先驗證什麼？',
    answer: '同一套桌遊要用在企業內訓和人才招募。讓 ESG、HR、臺科大與內部同仁實際玩過原型，觀察哪些符號、圖像和規則需要額外說明，趁印製前調整資訊層次與閱讀順序。',
    related: 'resources',
  },
} as const;

export type CaseId = keyof typeof cases;
export const caseIds = Object.keys(cases) as CaseId[];

export type PageInfo = { name: string; description: string; image: string; type?: string };
export const pages: Record<string, PageInfo> = {
  '/': {
    name: 'Jack Chen 陳泰運｜B2B／AI 產品經理求職作品集',
    description: profileDescription,
    image: 'campus/arrival-day.webp',
  },
  '/index-backup': {
    name: '六個產品案例｜製造業 AI、使用者研究與軟硬體整合',
    description: '從 MoldMage 的報價前處理、Angleasy 穿戴裝置，到 AI PC、服務型機器人、無人機地面控制站與 ESG 桌遊，依產品問題選讀陳泰運的案例。',
    image: 'images/cards/index-backup.jpg',
    type: 'CollectionPage',
  },
  '/about': {
    name: '關於我｜從使用者研究到 B2B 產品決策',
    description: '陳泰運以 MoldMage、Angleasy 與 AI PC 的經驗，說明如何從企業工作流程選題、界定 AI 與人工核對的分工，並規劃試用後的驗證。',
    image: 'images/cards/about.jpg',
    type: 'ProfilePage',
  },
  '/resume': {
    name: '履歷｜B2B／AI 產品經理求職方向與科技產品設計經歷',
    description: '陳泰運具 8 年以上科技產品設計經驗。查看緯創軟硬體整合專案、MoldMage 產品規劃與現場驗證、共同發明專利及 PDF 履歷。',
    image: 'images/cards/resume.jpg',
  },
  '/studio': {
    name: 'Jack’s Studio｜產品設計背景與工作方法',
    description: '在 Jack 的工作室認識陳泰運，從使用者研究、產品取捨到原型驗證，延伸閱讀工作經歷與產品案例。',
    image: 'images/cards/studio.jpg',
  },
  '/workshop': {
    name: 'Jack’s Workshop｜AI 創作教學與產品體驗合作',
    description: '探索陳泰運的 AI 創作練習，查看 ChatGPT 食品包裝設計範例與免費教材，或了解如何一起檢視網站與產品的操作流程。',
    image: 'images/cards/workshop.jpg',
  },
  '/workshop/resources': {
    name: 'ChatGPT 食品包裝概念圖教學｜三種設計範例與免費 PDF',
    description: '用天泉貢丸練習食品包裝設計，比較一般、蔬食與奢華三款的色彩、排版與情境差異，下載陳泰運整理的 ChatGPT 生圖教學 PDF。',
    image: 'images/cards/resources.jpg',
  },
  '/workshop/services': {
    name: '產品體驗優化諮詢｜網站、App 與 B2B 系統流程健檢',
    description: '從使用者容易卡住的步驟開始，和陳泰運一起評估網站或產品的改善順序。查看案例、討論方式與諮詢範圍。',
    image: 'images/cards/services.jpg',
  },
};
for (const id of caseIds) {
  const { name, description } = cases[id];
  pages['/project/' + id] = { name, description, image: 'images/cards/' + id + '.jpg', type: 'Article' };
}
