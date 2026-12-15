'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { MagneticButton } from '@/components/ui/MagneticButton';

const HERO_PANELS = [
  {
    num: '01',
    shortLabel: 'Custom box manufacturing',
    headline: 'Printed duplex boxes that sell your product',
    support:
      'Multi-colour offset cartons engineered for crisp shelf presence, barcode accuracy, and clean folding.',
    filename: 'hero-1-duplex.jpg',
    alt: 'Stack of printed duplex boxes with matte lamination and foil detail on a light wooden table',
    href: '/products/printed-duplex-boxes',
  },
  {
    num: '02',
    shortLabel: 'Corrugated and duplex range',
    headline: 'Corrugated packaging built to protect',
    support:
      '3-ply, 5-ply, and 7-ply kraft shippers with interlocking partitions for automotive and industrial transit.',
    filename: 'hero-2-corrugated.jpg',
    alt: 'Tall stacks of brown corrugated boxes in a bright clean warehouse with visible flute edges',
    href: '/products/corrugated-boxes',
  },
  {
    num: '03',
    shortLabel: 'Printing and finishing under one roof',
    headline: 'Rigid and hand-made boxes with a premium finish',
    support:
      'Hand-wrapped rigid board boxes, hot foil stamping, spot UV, and die-punched foam fitments.',
    filename: 'hero-3-rigid.jpg',
    alt: 'Open hand-made rigid box with lid, tissue, and a premium product inside',
    href: '/products/hand-made-board-boxes',
  },
];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const active = HERO_PANELS[activeIdx];

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * -8 });
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden bg-milk py-12 lg:py-16 perspective-1200"
    >
      <div className="container-site w-full">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          {/* Left Content + Numbered 01/02/03 Selector */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>Hosur SIPCOT · Est. February 2002</span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] leading-[1.06]"
            >
              {active.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-grey max-w-xl">
              {active.support}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MagneticButton href="/contact#quote-form" variant="accent">
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="/products" variant="outline">
                <span>View Products</span>
              </MagneticButton>
              <Link
                href={active.href}
                className="link-underline text-sm font-semibold text-accent ml-1"
              >
                Learn more &rarr;
              </Link>
            </div>

            {/* Numbered Selector 01 / 02 / 03 */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {HERO_PANELS.map((panel, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={panel.num}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-xl border p-3.5 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-accent bg-surface shadow-md'
                        : 'border-line bg-panel/70 hover:border-ink/30'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold text-accent">
                      {panel.num}
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-ink leading-snug">
                      {panel.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Layered Photo Frame with 3D Depth Parallax & Ken Burns */}
          <div className="lg:col-span-6">
            <div
              className="relative preserve-3d transition-transform duration-300 ease-out"
              style={{
                transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                willChange: 'transform',
              }}
            >
              <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl">
                <div className="overflow-hidden rounded-xl animate-ken-burns">
                  <ImageSlot
                    filename={active.filename}
                    alt={active.alt}
                    width={3840}
                    height={2160}
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Mid-layer floating detail badge */}
              <div
                style={{ transform: 'translateZ(36px)' }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-xl border border-line bg-surface/90 backdrop-blur-md px-5 py-3 shadow-lg"
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent">
                  Panel {active.num} / 03
                </p>
                <p className="font-heading text-sm font-bold text-ink">{active.shortLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
