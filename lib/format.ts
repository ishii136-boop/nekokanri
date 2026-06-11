import type { CareLog, CareType } from '@/lib/types';

export function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('ja-JP', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (isSameDay(d, today)) return '今日';
  if (isSameDay(d, yesterday)) return '昨日';
  return d.toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' });
}

export function formatDateTime(ts: number): string {
  return `${formatDate(ts)} ${formatTime(ts)}`;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(ts: number): boolean {
  return isSameDay(new Date(ts), new Date());
}

export function getLastLog(logs: CareLog[], type: CareType): CareLog | undefined {
  return logs.find((l) => l.type === type);
}

export function getTodayLogs(logs: CareLog[], type: CareType): CareLog[] {
  return logs.filter((l) => l.type === type && isToday(l.timestamp));
}

export function hoursSince(ts: number): number {
  return (Date.now() - ts) / (1000 * 60 * 60);
}

export function formatElapsed(ts: number): string {
  const hours = hoursSince(ts);
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))}分前`;
  if (hours < 24) return `${Math.round(hours)}時間前`;
  const days = Math.floor(hours / 24);
  return `${days}日前`;
}

export function getWeightTrend(logs: CareLog[]): 'up' | 'down' | 'same' | null {
  const weights = logs.filter((l) => l.type === 'weight' && l.value != null);
  if (weights.length < 2) return null;
  const diff = (weights[0].value ?? 0) - (weights[1].value ?? 0);
  if (Math.abs(diff) < 0.05) return 'same';
  return diff > 0 ? 'up' : 'down';
}

export function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 11) return 'おはよう';
  if (h < 17) return 'こんにちは';
  return 'こんばんは';
}
