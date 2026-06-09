'use client';

import { CARE_ICONS, CARE_LABELS, QUICK_CARE_TYPES, type CareType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface DailyProgressProps {
  completedTypes: CareType[];
  className?: string;
}

export function DailyProgress({ completedTypes, className }: DailyProgressProps) {
  const doneCount = QUICK_CARE_TYPES.filter((t) => completedTypes.includes(t)).length;
  const allDone = doneCount === QUICK_CARE_TYPES.length;

  return (
    <div
      className={cn(
        'rounded-3xl border p-4 transition-all duration-500',
        allDone
          ? 'border-emerald-300/60 bg-gradient-to-br from-emerald-50/90 to-teal-50/70 shadow-[0_8px_24px_-8px_rgba(88,129,87,0.25)]'
          : 'border-border/60 bg-card/60 backdrop-blur-sm',
        className,
      )}
      role="status"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">
          {allDone ? '今日のお世話、すべて完了 ✨' : '今日のお世話'}
        </p>
        <span className="rounded-full bg-background/80 px-2.5 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
          {doneCount}/{QUICK_CARE_TYPES.length}
        </span>
      </div>
      <div className="flex gap-2">
        {QUICK_CARE_TYPES.map((type) => {
          const done = completedTypes.includes(type);
          return (
            <div
              key={type}
              className={cn(
                'flex flex-1 flex-col items-center gap-1.5 rounded-2xl px-2 py-3 text-center transition-all duration-300',
                done
                  ? 'bg-emerald-100/80 text-emerald-900 shadow-sm'
                  : 'bg-muted/50 text-muted-foreground',
              )}
            >
              <span className="text-lg" aria-hidden="true">
                {CARE_ICONS[type]}
              </span>
              <span className="text-[0.65rem] font-medium leading-tight">{CARE_LABELS[type]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
