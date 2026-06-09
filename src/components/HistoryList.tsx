import { CARE_ICONS, CARE_LABELS, type CareLog } from '../types';
import { formatDateTime } from '../utils';

interface HistoryListProps {
  logs: CareLog[];
  onDelete: (id: string) => void;
}

export function HistoryList({ logs, onDelete }: HistoryListProps) {
  const recent = logs.slice(0, 20);

  if (recent.length === 0) {
    return (
      <section className="history" aria-label="履歴">
        <h2 className="section-title">履歴</h2>
        <p className="history__empty">まだ記録がありません。上のボタンからお世話を記録してみましょう。</p>
      </section>
    );
  }

  return (
    <section className="history" aria-label="履歴">
      <h2 className="section-title">履歴</h2>
      <ul className="history__list">
        {recent.map((log) => (
          <li key={log.id} className="history__item">
            <span className="history__icon" aria-hidden="true">
              {CARE_ICONS[log.type]}
            </span>
            <div className="history__body">
              <span className="history__label">
                {CARE_LABELS[log.type]}
                {log.type === 'weight' && log.value != null && (
                  <span className="history__detail"> {log.value.toFixed(2)} kg</span>
                )}
                {log.note && <span className="history__detail"> — {log.note}</span>}
              </span>
              <time className="history__time" dateTime={new Date(log.timestamp).toISOString()}>
                {formatDateTime(log.timestamp)}
              </time>
            </div>
            <button
              type="button"
              className="history__delete"
              onClick={() => onDelete(log.id)}
              aria-label={`${CARE_LABELS[log.type]}の記録を削除`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
