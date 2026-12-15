'use client';

import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  interactive?: boolean;
  dark?: boolean;
  className?: string;
}

export function GlassCard({
  children,
  interactive = true,
  dark = false,
  className = '',
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || !interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }

  if (dark) {
    return (
      <div
        ref={ref}
        onPointerMove={handlePointerMove}
        className={`rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-300 ${
          interactive ? 'hover:-translate-y-2 hover:border-accent/60' : ''
        } ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`${interactive ? 'glass-card' : 'rounded-2xl border border-line bg-surface shadow-sm'} ${className}`}
    >
      {children}
    </div>
  );
}
