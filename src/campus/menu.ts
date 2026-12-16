export const drinks = {
  美式咖啡: { liquid: '#593423', english: 'Americano', tint: '#fff0d4' },
  拿鐵: { liquid: '#c98d59', english: 'Latte', tint: '#fae7da' },
  卡布奇諾: { liquid: '#f2ddc0', english: 'Cappuccino', tint: '#e5eff8' },
  鮮奶茶: { liquid: '#c6894e', english: 'Milk Tea', tint: '#e2f2e8' },
};
export type Drink = keyof typeof drinks;
export type Temperature = 'hot' | 'iced';

export const bites = ['餅乾', '漢堡', '薯條', '三明治', '漢堡、薯條'] as const;
export type Snack = (typeof bites)[number];
export const dailyPlate = (night: boolean): Snack => (night ? '漢堡、薯條' : '餅乾');
