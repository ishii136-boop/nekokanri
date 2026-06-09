'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { AppHeader } from '@/components/app-header';
import { DailyProgress } from '@/components/daily-progress';
import { HistoryList } from '@/components/history-list';
import { MemoSection } from '@/components/memo-section';
import { ProfileDialog } from '@/components/profile-dialog';
import { QuickActions } from '@/components/quick-actions';
import { StatusCard } from '@/components/status-card';
import { WeightSection } from '@/components/weight-section';
import { getLastLog, getTodayLogs } from '@/lib/format';
import { addLog, deleteLog, loadData, updateProfile } from '@/lib/storage';
import type { AppData, CareType } from '@/lib/types';
import { QUICK_CARE_TYPES } from '@/lib/types';

export function HomePage() {
  const [data, setData] = useState<AppData | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [justLogged, setJustLogged] = useState<CareType | null>(null);

  useEffect(() => {
    setData(loadData());
  }, []);

  useEffect(() => {
    if (data) {
      document.title = `${data.profile.name} — ねこかんり`;
    }
  }, [data?.profile.name]);

  const handleLog = useCallback((type: CareType, extras?: { note?: string; value?: number }) => {
    setData((prev) => {
      if (!prev) return prev;
      return addLog(prev, type, extras);
    });
    if (type !== 'memo' && type !== 'weight') {
      setJustLogged(type);
      setTimeout(() => setJustLogged(null), 600);
    }
    toast.success('記録しました 🐾');
  }, []);

  const handleDelete = useCallback((id: string) => {
    setData((prev) => (prev ? deleteLog(prev, id) : prev));
  }, []);

  const handleSaveProfile = useCallback((name: string, birthday?: string) => {
    setData((prev) => (prev ? updateProfile(prev, name, birthday) : prev));
    toast.success('設定を保存しました');
  }, []);

  if (!data) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="size-8 animate-pulse rounded-full bg-primary/20" />
      </div>
    );
  }

  const completedToday = QUICK_CARE_TYPES.filter((t) => getTodayLogs(data.logs, t).length > 0);

  return (
    <>
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute top-1/3 -right-16 size-48 rounded-full bg-amber-200/30 blur-3xl" />
          <div className="absolute bottom-1/4 -left-12 size-56 rounded-full bg-emerald-200/25 blur-3xl" />
        </div>

        <AppHeader name={data.profile.name} onOpenSettings={() => setShowProfile(true)} />

        <DailyProgress completedTypes={completedToday} />

        <section className="grid grid-cols-3 gap-2" aria-label="今日のお世話状況">
          {QUICK_CARE_TYPES.map((type) => (
            <StatusCard
              key={type}
              type={type}
              lastTimestamp={getLastLog(data.logs, type)?.timestamp}
              todayCount={getTodayLogs(data.logs, type).length}
            />
          ))}
        </section>

        <QuickActions onLog={handleLog} justLogged={justLogged} />
        <MemoSection onAddMemo={(note) => handleLog('memo', { note })} />
        <WeightSection logs={data.logs} onAddWeight={(kg) => handleLog('weight', { value: kg })} />
        <HistoryList logs={data.logs} onDelete={handleDelete} />

        <footer className="pt-2 text-center">
          <p className="text-xs text-muted-foreground">データはこの端末にだけ保存されます</p>
        </footer>
      </div>

      <ProfileDialog
        open={showProfile}
        name={data.profile.name}
        birthday={data.profile.birthday}
        onSave={handleSaveProfile}
        onOpenChange={setShowProfile}
      />
    </>
  );
}
