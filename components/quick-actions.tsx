'use client';

import { Button } from '@/components/ui/button';
import { SparkleBurst } from '@/components/fx/sparkle-burst';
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
        <div>
          <p className="section-label mb-0.5">QUICK LOG</p>
          <h2 className="font-heading text-base font-bold tracking-wide text-foreground neon-text">
            ワンタップ記録
          </h2>
        </div>
        <p className="font-mono text-[0.65rem] text-primary/70">TAP ▸ RECORD</p>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {QUICK_CARE_TYPES.map((type) => (
          <Button
            key={type}
            type="button"
            variant="ghost"
            onClick={() => onLog(type)}
            className={cn(
              'cyber-btn-glow relative h-auto flex-col gap-2 rounded-2xl border bg-gradient-to-br py-5 backdrop-blur-sm transition-all duration-200 hover:scale-[1.04] active:scale-95',
              CARE_ACCENTS[type],
              justLogged === type && 'scale-95 ring-2 ring-primary ring-offset-2 ring-offset-background log-pop',
            )}
          >
            <SparkleBurst active={justLogged === type} />
            <span className={cn('relative z-10 text-3xl', justLogged === type && 'log-pop')} aria-hidden="true">
              {CARE_ICONS[type]}
            </span>
            <span className="relative z-10 font-heading text-xs font-semibold tracking-wide text-foreground">
              {CARE_LABELS[type]}
            </span>
          </Button>
        ))}
      </div>
    </section>
  );
}
