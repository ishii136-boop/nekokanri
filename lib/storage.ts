import type { AppData, CareLog, CareType } from '@/lib/types';

const STORAGE_KEY = 'nekokanri-data';

const DEFAULT_DATA: AppData = {
  profile: { name: 'うちの子' },
  logs: [],
};

export function loadData(): AppData {
  if (typeof window === 'undefined') return { ...DEFAULT_DATA };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DATA };
    const parsed = JSON.parse(raw) as AppData;
    return {
      profile: parsed.profile ?? DEFAULT_DATA.profile,
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
    };
  } catch {
    return { ...DEFAULT_DATA };
  }
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addLog(
  data: AppData,
  type: CareType,
  extras?: { note?: string; value?: number },
): AppData {
  const log: CareLog = {
    id: crypto.randomUUID(),
    type,
    timestamp: Date.now(),
    ...extras,
  };
  const next = { ...data, logs: [log, ...data.logs] };
  saveData(next);
  return next;
}

export function updateProfile(data: AppData, name: string, birthday?: string): AppData {
  const next = {
    ...data,
    profile: { name: name.trim() || 'うちの子', birthday },
  };
  saveData(next);
  return next;
}

export function deleteLog(data: AppData, id: string): AppData {
  const next = { ...data, logs: data.logs.filter((l) => l.id !== id) };
  saveData(next);
  return next;
}
