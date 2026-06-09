import { CARE_ICONS, CARE_LABELS, type CareType } from '../types';
import { formatElapsed } from '../utils';

interface StatusCardProps {
  type: CareType;
  lastTimestamp?: number;
  todayCount: number;
}

export function StatusCard({ type, lastTimestamp, todayCount }: StatusCardProps) {
  const doneToday = todayCount > 0;

  return (
    <div className={`status-card ${doneToday ? 'status-card--done' : 'status-card--pending'}`}>
      <span className="status-card__icon" aria-hidden="true">
        {CARE_ICONS[type]}
      </span>
      <div className="status-card__body">
        <span className="status-card__label">{CARE_LABELS[type]}</span>
        {lastTimestamp ? (
          <span className="status-card__time">{formatElapsed(lastTimestamp)}</span>
        ) : (
          <span className="status-card__time status-card__time--none">まだ記録なし</span>
        )}
      </div>
      {doneToday && (
        <span className="status-card__badge" aria-label={`今日${todayCount}回`}>
          {todayCount}
        </span>
      )}
    </div>
  );
}
