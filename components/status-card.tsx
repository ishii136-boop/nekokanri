'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
    <Card
      className={cn(
        'gap-0 border-transparent py-0 shadow-none transition-all duration-300',
        doneToday
          ? 'bg-emerald-50/80 ring-2 ring-emerald-400/40'
          : 'bg-card/70 ring-1 ring-foreground/8 backdrop-blur-sm',
      )}
    >
      <CardContent className="flex flex-col items-center gap-2 p-3 text-center">
        <span className="text-2xl" aria-hidden="true">
          {CARE_ICONS[type]}
        </span>
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-foreground">{CARE_LABELS[type]}</p>
          {lastTimestamp ? (
            <p className="text-[0.65rem] text-muted-foreground">{formatElapsed(lastTimestamp)}</p>
          ) : (
            <p className="text-[0.65rem] text-muted-foreground/70">まだ記録なし</p>
          )}
        </div>
        {doneToday && (
          <Badge
            variant="secondary"
            className="h-5 min-w-5 rounded-full bg-emerald-600 px-1.5 text-[0.65rem] text-white"
            aria-label={`今日${todayCount}回`}
          >
            {todayCount}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}
