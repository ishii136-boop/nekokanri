'use client';

import { HolographicPanel } from '@/components/fx/holographic-panel';
import { CARE_ICONS, CARE_LABELS, QUICK_CARE_TYPES, type CareType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface DailyProgressProps {
  completedTypes: CareType[];
  className?: string;
}

export function DailyProgress({ completedTypes, className }: DailyProgressProps) {
  const doneCount = QUICK_CARE_TYPES.filter((t) => completedTypes.includes(t)).length;
  const allDone = doneCount === QUICK_CARE_TYPES.length;
  const progressPct = (doneCount / QUICK_CARE_TYPES.length) * 100;

  return (
    <HolographicPanel glow={allDone ? 'emerald' : 'magenta'} className={cn('p-4', className)}>
      <div role="status">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="font-heading text-sm font-semibold tracking-wide text-foreground">
            {allDone ? (
              <span className="neon-text">MISSION COMPLETE ✦</span>
            ) : (
              <span className="neon-text-magenta">今日のお世話</span>
            )}
          </p>
          <span className="rounded-full border border-primary/30 bg-background/50 px-2.5 py-0.5 font-mono text-xs font-medium text-primary tabular-nums shadow-[0_0_12px_oklch(0.78_0.17_195/0.2)]">
            {doneCount}/{QUICK_CARE_TYPES.length}
          </span>
        </div>

        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted/60">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-amber-400 transition-all duration-700 ease-out shadow-[0_0_12px_oklch(0.78_0.17_195/0.6)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex gap-2">
          {QUICK_CARE_TYPES.map((type) => {
            const done = completedTypes.includes(type);
            return (
              <div
                key={type}
                className={cn(
                  'flex flex-1 flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all duration-300',
                  done
                    ? 'status-done-glow border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : 'border-border/40 bg-muted/30 text-muted-foreground',
                )}
              >
                <span className={cn('text-lg', done && 'log-pop')} aria-hidden="true">
                  {CARE_ICONS[type]}
                </span>
                <span className="text-[0.65rem] font-medium leading-tight">{CARE_LABELS[type]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </HolographicPanel>
  );
}
