import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { siteConfig } from '@/content/site.config';

const ORDER_MODES = [
  {
    num: '01',
    title: 'Standard Sizes',
    bestFor: 'Regular RSC corrugated shippers and common retail carton footprints.',
    note: siteConfig.placeholders.moqStandard,
  },
  {
    num: '02',
    title: 'Custom Size & Print',
    bestFor: 'Bespoke dielines, Pantone brand printing, foil stamping, and spot UV finishes.',
    note: siteConfig.placeholders.leadTime,
  },
  {
    num: '03',
    title: 'Sample First',
    bestFor: 'New product launches needing white structural dummies or foam cavity fitment checks.',
    note: siteConfig.placeholders.leadTime,
  },
  {
    num: '04',
    title: 'Repeat Orders',
    bestFor: 'Scheduled monthly dispatches to Hosur SIPCOT, Bengaluru, Krishnagiri, and Chennai.',
    note: 'Schedule-aligned production runs',
  },
];

export function WaysToOrder() {
  return (
    <section aria-labelledby="ways-heading" className="py-24 lg:py-32 bg-surface border-y border-line">
      <div className="container-site">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            06 · Ways to Order
          </p>
          <h2 id="ways-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Flexible ordering built around your supply chain.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ORDER_MODES.map((mode) => (
            <GlassCard key={mode.num} className="p-6 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-accent">{mode.num}</span>
                <h3 className="font-heading text-xl font-bold text-ink">{mode.title}</h3>
                <p className="text-xs leading-relaxed text-grey">
                  <strong className="text-ink">Best for:</strong> {mode.bestFor}
                </p>
                <p className="rounded-lg bg-panel px-3 py-2 font-mono text-[11px] text-grey">
                  {mode.note}
                </p>
              </div>
              <Link
                href="/contact#quote-form"
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-accent-hover"
              >
                <span>Request a quote</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

