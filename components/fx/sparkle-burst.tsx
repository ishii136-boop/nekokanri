'use client';

import { cn } from '@/lib/utils';

interface SparkleBurstProps {
  active: boolean;
  className?: string;
}

const PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  angle: (i / 12) * 360,
  delay: i * 0.02,
  size: 4 + (i % 3) * 2,
}));

export function SparkleBurst({ active, className }: SparkleBurstProps) {
  if (!active) return null;

  return (
    <div className={cn('pointer-events-none absolute inset-0 z-10', className)} aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="sparkle-particle absolute left-1/2 top-1/2 rounded-full"
          style={
            {
              '--angle': `${p.angle}deg`,
              '--delay': `${p.delay}s`,
              width: p.size,
              height: p.size,
            } as React.CSSProperties
          }
        />
      ))}
      <span className="sparkle-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
