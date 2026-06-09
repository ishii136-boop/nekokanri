'use client';

import { Button } from '@/components/ui/button';
import { CARE_ACCENTS, CARE_ICONS, CARE_LABELS, QUICK_CARE_TYPES, type CareType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface QuickActionsProps {
  onLog: (type: CareType) => void;
  justLogged?: CareType | null;
}

export function QuickActions({ onLog, justLogged }: QuickActionsProps) {
  return (
    <section aria-label="お世話を記録">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="text-base font-bold tracking-tight">ワンタップ記録</h2>
        <p className="text-xs text-muted-foreground">タップで即記録</p>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {QUICK_CARE_TYPES.map((type) => (
          <Button
            key={type}
            type="button"
            variant="ghost"
            onClick={() => onLog(type)}
            className={cn(
              'h-auto flex-col gap-2 rounded-2xl border border-white/50 bg-gradient-to-br py-5 shadow-[0_4px_20px_-6px_rgba(61,44,41,0.15)] transition-all duration-200 hover:scale-[1.02] active:scale-95',
              CARE_ACCENTS[type],
              justLogged === type && 'scale-95 ring-2 ring-primary ring-offset-2',
            )}
          >
            <span className="text-3xl" aria-hidden="true">
              {CARE_ICONS[type]}
            </span>
            <span className="text-xs font-semibold text-foreground">{CARE_LABELS[type]}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}
