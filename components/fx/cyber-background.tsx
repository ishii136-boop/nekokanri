'use client';

export function CyberBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="cyber-grid absolute inset-0" />
      <div className="cyber-aurora cyber-aurora-1" />
      <div className="cyber-aurora cyber-aurora-2" />
      <div className="cyber-aurora cyber-aurora-3" />
      <div className="cyber-scanline absolute inset-0" />
      <div className="cyber-noise absolute inset-0 opacity-[0.35]" />
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="cyber-particle"
          style={{
            left: `${(i * 17 + 7) % 100}%`,
            top: `${(i * 23 + 11) % 100}%`,
            animationDelay: `${(i * 0.7) % 5}s`,
            animationDuration: `${3 + (i % 4)}s`,
          }}
        />
      ))}
    </div>
  );
}
