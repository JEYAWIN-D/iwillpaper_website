'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImageSlot } from '@/components/ui/ImageSlot';

const ORDER_STEPS = [
  {
    num: '01',
    title: 'Brief and Dieline',
    filename: 'process-diecut.jpg',
    alt: 'Die-cutting and creasing of cardboard sheets',
    bullets: [
      'Review product dimensions, unit weight, and transit method',
      'Select duplex GSM, corrugated ply, or rigid board core',
      'Prepare CAD cut-and-crease dieline',
    ],
    timeline: 'Typical timeline: to be confirmed',
  },
  {
    num: '02',
    title: 'Sampling',
    filename: 'product-duplex.jpg',
    alt: 'Printed duplex box studio sample',
    bullets: [
      'Produce white structural dummy for physical fitment check',
      'Verify insert cavity or partition cell clearance',
      'Confirm artwork bleed, colours, and barcode placement',
    ],
    timeline: 'Typical timeline: to be confirmed',
  },
  {
    num: '03',
    title: 'Production',
    filename: 'process-printing.jpg',
    alt: 'Offset printing press close-up with colour sheets',
    bullets: [
      'Multi-colour offset printing on calibrated presses',
      'Lamination, hot foil stamping, or UV coating',
      'Precision die-cutting, creasing, and pasting',
    ],
    timeline: 'Typical timeline: to be confirmed',
  },
  {
    num: '04',
    title: 'Packing and Dispatch',
    filename: 'why-4.jpg',
    alt: 'Cartons being packed for dispatch',
    bullets: [
      'Batch inspection for dimensions and fold quality',
      'Strapped, moisture-protected bundling',
      'Scheduled delivery across Hosur SIPCOT & South India',
    ],
    timeline: 'Typical timeline: to be confirmed',
  },
];

export function ProcessSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (prefersReduced || !isDesktop || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1500',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(ORDER_STEPS.length - 1, Math.floor(self.progress * ORDER_STEPS.length));
          setActiveIdx(idx);
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef}>
      <section
        ref={sectionRef}
        aria-labelledby="process-heading"
        className="bg-ink text-white py-24 lg:py-28 perspective-1200"
      >
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                02 · Order Process
              </p>
              <h2 id="process-heading" className="mt-1 font-heading text-3xl font-extrabold text-white sm:text-5xl">
                From brief to scheduled dispatch.
              </h2>
            </div>
            <div className="hidden lg:flex gap-2">
              {ORDER_STEPS.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                    idx === activeIdx
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/70 hover:text-white'
                  }`}
                >
                  {s.num}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-12 gap-10 items-center">
            <div className="col-span-6 relative h-[380px] preserve-3d">
              {ORDER_STEPS.map((step, idx) => {
                const offset = idx - activeIdx;
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={step.num}
                    style={{
                      transform: isActive
                        ? 'translateZ(0px) rotateX(0deg)'
                        : offset < 0
                          ? 'translateZ(-100px) translateY(-24px) rotateX(10deg)'
                          : `translateZ(${-offset * 45}px) translateY(${offset * 18}px) rotateX(-6deg)`,
                      opacity: isActive ? 1 : offset < 0 ? 0 : 0.45,
                      zIndex: ORDER_STEPS.length - Math.abs(offset),
                      willChange: 'transform, opacity',
                    }}
                    className="absolute inset-0 overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl transition-all duration-500"
                  >
                    <ImageSlot
                      filename={step.filename}
                      alt={step.alt}
                      width={2400}
                      height={1600}
                      className="h-full rounded-xl"
                    />
                  </div>
                );
              })}
            </div>

            <div className="col-span-6 space-y-6">
              <span className="font-mono text-5xl font-extrabold text-accent">
                {ORDER_STEPS[activeIdx].num}
              </span>
              <h3 className="font-heading text-3xl font-bold text-white">
                {ORDER_STEPS[activeIdx].title}
              </h3>
              <ul className="space-y-3 text-base text-white/80">
                {ORDER_STEPS[activeIdx].bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/75">
                {ORDER_STEPS[activeIdx].timeline}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:hidden">
            {ORDER_STEPS.map((step) => (
              <div key={step.num} className="rounded-2xl border border-white/15 bg-white/5 p-6 space-y-3">
                <span className="font-mono text-sm font-bold text-accent">{step.num}</span>
                <h3 className="font-heading text-xl font-bold text-white">{step.title}</h3>
                <ul className="space-y-2 text-sm text-white/80">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-[11px] text-white/60">{step.timeline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
