'use client';

import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import Link from 'next/link';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'accent' | 'ink' | 'outline' | 'outline-dark';
  className?: string;
  children: ReactNode;
  disabled?: boolean;
}

const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  accent:
    'bg-accent text-white hover:bg-accent-hover border border-accent shadow-[0_10px_24px_-8px_rgba(232,89,12,0.45)]',
  ink:
    'bg-ink text-white hover:bg-ink/90 border border-ink',
  outline:
    'bg-surface text-ink border border-line hover:border-accent hover:text-accent',
  'outline-dark':
    'bg-white/10 text-white border border-white/25 hover:border-accent hover:bg-white/15',
};

export function MagneticButton({
  href,
  onClick,
  type = 'button',
  variant = 'accent',
  className = '',
  children,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setOffset({ x: relX, y: relY });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const baseStyles =
    'group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none';

  const combinedClass = `${baseStyles} ${variantClasses[variant]} ${className}`;

  const content = href ? (
    <Link href={href} className={combinedClass}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClass}>
      {children}
    </button>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none',
      }}
      className="inline-block"
    >
      {content}
    </div>
  );
}
