import { byId, type Stop } from './navigation';
import { type Outfit } from './visitor';

export type Interest = 'career' | 'design' | 'explore';
export type Walk = { stops: Stop[]; index: number; interest?: Interest };
export const visits: Record<
  Interest,
  {
    label: string;
    subject: string;
    routeTitle: string;
    description: string;
    stops: Stop[];
    questions: string[];
    notes: string[];
  }
> = {
  career: {
    label: '招募與經歷',
    subject: '產品決策與跨部門合作',
    routeTitle: '了解我的工作經驗',
    description: '看我如何帶領團隊、規劃產品與跨部門合作',
    stops: ['moldmage', 'ai-pc', 'studio'],
    questions: ['scope', 'validation', 'alignment', 'career'],
    notes: [
      '我帶六人團隊，先從模具廠每天重複整理圖面的工作下手。',
      '我把研究整理成十項功能的優先順序，讓 PM 和工程團隊一起評估。',
      '想了解我做過的產品和分工嗎？這裡可以看完整履歷。',
    ],
  },
  design: {
    label: '設計與研究',
    subject: '從使用者研究到設計取捨',
    routeTitle: '看看產品怎麼設計',
    description: '從使用者研究到設計與 AI 應用',
    stops: ['angleasy', 'moldmage', 'studio'],
    questions: ['origin', 'iteration', 'method', 'review'],
    notes: [
      '先看 Angleasy。抬腿的時候，怎麼讓人知道動作做得對不對？',
      '我們看業助實際整理圖面，才決定哪些步驟交給 AI，哪些留給人核對。',
      '這是我的工作桌。進來看看我怎麼整理研究和設計方法吧。',
    ],
  },
  explore: {
    label: '輕鬆逛園區',
    subject: '試玩賽車、看收藏、拍紀念照',
    routeTitle: '一起玩遊戲、看收藏',
    description: '試玩賽車、欣賞模型車、拍張紀念照',
    stops: ['media', 'collection', 'booth'],
    questions: ['campus', 'baby', 'representative'],
    notes: [
      '這是 Play Lab，打開機台就能試玩 Sky Rush。',
      '這些是我收藏的模型車。靠近看，還能切換不同角度。',
      '最後來拍張紀念照吧！還能帶走一張園區明信片。',
    ],
  },
};
export const interests = Object.keys(visits) as Interest[];
export function itinerary(id: Interest) {
  return visits[id].stops
    .map((s) => (id === 'career' && s === 'studio' ? '工作室履歷' : byId(s).name))
    .join(' → ');
}
const storage = 'campus-interest';
export function readInterest(): Interest | undefined {
  try {
    const value = sessionStorage.getItem(storage);
    return interests.find((id) => id === value);
  } catch {
    return undefined;
  }
}
export function rememberInterest(id?: Interest) {
  try {
    if (id) sessionStorage.setItem(storage, id);
    else sessionStorage.removeItem(storage);
  } catch {
    /* Keep the current page's selection in memory. */
  }
}
export function face(guest?: Outfit) {
  const id = guest ? guest.style + '-' + guest.palette : 'jack';
  return import.meta.env.BASE_URL + 'campus/faces/' + id + '.webp';
}
