'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface Scroll3DEntryProps {
  children: ReactNode;
  className?: string;
  mode?: 'entry' | 'story' | 'flip';
  delay?: number;
}

export function Scroll3DEntry({
  children,
  className = '',
  mode = 'entry',
  delay = 0,
}: Scroll3DEntryProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (prefersReduced || !isDesktop || !ref.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;

    const fromVars =
      mode === 'story'
        ? { rotateY: -8, opacity: 0.75 }
        : mode === 'flip'
          ? { rotateY: 35, opacity: 0 }
          : { rotateX: 14, z: -120, opacity: 0 };

    const toVars =
      mode === 'story'
        ? { rotateY: 0, opacity: 1, ease: 'none' }
        : mode === 'flip'
          ? { rotateY: 0, opacity: 1, duration: 0.7, delay, ease: 'power3.out' }
          : { rotateX: 0, z: 0, opacity: 1, ease: 'none' };

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        ...toVars,
        scrollTrigger:
          mode === 'flip'
            ? { trigger: el, start: 'top 85%', once: true }
            : { trigger: el, start: 'top 90%', end: 'top 45%', scrub: 0.6 },
      });
    }, ref);

    return () => ctx.revert();
  }, [mode, delay]);

  return (
    <div className="perspective-1200">
      <div
        ref={ref}
        style={{ willChange: 'transform, opacity' }}
        className={`preserve-3d ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
