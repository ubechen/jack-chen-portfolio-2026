import { angleasyFacebook, angleasyVideos } from "@/content/productReferences";
import { moldmageStatus } from "@/content/projectStatus";
import moldmageThumbnail from '@/assets/moldmage-generic-final-review.jpg';
import aiPcThumbnail from '@/assets/bg_index_hero_aipc.webp';
import wiThriveThumbnail from '@/assets/bg_index_hero_esg.webp';

export type View = 'entry' | 'directory' | 'jack' | 'free' | 'moldmage' | 'amr-robot' | 'ai-pc' | 'drone' | 'angleasy' | 'esg-board-game' | 'babyflow' | 'lounge';
export type LightingMode = 'auto' | 'day' | 'night';
export type MovementDirection = 'forward' | 'backward' | 'left' | 'right';
export type ExhibitId = Exclude<View, 'entry' | 'directory' | 'jack' | 'free' | 'lounge'>;
export type Exhibit = { id: ExhibitId; title: string; subtitle: string; description: string; summary: string; thumbnail: string; thumbnailAlt: string; path?: string; externalLinks?: { label: string; href: string }[] };

export const exhibits: Exhibit[] = [
  {
    id: 'moldmage', title: 'MoldMage 模法具人', subtitle: '製造業 AI 圖面處理助手',
    summary: '我帶領六人團隊，從業務助理的報價工作中選出圖面整理，作為第一版優先改善的流程。',
    description: '我帶領六人團隊與建名精密合作，從圖面處理、客戶追蹤和行政作業中，選擇先改善報價前的圖面整理。我負責產品規劃、需求文件與 UX，讓匯入、遮蔽、註記核對與匯出接成一段工作。團隊帶回現場試用後，持續調整工程翻譯與 PDF 匯出。' + moldmageStatus.summary,
    thumbnail: moldmageThumbnail, thumbnailAlt: 'MoldMage 圖面工作台，Generic 1.1 示範資料', path: '/project/moldmage',
  },
  {
    id: 'amr-robot', title: 'Wifundity AMR', subtitle: '多場域服務型機器人',
    summary: '我從後台管理系統、機器人端 App 到品牌溝通，參與 Wifundity 的整體服務體驗設計。',
    description: '在緯創建立 Wifundity 服務型機器人品牌的過程中，我參與競品研究、後台管理系統與機器人端 App 設計，也延伸到品牌網站、展覽與影片。我和 PM、工程及工業設計團隊一起，依賣場、飯店與醫院的使用回饋，調整任務流程，讓現場操作與營運管理接得起來。',
    thumbnail: `${import.meta.env.BASE_URL}exhibit/sl100.jpg`, thumbnailAlt: 'Wifundity AMR 服務型機器人', path: '/project/amr-robot',
  },
  {
    id: 'ai-pc', title: 'AI PC', subtitle: 'AI PC 研究與多形態筆電',
    summary: '我把 AI PC 的探索研究整理成功能優先順序與使用情境，也參與過雙螢幕筆電的 UX 研究與概念設計。',
    description: '在 AI PC 的前期探索中，我透過研究整理出 10 項創新功能的優先順序與 3 組工作情境，讓 PM 能向客戶提案，設計與工程團隊也能評估新技術的用途。我也參與過雙螢幕電競／創作者筆電的 UX 研究與概念設計；這些不同階段的作品，都從使用者實際怎麼工作出發。',
    thumbnail: aiPcThumbnail, thumbnailAlt: 'AI PC 研究與使用情境', path: '/project/ai-pc',
  },
  {
    id: 'drone', title: 'Drone System', subtitle: '無人機地面控制站',
    summary: '我從領域研究、任務流程到實機測試，參與整合實體控制器與觸控 App 的操作體驗。',
    description: '我與飛手及研發團隊合作，從國際競品和任務情境出發，規劃無人機地面控制站的資訊架構、操作流程與介面。除了整合實體搖桿與觸控畫面，我也操作樣機、模擬完整任務，核對資訊順序和操作回饋，協助團隊完成可在展會展示的控制站 POC。',
    thumbnail: `${import.meta.env.BASE_URL}exhibit/drone-gcs-detail.jpg`, thumbnailAlt: '無人機地面控制站與操作介面', path: '/project/drone',
  },
  {
    id: 'angleasy', title: 'Angleasy', subtitle: '穿戴式動作訓練系統',
    summary: '我在緯創黑客松發起「每日膝」，以設計師身分參與它發展成 Angleasy 的研究、開發與場域試用。',
    description: '我在緯創黑客松提出「每日膝」，讓需要膝部復健的人能跟著課程練習抬腿。後來，Angleasy 串接穿戴式感測器與 App，讓使用者看見動作角度、次數與訓練紀錄。我參與了產品研究、App 與網站設計及場域試用，也是關節彎曲狀態判定與運動器材智慧升級兩項專利的共同發明人。',
    thumbnail: `${import.meta.env.BASE_URL}exhibit/angleasy-reference.jpg`, thumbnailAlt: 'Angleasy 穿戴式動作訓練系統', path: '/project/angleasy',
    externalLinks: [
      ...angleasyVideos.map(({ label, href }) => ({ label, href })),
      { label: 'Angleasy Facebook', href: angleasyFacebook },
    ],
  },
  {
    id: 'esg-board-game', title: 'Wi-Thrive', subtitle: '緯你同行 ESG 桌遊',
    summary: '我與 ESG、HR 及臺科大團隊合作，把規則原型整理成可量產的桌遊與完整視覺系統。',
    description: '我擔任設計與協調窗口，和 ESG、HR 及臺科大教育遊戲團隊合作，將既有規則原型整理成可量產的《緯你同行》。工作包含卡牌、底板、說明書與包裝，也透過試玩調整規則和引導。我導入生成式 AI 圖像工作流，讓大量素材維持一致風格，支援企業內訓、招募與品牌溝通。',
    thumbnail: wiThriveThumbnail, thumbnailAlt: 'Wi-Thrive 緯你同行 ESG 桌遊', path: '/project/esg-board-game',
  },
  {
    id: 'babyflow', title: 'BabyFlow', subtitle: 'AI 育兒紀錄與照護助手',
    summary: '我用 BabyFlow 探索如何少做一點紀錄整理，讓輪流照顧寶寶的人更容易接手。',
    description: '我用 BabyFlow 探索育兒時不方便慢慢填表、換人照顧又得重新交代的情境。目前的 MVP 展示以語音或文字整理喝奶、尿布、睡眠、體溫與提醒，並把照護時間軸、今日摘要與下一步參考放在一起。產品仍在開發與驗證中，公開網站可體驗這些概念流程。',
    thumbnail: `${import.meta.env.BASE_URL}exhibit/babyflow-app.jpg`, thumbnailAlt: 'BabyFlow 育兒紀錄 App 畫面',
    externalLinks: [{ label: '體驗 App', href: 'https://babyflow-app.vercel.app/' }, { label: '官方介紹', href: 'https://babyflow-app.vercel.app/official' }],
  },
];

export const loungeIntroduction = '工作之外，我喜歡旅遊、騎單車、喝咖啡和收藏模型車，也很珍惜陪女兒玩、觀察她探索世界的時間。';
export const jackIntroduction = '我是陳泰運 Jack，有 8 年以上科技產品設計經驗，擅長把現場觀察轉成團隊能執行、能驗證的產品決定。';
export const jackStrengths = [
  { title: '使用者研究與需求取捨', detail: '從企業現場的工作流程，界定第一版範圍。' },
  { title: 'AI 產品流程與 UX', detail: '把工具處理與人工核對接起來。' },
  { title: '跨部門協作與驗證', detail: '協調優先順序，用試用結果調整。' },
];
export const isView = (value: unknown): value is View => typeof value === 'string' && (['entry', 'directory', 'jack', 'free', 'lounge'].includes(value) || exhibits.some(exhibit => exhibit.id === value));
