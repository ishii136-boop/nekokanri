'use client';

import { useState } from 'react';
import { ChevronDown, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Textarea } from '@/components/ui/textarea';
import { HolographicPanel } from '@/components/fx/holographic-panel';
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
      <HolographicPanel glow="magenta" className="gap-0 py-0">
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              className="h-auto w-full justify-between rounded-3xl px-4 py-4 hover:bg-primary/5"
            />
          }
        >
          <span className="flex items-center gap-2">
            <PenLine className="size-4 text-accent" />
            <span className="font-heading text-sm font-semibold tracking-wide">メモを追加</span>
          </span>
          <ChevronDown
            className={cn('size-4 text-primary/70 transition-transform duration-200', open && 'rotate-180')}
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="px-4 pt-0 pb-4">
            <form onSubmit={handleSubmit} className="space-y-3">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="体調の変化、病院の予定など…"
                rows={3}
                maxLength={200}
                autoFocus
                className="resize-none rounded-xl border-primary/20 bg-background/50 focus-visible:ring-primary/40"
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
                <Button
                  type="submit"
                  size="sm"
                  disabled={!note.trim()}
                  className="shadow-[0_0_16px_oklch(0.78_0.17_195/0.3)]"
                >
                  保存
                </Button>
              </div>
            </form>
          </div>
        </CollapsibleContent>
      </HolographicPanel>
    </Collapsible>
  );
}
