'use client';

import { Badge } from '@/components/ui/badge';
import { formatElapsed } from '@/lib/format';
import { CARE_ICONS, CARE_LABELS, type CareType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StatusCardProps {
  type: CareType;
  lastTimestamp?: number;
  todayCount: number;
}

export function StatusCard({ type, lastTimestamp, todayCount }: StatusCardProps) {
  const doneToday = todayCount > 0;

  return (
    <div
      className={cn(
        'holo-panel relative overflow-hidden rounded-2xl transition-all duration-300',
        doneToday ? 'status-done-glow border-emerald-400/40' : 'border-border/30',
      )}
    >
      <div className="holo-shimmer pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-2 p-3 text-center">
        <span className={cn('text-2xl', doneToday && 'log-pop')} aria-hidden="true">
          {CARE_ICONS[type]}
        </span>
        <div className="space-y-0.5">
          <p className="font-heading text-xs font-semibold tracking-wide text-foreground">
            {CARE_LABELS[type]}
          </p>
          {lastTimestamp ? (
            <p className="font-mono text-[0.65rem] text-primary/80">{formatElapsed(lastTimestamp)}</p>
          ) : (
            <p className="text-[0.65rem] text-muted-foreground/70">まだ記録なし</p>
          )}
        </div>
        {doneToday && (
          <Badge
            variant="secondary"
            className="h-5 min-w-5 rounded-full border border-emerald-400/50 bg-emerald-500/30 px-1.5 font-mono text-[0.65rem] text-emerald-100 shadow-[0_0_10px_oklch(0.72_0.15_145/0.4)]"
            aria-label={`今日${todayCount}回`}
          >
            {todayCount}
          </Badge>
        )}
      </div>
    </div>
  );
}
