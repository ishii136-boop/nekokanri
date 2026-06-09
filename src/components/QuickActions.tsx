import { CARE_ICONS, CARE_LABELS, type CareType } from '../types';

const QUICK_TYPES: CareType[] = ['food', 'water', 'litter'];

interface QuickActionsProps {
  onLog: (type: CareType) => void;
  justLogged?: CareType | null;
}

export function QuickActions({ onLog, justLogged }: QuickActionsProps) {
  return (
    <section className="quick-actions" aria-label="お世話を記録">
      <h2 className="section-title">ワンタップ記録</h2>
      <div className="quick-actions__grid">
        {QUICK_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            className={`quick-btn quick-btn--${type} ${justLogged === type ? 'quick-btn--flash' : ''}`}
            onClick={() => onLog(type)}
          >
            <span className="quick-btn__icon" aria-hidden="true">
              {CARE_ICONS[type]}
            </span>
            <span className="quick-btn__label">{CARE_LABELS[type]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
