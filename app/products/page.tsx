import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '@/content/products';
import { PRODUCT_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata, buildFAQJsonLd } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';

export const metadata = buildPageMetadata({
  title: 'Packaging Products | Duplex, Corrugated & Rigid Boxes Hosur',
  description:
    'Explore 11 packaging and print lines from IWill Paper Products, Hosur: duplex cartons, corrugated boxes, rigid boxes, partitions, foam & bags.',
  path: '/products',
});

const CATEGORIES: ProductItem['category'][] = [
  'Primary & Retail Cartons',
  'Transit & Protective',
  'Rigid & Presentation',
  'Print & Merchandising',
];

const OVERVIEW_FAQS = [
  {
    question: 'Do you manufacture both retail cartons and outer corrugated master boxes?',
    answer:
      'Yes. We produce primary printed duplex cartons, rigid hand-made boxes, and straw board boxes alongside 3-ply, 5-ply, and 7-ply corrugated master shippers, partitions, and punched foam inserts.',
  },
  {
    question: 'Can we order custom sizes with our own dieline or product sample?',
    answer:
      'Yes. All boxes, partitions, and foam inserts are custom-manufactured to your CAD dieline or physical product sample.',
  },
];

export default function ProductsOverviewPage() {
  const faqJsonLd = buildFAQJsonLd(OVERVIEW_FAQS);

  return (
    <>
      <PageHero
        eyebrow="Product Portfolio"
        title="Eleven engineered packaging & print lines."
        description="Every product is manufactured to your structural dimensions, board grade, and finishing specification in Hosur."
        breadcrumbs={[{ name: 'Products', path: '/products' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site space-y-16">
          {CATEGORIES.map((category) => {
            const items = PRODUCTS.filter((p) => p.category === category);
            return (
              <div key={category} className="space-y-6">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
                    {category}
                  </h2>
                  <span className="font-mono text-xs font-bold text-accent">
                    {items.length} {items.length === 1 ? 'LINE' : 'LINES'}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((product) => (
                    <Link key={product.slug} href={`/products/${product.slug}`} className="group block h-full">
                      <GlassCard className="flex h-full flex-col justify-between p-5">
                        <div>
                          <div className="mb-5 overflow-hidden rounded-xl">
                            <ImageSlot
                              filename={PRODUCT_IMAGE_FILES[product.slug] || 'product-duplex.jpg'}
                              alt={product.imageAlt}
                              width={2400}
                              height={1600}
                            />
                          </div>
                          <h3 className="font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                            {product.name}
                          </h3>
                          <p className="mt-2 text-sm text-grey leading-relaxed">
                            {product.tagline}
                          </p>
                        </div>
                        <div className="mt-5 pt-3 border-t border-line flex items-center justify-between text-xs">
                          <span className="text-grey">{product.specs.plyOrThickness}</span>
                          <span className="inline-flex items-center gap-1 font-bold text-accent">
                            View <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </GlassCard>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-16 bg-surface border-t border-line">
        <div className="container-site max-w-4xl space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {OVERVIEW_FAQS.map((faq) => (
              <GlassCard key={faq.question} interactive={false} className="p-6">
                <h3 className="font-heading text-lg font-bold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
