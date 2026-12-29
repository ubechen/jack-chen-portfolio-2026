import { packaging } from './studioRoutes';
export const profile = {
  title: '嗨，我是 Jack',
  role: 'B2B / AI 產品經理求職中',
  intro: [
    '我有 8 年以上科技產品設計經驗，參與過服務型機器人、無人機、AI PC 與製造業 AI 產品。',
    '我喜歡從使用者實際工作的情境中找出問題，和團隊一起判斷，在有限的時間與資源下，哪些事情最值得先做。',
  ],
  skills: [
    {
      title: '釐清問題',
      description: '從現場觀察與使用者研究，找出真正影響工作的問題。',
    },
    {
      title: '產品取捨',
      description: '考量使用者需求、開發成本與時程，決定優先改善的範圍。',
    },
    {
      title: '設計與驗證',
      description: '透過流程、原型與實際試用，確認改善是否有效。',
    },
  ],
  note: '我也整理了一些免費資源，歡迎來看看。',
  action: '逛逛我的工作坊',
};
export const workshopIntro =
  '這裡有一些我在設計產品、使用 AI 與嘗試新工具時整理的經驗。也歡迎帶著你的產品問題，來找我聊聊。';
export const sections = [
  {
    view: 'resources',
    title: '免費資源',
    english: 'Free Resources',
    description: '用 ChatGPT 為同一款食品設計三種包裝。看概念圖的差異，下載免費 PDF 跟著練習。',
    action: '查看資源',
  },
  {
    view: 'services',
    title: '產品體驗優化',
    english: 'Product Experience Review',
    description: '挑一個網站、App 或企業系統裡容易卡住的步驟，了解第一次諮詢能一起檢查什麼。',
    action: '了解如何合作',
  },
] as const;
export type WorkshopResource = typeof packaging & {
  title: string;
  slug: string;
  category: string;
  tags: string[];
  description: string;
  featured: boolean;
  publishedAt?: string;
  examples?: { image: string; label: string; alt: string; width: number; height: number }[];
  format?: string;
};
export const resources: WorkshopResource[] = [
  {
    ...packaging,
    format: '天泉貢丸 AI 包裝設計 Prompt 套組 · 13 頁 · 2.3 MB',
    examples: [
      { image: packaging.coverImage, label: '一般款', alt: '天泉一般款以黑色袋身與六種色條區分貢丸口味，右下角露出食材', width: 1374, height: 1145 },
      { image: 'plant-based.webp', label: '蔬食款', alt: '四款天泉蔬食丸，以米色袋身搭配不同顏色的葉片和食材照片', width: 1448, height: 1086 },
      { image: 'terroir.webp', label: '奢華款', alt: '天泉風土珍味系列用黑金標籤與六格餐盒，搭配切開的內餡和擺盤照', width: 1448, height: 1086 },
    ],
    slug: 'chatgpt-packaging',
    title: '用 ChatGPT 製作食品包裝概念圖',
    category: 'AI 創作',
    tags: ['AI 生圖', 'ChatGPT', 'Prompt', 'PDF'],
    description:
      '先固定品牌和產品，再換一位購買者。想像他站在超市冷凍櫃前，或正在為餐廳挑選食材。他第一眼需要看見口味、原料，還是上桌的樣子？',
    featured: true,
  },
];
type Item = { title: string; description: string };
export interface WorkshopService {
  id: string;
  slug: string;
  title: string;
  description: string[];
  benefits: Item[];
  relatedProjects: (Item & { href: string })[];
  consultationType: string;
  terms: string[];
  contactIntent: string;
  action: string;
  status: 'published' | 'draft';
}
export const services: WorkshopService[] = [
  {
    id: 'experience-review',
    slug: 'experience-review',
    title: '已經有產品了，還能怎麼變得更好？',
    description: [
      '有些產品功能很完整，使用者卻經常不知道下一步該怎麼操作。也有些流程使用了很多年，大家已經習慣，但其實還有改善的空間。',
      '第一次交流，可以挑一個使用者經常卡住的步驟，帶我走過現有流程。我們一起對照使用者的目標、團隊的預算、時間和技術條件，討論最值得先改善的地方。',
    ],
    benefits: [
      {
        title: '網站與產品健檢',
        description: '檢視網站、App 或系統的資訊架構、操作邏輯與介面，找出容易讓使用者困惑的地方。',
      },
      {
        title: '操作流程優化',
        description: '梳理既有工作流程，減少重複操作、不必要的步驟與使用負擔。',
      },
      {
        title: '介面與使用體驗改善',
        description: '根據產品屬性、使用情境與開發資源，提出具體可執行的設計改善方向。',
      },
      {
        title: 'AI 應用機會探索',
        description: '一起評估哪些工作適合透過 AI 協助，以及哪些環節仍然需要人工判斷與確認。',
      },
    ],
    relatedProjects: [
      {
        title: 'MoldMage 模法具人',
        description: '從製造業的報價圖面處理流程，探索 AI 如何協助既有工作。',
        href: '/project/moldmage/#product-decision',
      },
      {
        title: 'Wifundity 服務型機器人',
        description: '當派送人員看的是後台、取件人看的是機器人，如何找出任務交接時缺少的資訊？',
        href: '/project/amr-robot/#product-decision',
      },
    ],
    consultationType: '初次交流免費',
    terms: [
      '歡迎分享你的產品、網站或目前遇到的問題。我會先了解需求，提供初步的觀察與建議。',
      '若需要進一步的產品健檢、流程規劃或介面設計，會依照實際合作範圍與執行難度另外討論費用。',
    ],
    contactIntent: '產品體驗諮詢',
    action: '和我聊聊你的產品',
    status: 'published',
  },
];
