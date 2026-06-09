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
  food: 'from-orange-200/80 via-amber-100/60 to-orange-50/40',
  water: 'from-sky-200/80 via-blue-100/60 to-sky-50/40',
  litter: 'from-stone-200/80 via-amber-50/60 to-stone-50/40',
};
