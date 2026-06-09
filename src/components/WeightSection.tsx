import { useState } from 'react';
import type { CareLog } from '../types';
import { getWeightTrend } from '../utils';

interface WeightSectionProps {
  logs: CareLog[];
  onAddWeight: (kg: number) => void;
}

export function WeightSection({ logs, onAddWeight }: WeightSectionProps) {
  const [input, setInput] = useState('');
  const weights = logs.filter((l) => l.type === 'weight' && l.value != null);
  const latest = weights[0];
  const trend = getWeightTrend(logs);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const kg = parseFloat(input);
    if (!isNaN(kg) && kg > 0 && kg < 30) {
      onAddWeight(kg);
      setInput('');
    }
  };

  return (
    <section className="weight-section" aria-label="体重記録">
      <h2 className="section-title">体重</h2>
      <div className="weight-section__current">
        {latest ? (
          <>
            <span className="weight-section__value">{latest.value?.toFixed(2)}</span>
            <span className="weight-section__unit">kg</span>
            {trend && (
              <span className={`weight-section__trend weight-section__trend--${trend}`} aria-hidden="true">
                {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
              </span>
            )}
          </>
        ) : (
          <span className="weight-section__empty">まだ記録がありません</span>
        )}
      </div>
      <form className="weight-section__form" onSubmit={handleSubmit}>
        <input
          type="number"
          step="0.01"
          min="0.1"
          max="29.99"
          placeholder="例: 4.25"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="weight-section__input"
          aria-label="体重（kg）"
        />
        <button type="submit" className="weight-section__submit" disabled={!input}>
          記録
        </button>
      </form>
      {weights.length > 1 && (
        <ul className="weight-section__history">
          {weights.slice(1, 4).map((w) => (
            <li key={w.id}>
              {w.value?.toFixed(2)} kg
              <time dateTime={new Date(w.timestamp).toISOString()}>
                {new Date(w.timestamp).toLocaleDateString('ja-JP', { month: 'short', day: 'numeric' })}
              </time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
