'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImageSlot } from '@/components/ui/ImageSlot';

export function CartonFoldTransition() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const bottomFlapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (prefersReduced || !isDesktop || !wrapperRef.current || !topFlapRef.current || !bottomFlapRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        topFlapRef.current,
        { rotateX: 0 },
        {
          rotateX: 82,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        bottomFlapRef.current,
        { rotateX: 0 },
        {
          rotateX: -82,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} aria-hidden="true" className="hidden lg:block bg-milk py-10 perspective-1200 overflow-hidden">
      <div className="container-site">
        <div className="relative mx-auto max-w-4xl h-44 rounded-2xl border border-line bg-panel overflow-hidden preserve-3d shadow-inner flex flex-col justify-center items-center">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-accent">
            Precision Structural Fitment
          </p>
          <p className="text-xs text-grey mt-1">
            Duplex · Corrugated · Rigid Board · Partitions · Foam
          </p>

          <div
            ref={topFlapRef}
            style={{ transformOrigin: 'top center', willChange: 'transform' }}
            className="absolute inset-x-0 top-0 h-1/2 overflow-hidden border-b border-line bg-surface"
          >
            <ImageSlot
              filename="hero-2-corrugated.jpg"
              alt="Corrugated carton flap"
              width={2400}
              height={800}
              className="h-full opacity-90"
            />
          </div>

          <div
            ref={bottomFlapRef}
            style={{ transformOrigin: 'bottom center', willChange: 'transform' }}
            className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden border-t border-line bg-surface"
          >
            <ImageSlot
              filename="hero-1-duplex.jpg"
              alt="Duplex carton flap"
              width={2400}
              height={800}
              className="h-full opacity-90"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
