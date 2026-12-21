import { available, packaging, studioPaths } from './studioRoutes';
const links = { ...studioPaths, case: '/project/moldmage' };
const questions = [
  {
    id: 'ws-review',
    project: 'workshop',
    question: '你可以協助哪些產品問題？',
    answer:
      '我主要協助既有網站、App 與系統的體驗改善，包含操作流程、資訊架構、介面設計，以及評估哪些工作適合導入 AI。',
    aliases: ['我有合作需求', '產品體驗諮詢', '可以提供哪些服務'],
    source: 'services',
    relatedIds: ['ws-website', 'ws-cost'],
  },
  {
    id: 'ws-website',
    project: 'workshop',
    question: '可以幫我看看目前的網站嗎？',
    answer: '可以，歡迎先分享你的網站與目前遇到的問題。我會先了解使用情境，再討論有哪些值得改善的地方。',
    aliases: ['網站健檢', '網站優化', '可以幫我看網站嗎'],
    source: 'contact',
    relatedIds: ['ws-review', 'ws-initial'],
  },
  {
    id: 'ws-system',
    project: 'workshop',
    question: '你可以協助改善企業內部系統嗎？',
    answer:
      '這是我有興趣的方向。我過去參與過 B2B 系統、軟硬體整合與製造業工作流程相關專案，可以從實際操作情境一起釐清問題。',
    aliases: ['企業系統優化', '改善內部系統'],
    source: 'case',
    relatedIds: ['ws-review', 'ws-initial'],
  },
  {
    id: 'ws-ai',
    project: 'workshop',
    question: '你可以協助導入 AI 嗎？',
    answer:
      '我可以協助評估現有流程中有哪些工作適合透過 AI 改善，包括使用情境、操作流程，以及哪些環節需要保留人工確認。實際開發與導入範圍需要進一步討論。',
    aliases: ['導入 AI', 'AI 應用評估'],
    source: 'services',
    relatedIds: ['ws-review', 'ws-initial'],
  },
  {
    id: 'ws-initial',
    project: 'workshop',
    question: '第一次諮詢需要費用嗎？',
    answer:
      '初次交流免費，可以先聊聊你目前遇到的問題。如果需要完整的產品分析、流程規劃或設計方案，再依實際需求討論合作方式。',
    aliases: ['初次諮詢免費嗎', '第一次諮詢免費嗎'],
    source: 'contact',
    relatedIds: ['ws-website', 'ws-cost'],
  },
  {
    id: 'ws-cost',
    project: 'workshop',
    question: '合作費用如何計算？',
    answer: '會依照產品複雜度、需要改善的範圍與預期交付內容評估。可以先提供需求，了解彼此適合的合作方式。',
    aliases: ['合作費用', '合作怎麼收費', '怎麼收費'],
    source: 'contact',
    relatedIds: ['ws-review', 'ws-initial'],
  },
  {
    id: 'ws-resources',
    project: 'workshop',
    question: '有沒有免費的 AI 教學資源？',
    answer: '我整理過使用 ChatGPT 製作食品包裝概念圖的經驗與提示詞，可以在工作室的免費資源區查看。',
    aliases: ['免費資源', 'AI 教學'],
    source: 'resources',
    relatedIds: ['ws-review', 'ws-initial'],
  },
  {
    id: 'ws-new',
    project: 'workshop',
    question: '你可以從零開始幫我做一個產品嗎？',
    answer:
      '目前我主要提供既有產品的流程與體驗優化。新產品的想法也歡迎先交流，我會根據需求與目前能協助的範圍評估。',
    aliases: ['可以從零開發嗎', '新產品開發'],
    source: 'workshop',
    relatedIds: ['ws-review', 'ws-initial'],
  },
];
export const collaborationQuestions = questions
  .filter((q) => q.id !== 'ws-resources' || available(packaging))
  .map((q) => ({ ...q, source: links[q.source as keyof typeof links] }));
