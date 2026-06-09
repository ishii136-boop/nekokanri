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
