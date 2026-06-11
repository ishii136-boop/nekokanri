'use client';

import { cn } from '@/lib/utils';

interface HolographicPanelProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'cyan' | 'magenta' | 'amber' | 'emerald' | 'none';
  corners?: boolean;
}

const GLOW_STYLES = {
  cyan: 'holo-glow-cyan',
  magenta: 'holo-glow-magenta',
  amber: 'holo-glow-amber',
  emerald: 'holo-glow-emerald',
  none: '',
} as const;

export function HolographicPanel({
  children,
  className,
  glow = 'cyan',
  corners = false,
}: HolographicPanelProps) {
  return (
    <div
      className={cn(
        'holo-panel relative overflow-hidden rounded-3xl',
        GLOW_STYLES[glow],
        corners && 'holo-corners',
        className,
      )}
    >
      <div className="holo-shimmer pointer-events-none absolute inset-0" aria-hidden="true" />
      {children}
    </div>
  );
}
