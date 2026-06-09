import { useState } from 'react';

interface MemoSectionProps {
  onAddMemo: (note: string) => void;
}

export function MemoSection({ onAddMemo }: MemoSectionProps) {
  const [note, setNote] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    onAddMemo(trimmed);
    setNote('');
    setExpanded(false);
  };

  if (!expanded) {
    return (
      <button type="button" className="memo-toggle" onClick={() => setExpanded(true)}>
        📝 メモを追加
      </button>
    );
  }

  return (
    <form className="memo-form" onSubmit={handleSubmit}>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="体調の変化、病院の予定など…"
        className="memo-form__input"
        rows={2}
        autoFocus
        maxLength={200}
      />
      <div className="memo-form__actions">
        <button
          type="button"
          className="memo-form__cancel"
          onClick={() => {
            setNote('');
            setExpanded(false);
          }}
        >
          キャンセル
        </button>
        <button type="submit" className="memo-form__submit" disabled={!note.trim()}>
          保存
        </button>
      </div>
    </form>
  );
}
