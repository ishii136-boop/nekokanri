import { useCallback, useEffect, useState } from 'react';
import { HistoryList } from './components/HistoryList';
import { MemoSection } from './components/MemoSection';
import { ProfileModal } from './components/ProfileModal';
import { QuickActions } from './components/QuickActions';
import { StatusCard } from './components/StatusCard';
import { WeightSection } from './components/WeightSection';
import { addLog, deleteLog, loadData, updateProfile } from './storage';
import type { AppData, CareType } from './types';
import { getLastLog, getTodayLogs } from './utils';
import './index.css';

const STATUS_TYPES: CareType[] = ['food', 'water', 'litter'];

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 11) return 'おはよう';
  if (h < 17) return 'こんにちは';
  return 'こんばんは';
}

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData());
  const [showProfile, setShowProfile] = useState(false);
  const [justLogged, setJustLogged] = useState<CareType | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  }, []);

  const handleLog = useCallback(
    (type: CareType, extras?: { note?: string; value?: number }) => {
      setData((prev) => addLog(prev, type, extras));
      if (type !== 'memo' && type !== 'weight') {
        setJustLogged(type);
        setTimeout(() => setJustLogged(null), 600);
      }
      showToast('記録しました 🐾');
    },
    [showToast],
  );

  const handleDelete = useCallback((id: string) => {
    setData((prev) => deleteLog(prev, id));
  }, []);

  const handleSaveProfile = useCallback((name: string, birthday?: string) => {
    setData((prev) => updateProfile(prev, name, birthday));
    showToast('設定を保存しました');
  }, [showToast]);

  useEffect(() => {
    document.title = `${data.profile.name} — ねこかんり`;
  }, [data.profile.name]);

  const allDoneToday = STATUS_TYPES.every((t) => getTodayLogs(data.logs, t).length > 0);

  return (
    <div className="app">
      <header className="header">
        <div className="header__paw" aria-hidden="true">
          🐾
        </div>
        <div className="header__text">
          <p className="header__greeting">{getGreeting()}</p>
          <h1 className="header__name">{data.profile.name}</h1>
        </div>
        <button
          type="button"
          className="header__settings"
          onClick={() => setShowProfile(true)}
          aria-label="設定"
        >
          ⚙️
        </button>
      </header>

      {allDoneToday && (
        <div className="banner banner--success" role="status">
          今日のお世話、すべて記録済みです ✨
        </div>
      )}

      <section className="status-grid" aria-label="今日のお世話状況">
        {STATUS_TYPES.map((type) => (
          <StatusCard
            key={type}
            type={type}
            lastTimestamp={getLastLog(data.logs, type)?.timestamp}
            todayCount={getTodayLogs(data.logs, type).length}
          />
        ))}
      </section>

      <QuickActions onLog={handleLog} justLogged={justLogged} />

      <MemoSection onAddMemo={(note) => handleLog('memo', { note })} />

      <WeightSection logs={data.logs} onAddWeight={(kg) => handleLog('weight', { value: kg })} />

      <HistoryList logs={data.logs} onDelete={handleDelete} />

      <footer className="footer">
        <p>データはこの端末にだけ保存されます</p>
      </footer>

      {showProfile && (
        <ProfileModal
          name={data.profile.name}
          birthday={data.profile.birthday}
          onSave={handleSaveProfile}
          onClose={() => setShowProfile(false)}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
