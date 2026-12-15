import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/content/industries';
import { INDUSTRY_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';

export const metadata = buildPageMetadata({
  title: 'Industries Served | Automotive, Watch, Pharma & Food Hosur',
  description:
    'Sector-specific corrugated, duplex, and rigid packaging for watch, automotive, textile, pharmaceutical, electrical, and food & dairy brands.',
  path: '/industries',
});

export default function IndustriesOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title="Sector-tailored packaging across seven industries."
        description="From Hosur SIPCOT automotive assembly lines to horology boutiques and pharmaceutical clean-rooms, we match board strength, print clarity, and protective inserts to your sector."
        breadcrumbs={[{ name: 'Industries', path: '/industries' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group block h-full">
              <GlassCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="mb-5 overflow-hidden rounded-xl">
                    <ImageSlot
                      filename={INDUSTRY_IMAGE_FILES[ind.slug] || 'industry-watch.jpg'}
                      alt={ind.imageAlt}
                      width={2400}
                      height={1600}
                    />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                    {ind.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-grey">{ind.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-line flex items-center justify-between text-xs font-bold text-accent">
                  <span>See packaging for this industry</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
