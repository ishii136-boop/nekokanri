'use client';

import { Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HolographicPanel } from '@/components/fx/holographic-panel';
import { getGreeting } from '@/lib/format';
import { cn } from '@/lib/utils';

interface AppHeaderProps {
  name: string;
  onOpenSettings: () => void;
  className?: string;
}

export function AppHeader({ name, onOpenSettings, className }: AppHeaderProps) {
  return (
    <HolographicPanel glow="cyan" corners className={cn('p-5', className)}>
      <header className="relative">
        <p className="section-label mb-1">NEKO COMMAND CENTER</p>
        <div className="flex items-center gap-4">
          <div
            className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 text-2xl shadow-[0_0_20px_oklch(0.78_0.17_195/0.35)]"
            aria-hidden="true"
          >
            <span className="log-pop">🐾</span>
            <span className="absolute -top-0.5 -right-0.5 size-2 animate-pulse rounded-full bg-primary shadow-[0_0_8px_oklch(0.78_0.17_195)]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-muted-foreground">{getGreeting()}</p>
            <h1 className="font-heading glitch-title truncate text-2xl font-bold tracking-wide text-foreground neon-text">
              {name}
            </h1>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={onOpenSettings}
            aria-label="設定"
            className="size-10 shrink-0 rounded-xl border-primary/30 bg-background/40 backdrop-blur-sm hover:border-primary/60 hover:shadow-[0_0_16px_oklch(0.78_0.17_195/0.3)]"
          >
            <Settings2 className="size-4 text-primary" />
          </Button>
        </div>
      </header>
    </HolographicPanel>
  );
}
