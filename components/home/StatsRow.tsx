'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/content/site.config';

function CountUp({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setVal(target);
      return;
    }
    if (!isInView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 900, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
    </span>
  );
}

export function StatsRow() {
  const yearsInBusiness = new Date().getFullYear() - siteConfig.company.establishedYear;

  const stats = [
    { value: yearsInBusiness, label: 'Years in Business', sub: 'Established February 2002' },
    { value: 11, label: 'Products', sub: 'Duplex, corrugated, rigid, bags & print' },
    { value: 6, label: 'Industries', sub: 'Watch, automotive, textile, pharma, electrical & food' },
    { value: 5, label: 'Finishing Options', sub: 'Offset, lamination, pasting, foiling & UV' },
  ];

  return (
    <section aria-label="Company statistics" className="py-16 bg-panel border-b border-line">
      <div className="container-site grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, idx) => (
          <div key={s.label} className={`${idx > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} space-y-1`}>
            <p className="font-heading text-4xl font-extrabold text-accent sm:text-5xl">
              <CountUp target={s.value} />
            </p>
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-ink">
              {s.label}
            </p>
            <p className="text-xs text-grey">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

