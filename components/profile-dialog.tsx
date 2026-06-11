'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface ProfileDialogProps {
  open: boolean;
  name: string;
  birthday?: string;
  onSave: (name: string, birthday?: string) => void;
  onOpenChange: (open: boolean) => void;
}

export function ProfileDialog({ open, name, birthday, onSave, onOpenChange }: ProfileDialogProps) {
  const [editName, setEditName] = useState(name);
  const [editBirthday, setEditBirthday] = useState(birthday ?? '');

  useEffect(() => {
    if (open) {
      setEditName(name);
      setEditBirthday(birthday ?? '');
    }
  }, [open, name, birthday]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editName, editBirthday || undefined);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="holo-panel holo-glow-cyan rounded-2xl border-primary/30 sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-heading tracking-wide neon-text">うちの子の設定</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cat-name">名前</Label>
            <Input
              id="cat-name"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="例: みけちゃん"
              maxLength={20}
              autoFocus
              className="rounded-xl border-primary/20 bg-background/60"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cat-birthday">誕生日（任意）</Label>
            <Input
              id="cat-birthday"
              type="date"
              value={editBirthday}
              onChange={(e) => setEditBirthday(e.target.value)}
              className="rounded-xl border-primary/20 bg-background/60"
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              キャンセル
            </Button>
            <Button type="submit">保存</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
