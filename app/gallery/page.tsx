import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { PRODUCTS } from '@/content/products';
import { PRODUCT_IMAGE_FILES } from '@/lib/imageSlots';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';

export const metadata = buildPageMetadata({
  title: 'Packaging Gallery | IWill Paper Products Hosur',
  description:
    'Visual showcase of printed duplex boxes, corrugated shippers, rigid board boxes, partitions, foam inserts, and paper carry bags.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Showcase"
        title="Product &amp; finishing photo slots."
        description="Slots display warm tonal frames until high-resolution photographs are placed in /public/images/ per IMAGE-GUIDE.md."
        breadcrumbs={[{ name: 'Gallery', path: '/gallery' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((item) => (
            <Link key={item.slug} href={`/products/${item.slug}`} className="group block">
              <GlassCard className="p-5">
                <div className="mb-4 overflow-hidden rounded-xl">
                  <ImageSlot
                    filename={PRODUCT_IMAGE_FILES[item.slug] || 'product-duplex.jpg'}
                    alt={item.imageAlt}
                    width={2400}
                    height={1600}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {item.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
