'use client';

import { useState } from 'react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HolographicPanel } from '@/components/fx/holographic-panel';
import { getWeightTrend } from '@/lib/format';
import type { CareLog } from '@/lib/types';
import { cn } from '@/lib/utils';

interface WeightSectionProps {
  logs: CareLog[];
  onAddWeight: (kg: number) => void;
}

const TREND_CONFIG = {
  up: { icon: TrendingUp, label: '増加', className: 'text-amber-300 bg-amber-500/20 border-amber-400/40' },
  down: { icon: TrendingDown, label: '減少', className: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/40' },
  same: { icon: Minus, label: '変化なし', className: 'text-muted-foreground bg-muted/40 border-border/40' },
} as const;

export function WeightSection({ logs, onAddWeight }: WeightSectionProps) {
  const [input, setInput] = useState('');
  const weights = logs.filter((l) => l.type === 'weight' && l.value != null);
  const latest = weights[0];
  const trend = getWeightTrend(logs);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const kg = parseFloat(input);
    if (!isNaN(kg) && kg > 0 && kg < 30) {
      onAddWeight(kg);
      setInput('');
    }
  };

  const TrendIcon = trend ? TREND_CONFIG[trend].icon : null;

  return (
    <HolographicPanel glow="amber" className="gap-0 py-0" aria-label="体重記録">
      <div className="px-4 pt-4 pb-2">
        <p className="section-label mb-1">BIOMETRICS</p>
        <h2 className="font-heading text-base font-bold tracking-wide text-foreground">体重</h2>
      </div>
      <div className="space-y-4 px-4 pb-4">
        <div className="flex items-end gap-3">
          {latest ? (
            <>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-4xl font-bold tracking-tight text-foreground neon-text tabular-nums">
                  {latest.value?.toFixed(2)}
                </span>
                <span className="font-mono text-sm font-medium text-primary/70">kg</span>
              </div>
              {trend && TrendIcon && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium',
                    TREND_CONFIG[trend].className,
                  )}
                >
                  <TrendIcon className="size-3" aria-hidden="true" />
                  {TREND_CONFIG[trend].label}
                </span>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">まだ記録がありません</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="number"
            step="0.01"
            min="0.1"
            max="29.99"
            placeholder="例: 4.25"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="体重（kg）"
            className="rounded-xl border-primary/20 bg-background/50 font-mono focus-visible:ring-primary/40"
          />
          <Button
            type="submit"
            disabled={!input}
            className="shrink-0 rounded-xl px-5 shadow-[0_0_16px_oklch(0.82_0.16_85/0.25)]"
          >
            記録
          </Button>
        </form>

        {weights.length > 1 && (
          <ul className="space-y-1.5 border-t border-primary/15 pt-3">
            {weights.slice(1, 4).map((w) => (
              <li
                key={w.id}
                className="flex items-center justify-between text-xs text-muted-foreground"
              >
                <span className="font-mono font-medium text-foreground tabular-nums">
                  {w.value?.toFixed(2)} kg
                </span>
                <time dateTime={new Date(w.timestamp).toISOString()}>
                  {new Date(w.timestamp).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' })}
                </time>
              </li>
            ))}
          </ul>
        )}
      </div>
    </HolographicPanel>
  );
}
