'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/content/industries';
import { INDUSTRY_IMAGE_FILES } from '@/lib/imageSlots';
import { ImageSlot } from '@/components/ui/ImageSlot';

export function IndustriesAccordion() {
  const [activeSlug, setActiveSlug] = useState(INDUSTRIES[0].slug);

  return (
    <section aria-labelledby="industries-heading" className="py-24 lg:py-32 bg-milk">
      <div className="container-site">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              05 · Industries Served
            </p>
            <h2 id="industries-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
              Sector-specific packaging solutions.
            </h2>
          </div>
          <Link href="/industries" className="link-underline text-sm font-bold text-accent">
            All industries &rarr;
          </Link>
        </div>

        <div className="hidden lg:flex h-[460px] gap-3 perspective-1200">
          {INDUSTRIES.map((ind, idx) => {
            const isOpen = ind.slug === activeSlug;
            const numLabel = `0${idx + 1}/06`;
            return (
              <div
                key={ind.slug}
                onMouseEnter={() => setActiveSlug(ind.slug)}
                onClick={() => setActiveSlug(ind.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveSlug(ind.slug);
                }}
                aria-expanded={isOpen}
                className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-500 cursor-pointer ${
                  isOpen
                    ? 'flex-[3.5] border-accent bg-surface p-6 shadow-xl'
                    : 'flex-[0.8] border-line bg-panel p-4 hover:border-ink/30'
                }`}
              >
                <span className="font-mono text-xs font-bold text-accent">{numLabel}</span>

                {isOpen ? (
                  <div className="grid grid-cols-12 gap-6 items-center my-auto">
                    <div
                      style={{
                        transform: 'translateZ(20px) rotateY(4deg)',
                        willChange: 'transform',
                      }}
                      className="col-span-6 overflow-hidden rounded-xl shadow-md transition-transform duration-500"
                    >
                      <ImageSlot
                        filename={INDUSTRY_IMAGE_FILES[ind.slug] || 'industry-watch.jpg'}
                        alt={ind.imageAlt}
                        width={2400}
                        height={1600}
                      />
                    </div>
                    <div className="col-span-6 space-y-3">
                      <h3 className="font-heading text-2xl font-extrabold text-ink">{ind.name}</h3>
                      <p className="text-sm leading-relaxed text-grey line-clamp-2">{ind.summary}</p>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:text-accent-hover pt-2"
                      >
                        <span>See packaging for this industry</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-1 items-center justify-center">
                    <span className="font-heading text-sm font-bold text-ink -rotate-90 whitespace-nowrap">
                      {ind.shortName}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-3 lg:hidden">
          {INDUSTRIES.map((ind, idx) => {
            const isOpen = ind.slug === activeSlug;
            return (
              <div key={ind.slug} className="rounded-2xl border border-line bg-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActiveSlug(ind.slug)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-4 text-left"
                >
                  <span className="font-heading text-base font-bold text-ink">
                    0{idx + 1}/06 · {ind.name}
                  </span>
                  <span className="font-mono text-sm font-bold text-accent">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 space-y-3">
                    <div className="overflow-hidden rounded-xl">
                      <ImageSlot
                        filename={INDUSTRY_IMAGE_FILES[ind.slug] || 'industry-watch.jpg'}
                        alt={ind.imageAlt}
                        width={2400}
                        height={1600}
                      />
                    </div>
                    <p className="text-sm text-grey">{ind.summary}</p>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent"
                    >
                      See packaging for this industry &rarr;
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
