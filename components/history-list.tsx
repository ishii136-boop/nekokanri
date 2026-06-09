'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime } from '@/lib/format';
import { CARE_ICONS, CARE_LABELS, type CareLog } from '@/lib/types';

interface HistoryListProps {
  logs: CareLog[];
  onDelete: (id: string) => void;
}

export function HistoryList({ logs, onDelete }: HistoryListProps) {
  const recent = logs.slice(0, 20);

  return (
    <Card className="gap-0 border-border/50 bg-card/70 py-0 shadow-none backdrop-blur-sm" aria-label="履歴">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold">履歴</CardTitle>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            まだ記録がありません。
            <br />
            上のボタンからお世話を記録してみましょう。
          </p>
        ) : (
          <ul className="divide-y divide-border/50">
            {recent.map((log) => (
              <li key={log.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/60 text-base"
                  aria-hidden="true"
                >
                  {CARE_ICONS[log.type]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {CARE_LABELS[log.type]}
                    {log.type === 'weight' && log.value != null && (
                      <span className="ml-1 tabular-nums text-muted-foreground">
                        {log.value.toFixed(2)} kg
                      </span>
                    )}
                    {log.note && (
                      <span className="ml-1 font-normal text-muted-foreground">— {log.note}</span>
                    )}
                  </p>
                  <time
                    className="text-xs text-muted-foreground"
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
                  className="shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
