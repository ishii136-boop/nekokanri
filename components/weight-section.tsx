'use client';

import { useState } from 'react';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getWeightTrend } from '@/lib/format';
import type { CareLog } from '@/lib/types';
import { cn } from '@/lib/utils';

interface WeightSectionProps {
  logs: CareLog[];
  onAddWeight: (kg: number) => void;
}

const TREND_CONFIG = {
  up: { icon: TrendingUp, label: '増加', className: 'text-amber-600 bg-amber-50' },
  down: { icon: TrendingDown, label: '減少', className: 'text-emerald-600 bg-emerald-50' },
  same: { icon: Minus, label: '変化なし', className: 'text-muted-foreground bg-muted' },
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
    <Card className="gap-0 border-border/50 bg-card/70 py-0 shadow-none backdrop-blur-sm" aria-label="体重記録">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold">体重</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-end gap-3">
          {latest ? (
            <>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight tabular-nums">
                  {latest.value?.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-muted-foreground">kg</span>
              </div>
              {trend && TrendIcon && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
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
            className="rounded-xl border-border/60 bg-background/80"
          />
          <Button type="submit" disabled={!input} className="shrink-0 rounded-xl px-5">
            記録
          </Button>
        </form>

        {weights.length > 1 && (
          <ul className="space-y-1.5 border-t border-border/50 pt-3">
            {weights.slice(1, 4).map((w) => (
              <li
                key={w.id}
                className="flex items-center justify-between text-xs text-muted-foreground"
              >
                <span className="font-medium tabular-nums text-foreground">{w.value?.toFixed(2)} kg</span>
                <time dateTime={new Date(w.timestamp).toISOString()}>
                  {new Date(w.timestamp).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' })}
                </time>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
