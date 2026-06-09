'use client';

import { Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getGreeting } from '@/lib/format';
import { cn } from '@/lib/utils';

interface AppHeaderProps {
  name: string;
  onOpenSettings: () => void;
  className?: string;
}

export function AppHeader({ name, onOpenSettings, className }: AppHeaderProps) {
  return (
    <header
      className={cn(
        'relative overflow-hidden rounded-3xl border border-white/60 bg-card/70 p-5 shadow-[0_8px_32px_-8px_rgba(61,44,41,0.12)] backdrop-blur-xl',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -top-8 -right-8 size-28 rounded-full bg-primary/10 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-4">
        <div
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-2xl shadow-inner"
          aria-hidden="true"
        >
          🐾
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted-foreground">{getGreeting()}</p>
          <h1 className="truncate text-2xl font-bold tracking-tight text-foreground">{name}</h1>
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={onOpenSettings}
          aria-label="設定"
          className="size-10 shrink-0 rounded-xl border-border/60 bg-background/60 backdrop-blur-sm"
        >
          <Settings2 className="size-4" />
        </Button>
      </div>
    </header>
  );
}
