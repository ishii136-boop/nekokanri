'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HolographicPanel } from '@/components/fx/holographic-panel';
import { formatDateTime } from '@/lib/format';
import { CARE_ICONS, CARE_LABELS, type CareLog } from '@/lib/types';

interface HistoryListProps {
  logs: CareLog[];
  onDelete: (id: string) => void;
}

export function HistoryList({ logs, onDelete }: HistoryListProps) {
  const recent = logs.slice(0, 20);

  return (
    <HolographicPanel glow="cyan" className="gap-0 py-0" aria-label="履歴">
      <div className="px-4 pt-4 pb-2">
        <p className="section-label mb-1">DATA LOG</p>
        <h2 className="font-heading text-base font-bold tracking-wide text-foreground">履歴</h2>
      </div>
      <div className="px-4 pb-4">
        {recent.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            まだ記録がありません。
            <br />
            上のボタンからお世話を記録してみましょう。
          </p>
        ) : (
          <ul className="divide-y divide-primary/10">
            {recent.map((log) => (
              <li key={log.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-base shadow-[0_0_10px_oklch(0.78_0.17_195/0.15)]"
                  aria-hidden="true"
                >
                  {CARE_ICONS[log.type]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {CARE_LABELS[log.type]}
                    {log.type === 'weight' && log.value != null && (
                      <span className="ml-1 font-mono tabular-nums text-primary/80">
                        {log.value.toFixed(2)} kg
                      </span>
                    )}
                    {log.note && (
                      <span className="ml-1 font-normal text-muted-foreground">— {log.note}</span>
                    )}
                  </p>
                  <time
                    className="font-mono text-xs text-muted-foreground"
                    dateTime={new Date(log.timestamp).toISOString()}
                  >
                    {formatDateTime(log.timestamp)}
                  </time>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onDelete(log.id)}
                  aria-label={`${CARE_LABELS[log.type]}の記録を削除`}
                  className="shrink-0 text-muted-foreground hover:text-destructive hover:shadow-[0_0_12px_oklch(0.65_0.22_25/0.3)]"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </HolographicPanel>
  );
}
