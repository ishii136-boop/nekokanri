'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { AppHeader } from '@/components/app-header';
import { DailyProgress } from '@/components/daily-progress';
import { CyberBackground } from '@/components/fx/cyber-background';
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

const STAGGER_DELAYS = ['0ms', '80ms', '160ms', '240ms', '320ms', '400ms', '480ms'];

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
    toast.success('記録しました 🐾', {
      className: 'cyber-toast',
    });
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
        <div className="relative size-12">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
          <div className="absolute inset-2 animate-pulse rounded-full bg-primary/20 shadow-[0_0_20px_oklch(0.78_0.17_195/0.5)]" />
        </div>
      </div>
    );
  }

  const completedToday = QUICK_CARE_TYPES.filter((t) => getTodayLogs(data.logs, t).length > 0);

  return (
    <>
      <CyberBackground />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[0] }}>
          <AppHeader name={data.profile.name} onOpenSettings={() => setShowProfile(true)} />
        </div>

        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[1] }}>
          <DailyProgress completedTypes={completedToday} />
        </div>

        <section
          className="stagger-item grid grid-cols-3 gap-2"
          style={{ animationDelay: STAGGER_DELAYS[2] }}
          aria-label="今日のお世話状況"
        >
          {QUICK_CARE_TYPES.map((type) => (
            <StatusCard
              key={type}
              type={type}
              lastTimestamp={getLastLog(data.logs, type)?.timestamp}
              todayCount={getTodayLogs(data.logs, type).length}
            />
          ))}
        </section>

        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[3] }}>
          <QuickActions onLog={handleLog} justLogged={justLogged} />
        </div>

        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[4] }}>
          <MemoSection onAddMemo={(note) => handleLog('memo', { note })} />
        </div>

        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[5] }}>
          <WeightSection logs={data.logs} onAddWeight={(kg) => handleLog('weight', { value: kg })} />
        </div>

        <div className="stagger-item" style={{ animationDelay: STAGGER_DELAYS[6] }}>
          <HistoryList logs={data.logs} onDelete={handleDelete} />
        </div>

        <footer className="stagger-item pt-2 text-center" style={{ animationDelay: '560ms' }}>
          <p className="section-label opacity-60">LOCAL STORAGE ONLY</p>
          <p className="mt-1 text-xs text-muted-foreground">データはこの端末にだけ保存されます</p>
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
