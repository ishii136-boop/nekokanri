export type CareType = 'food' | 'water' | 'litter' | 'weight' | 'memo';

export interface CareLog {
  id: string;
  type: CareType;
  timestamp: number;
  note?: string;
  value?: number;
}

export interface CatProfile {
  name: string;
  birthday?: string;
}

export interface AppData {
  profile: CatProfile;
  logs: CareLog[];
}

export const CARE_LABELS: Record<CareType, string> = {
  food: 'ごはん',
  water: '水',
  litter: 'トイレ掃除',
  weight: '体重',
  memo: 'メモ',
};

export const CARE_ICONS: Record<CareType, string> = {
  food: '🍽️',
  water: '💧',
  litter: '🧹',
  weight: '⚖️',
  memo: '📝',
};

export const QUICK_CARE_TYPES = ['food', 'water', 'litter'] as const satisfies readonly CareType[];

export const CARE_ACCENTS: Record<'food' | 'water' | 'litter', string> = {
  food: 'from-amber-500/25 via-orange-400/15 to-amber-600/10 border-amber-400/40 shadow-[0_0_24px_-4px_oklch(0.82_0.16_85/0.5)]',
  water: 'from-cyan-500/25 via-sky-400/15 to-blue-500/10 border-cyan-400/40 shadow-[0_0_24px_-4px_oklch(0.78_0.17_195/0.5)]',
  litter: 'from-fuchsia-500/20 via-violet-400/15 to-purple-500/10 border-fuchsia-400/35 shadow-[0_0_24px_-4px_oklch(0.68_0.22_330/0.45)]',
};
