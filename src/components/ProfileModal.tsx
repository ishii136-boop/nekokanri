import { useState } from 'react';

interface ProfileModalProps {
  name: string;
  birthday?: string;
  onSave: (name: string, birthday?: string) => void;
  onClose: () => void;
}

export function ProfileModal({ name, birthday, onSave, onClose }: ProfileModalProps) {
  const [editName, setEditName] = useState(name);
  const [editBirthday, setEditBirthday] = useState(birthday ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(editName, editBirthday || undefined);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-labelledby="profile-title"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="profile-title" className="modal__title">
          うちの子の設定
        </h2>
        <form onSubmit={handleSubmit} className="modal__form">
          <label className="modal__label">
            名前
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="modal__input"
              placeholder="例: みけちゃん"
              maxLength={20}
              autoFocus
            />
          </label>
          <label className="modal__label">
            誕生日（任意）
            <input
              type="date"
              value={editBirthday}
              onChange={(e) => setEditBirthday(e.target.value)}
              className="modal__input"
            />
          </label>
          <div className="modal__actions">
            <button type="button" className="modal__btn modal__btn--cancel" onClick={onClose}>
              キャンセル
            </button>
            <button type="submit" className="modal__btn modal__btn--save">
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
