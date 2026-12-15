import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { GlassCard } from '@/components/ui/GlassCard';
import { Scroll3DEntry } from '@/components/motion/Scroll3D';

const CASES = [
  {
    title: 'Watch & Luxury Packaging',
    filename: 'industry-watch.jpg',
    alt: 'Luxury watch in a premium rigid presentation box',
    href: '/industries/watch',
    challenge: 'Delicate dials and mineral crystals need zero-play cradling and crisp presentation.',
    solution: 'Hand-made rigid board boxes paired with die-punched foam cavities and foil branding.',
    result: 'Protected retail presentation from assembly line to boutique counter.',
  },
  {
    title: 'Automotive Parts Packaging',
    filename: 'industry-automotive.jpg',
    alt: 'Automotive spare parts packed in corrugated box with partitions',
    href: '/industries/automotive',
    challenge: 'Heavy machined components risk thread damage and corner crush on stacked pallets.',
    solution: 'Multi-ply corrugated master cartons with interlocking slotted corrugated partitions.',
    result: 'Eliminates part-to-part abrasion across Hosur–Bengaluru–Chennai transit.',
  },
  {
    title: 'Pharma Mono-Cartons',
    filename: 'industry-pharma.jpg',
    alt: 'Pharmaceutical cartons arranged on a clean shelf',
    href: '/industries/pharmaceuticals',
    challenge: 'Small-point dosage panels and barcodes must remain legible on fast cartoning lines.',
    solution: 'Multi-colour offset printed duplex cartons with clean creasing and protective coatings.',
    result: 'Consistent colour fidelity and smooth automated or manual packing.',
  },
];

export function PackagingShowcase() {
  return (
    <section aria-labelledby="showcase-heading" className="py-24 lg:py-32 bg-milk">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              03 · Packaging We Make
            </p>
            <h2 id="showcase-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
              Built around real transit &amp; retail demands.
            </h2>
          </div>
          <Link href="/industries" className="link-underline text-sm font-bold text-accent">
            See all sectors &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CASES.map((item) => (
            <Scroll3DEntry key={item.title} mode="entry">
              <Link href={item.href} className="group block h-full">
                <GlassCard className="h-full p-5 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl">
                      <ImageSlot
                        filename={item.filename}
                        alt={item.alt}
                        width={2400}
                        height={1600}
                      />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <dl className="space-y-2 text-xs leading-relaxed text-grey">
                      <div>
                        <dt className="font-bold uppercase tracking-wider text-ink">Challenge:</dt>
                        <dd>{item.challenge}</dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-wider text-ink">Solution:</dt>
                        <dd>{item.solution}</dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-wider text-ink">Outcome:</dt>
                        <dd>{item.result}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-bold text-accent">
                    <span>Explore sector</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            </Scroll3DEntry>
          ))}
        </div>
      </div>
    </section>
  );
}

