import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '@/content/products';
import { INDUSTRIES } from '@/content/industries';
import { PRODUCT_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata, buildProductJsonLd, buildFAQJsonLd } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { QuoteForm } from '@/components/forms/QuoteForm';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    keywords: product.keywords,
  });
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const relatedProducts = PRODUCTS.filter((p) => product.relatedSlugs.includes(p.slug));
  const matchedIndustries = INDUSTRIES.filter((ind) => product.industries.includes(ind.slug));
  const filename = PRODUCT_IMAGE_FILES[product.slug] || 'product-duplex.jpg';

  const productJsonLd = buildProductJsonLd({
    name: product.name,
    description: product.seoDescription,
    slug: product.slug,
    image: `/images/${filename}`,
    material: product.specs.material,
  });
  const faqJsonLd = buildFAQJsonLd(product.faqs);

  const specRows = [
    { label: 'Material / Board', value: product.specs.material },
    { label: 'Ply / Thickness / GSM', value: product.specs.plyOrThickness },
    { label: 'Dimensions & Style', value: product.specs.sizes },
    { label: 'Printing Process', value: product.specs.printing },
    { label: 'Available Finishes', value: product.specs.finishes },
    { label: 'Minimum Order Quantity (MOQ)', value: product.specs.moq },
  ];

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.tagline}
        breadcrumbs={[
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
      />

      <section className="py-16 lg:py-24 bg-milk border-b border-line">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <GlassCard interactive={false} className="p-3 bg-surface">
              <div className="overflow-hidden rounded-xl">
                <ImageSlot
                  filename={filename}
                  alt={product.imageAlt}
                  width={2400}
                  height={1600}
                  priority
                />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Structural &amp; Print Overview
              </h2>
              <p className="text-base leading-relaxed text-grey">{product.overview}</p>
              <ul className="space-y-2.5 pt-2">
                {product.engineeringDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <GlassCard interactive={false} className="overflow-hidden">
              <div className="border-b border-line bg-ink px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-accent">
                Technical Specifications
              </div>
              <dl className="divide-y divide-line">
                {specRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3.5 text-sm">
                    <dt className="font-semibold text-ink">{row.label}</dt>
                    <dd className="sm:col-span-2 text-grey">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="py-14 bg-surface border-b border-line">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-2">
          <GlassCard interactive={false} className="p-7">
            <h2 className="font-heading text-xl font-bold text-ink mb-4">Common Use Cases</h2>
            <ul className="space-y-2.5 text-sm text-grey">
              {product.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard interactive={false} className="p-7">
            <h2 className="font-heading text-xl font-bold text-ink mb-4">Industries Served</h2>
            <div className="flex flex-wrap gap-2.5">
              {matchedIndustries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-milk px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  {ind.name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="py-14 bg-milk border-b border-line">
        <div className="container-site max-w-4xl space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">
            {product.name} — FAQs
          </h2>
          <div className="space-y-4">
            {product.faqs.map((faq) => (
              <GlassCard key={faq.question} interactive={false} className="p-6">
                <h3 className="font-heading text-lg font-bold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section id="product-quote" className="py-16 lg:py-20 bg-ink text-white">
        <div className="container-site max-w-4xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            Request Pricing
          </p>
          <h2 className="font-heading text-3xl font-extrabold text-white">
            Enquire for {product.name}
          </h2>
          <GlassCard dark interactive={false} className="p-6 sm:p-8">
            <QuoteForm defaultProduct={product.name} darkSurface />
          </GlassCard>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="py-14 bg-surface">
          <div className="container-site space-y-6">
            <h2 className="font-heading text-2xl font-extrabold text-ink">Related Products</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProducts.map((rel) => (
                <Link key={rel.slug} href={`/products/${rel.slug}`} className="group block">
                  <GlassCard className="p-6">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-accent">
                      {rel.category}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-ink group-hover:text-accent transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-xs text-grey">{rel.tagline}</p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
