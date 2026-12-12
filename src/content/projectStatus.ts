import qa from './jack-qa.json';
/** Confirmed against Jack's handoff; update when actual delivery changes. */
export const moldmageStatus = {
  checkedAt: '2026-12-11',
  label: '交付前最後調整',
  summary: '已完成現場操作初測，目前正做交付前的最後調整；原本流程仍在使用。',
  answer: qa.entries.find(entry => entry.id === 'status')!.answer,
};
