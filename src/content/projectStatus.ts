import qa from './jack-qa.json';
/** Confirmed against Jack's handoff; update when actual delivery changes. */
export const moldmageStatus = {
  role: '六人團隊組長 · 產品規劃與 UX',
  trial: '同一位業助用相同兩張工程圖進行操作初測。兩張合計，原工具約 9 分鐘，MoldMage 不到 6 分鐘。',
  limit: '完整譯文修正與核對工時仍待驗證。',
  checkedAt: '2026-12-11',
  label: '交付前最後調整',
  summary: '已完成現場操作初測，目前正做交付前的最後調整；原本流程仍在使用。',
  answer: qa.entries.find(entry => entry.id === 'status')!.answer,
};
