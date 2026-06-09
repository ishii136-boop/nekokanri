'use client';

import { useState } from 'react';
import { ChevronDown, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface MemoSectionProps {
  onAddMemo: (note: string) => void;
}

export function MemoSection({ onAddMemo }: MemoSectionProps) {
  const [note, setNote] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    onAddMemo(trimmed);
    setNote('');
    setOpen(false);
  };

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card className="gap-0 border-border/50 bg-card/70 py-0 shadow-none backdrop-blur-sm">
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              className="h-auto w-full justify-between rounded-2xl px-4 py-4 hover:bg-muted/40"
            />
          }
        >
          <span className="flex items-center gap-2 text-sm font-semibold">
            <PenLine className="size-4 text-primary" />
            メモを追加
          </span>
          <ChevronDown
            className={cn('size-4 text-muted-foreground transition-transform duration-200', open && 'rotate-180')}
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0 pb-4">
            <form onSubmit={handleSubmit} className="space-y-3">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="体調の変化、病院の予定など…"
                rows={3}
                maxLength={200}
                autoFocus
                className="resize-none rounded-xl border-border/60 bg-background/80"
              />
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setNote('');
                    setOpen(false);
                  }}
                >
                  キャンセル
                </Button>
                <Button type="submit" size="sm" disabled={!note.trim()}>
                  保存
                </Button>
              </div>
            </form>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
