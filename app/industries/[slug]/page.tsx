import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, getIndustryBySlug } from '@/content/industries';
import { PRODUCTS } from '@/content/products';
import { INDUSTRY_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata, buildFAQJsonLd } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { QuoteForm } from '@/components/forms/QuoteForm';

export function generateStaticParams() {
  return INDUSTRIES.map((ind) => ({ slug: ind.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) return {};
  return buildPageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
    keywords: industry.keywords,
  });
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const recommended = PRODUCTS.filter((p) => industry.recommendedProducts.includes(p.slug));
  const faqJsonLd = buildFAQJsonLd(industry.faqs);

  return (
    <>
      <PageHero
        eyebrow={`Sector Focus · ${industry.name}`}
        title={industry.headline}
        description={industry.summary}
        breadcrumbs={[
          { name: 'Industries', path: '/industries' },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
      />

      <section className="py-16 lg:py-24 bg-milk border-b border-line">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <GlassCard interactive={false} className="p-3 bg-surface">
              <div className="overflow-hidden rounded-xl">
                <ImageSlot
                  filename={INDUSTRY_IMAGE_FILES[industry.slug] || 'industry-watch.jpg'}
                  alt={industry.imageAlt}
                  width={2400}
                  height={1600}
                  priority
                />
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-grey">
            <h2 className="font-heading text-3xl font-extrabold text-ink">
              Packaging Engineering for {industry.name}
            </h2>
            {industry.bodyParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-surface border-b border-line">
        <div className="container-site grid grid-cols-1 gap-8 lg:grid-cols-2">
          <GlassCard interactive={false} className="p-7 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-ink">Sector Challenges</h2>
            <ul className="space-y-2.5 text-sm text-grey">
              {industry.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard interactive={false} className="p-7 space-y-4">
            <h2 className="font-heading text-2xl font-bold text-ink">IWill Solutions</h2>
            <ul className="space-y-2.5 text-sm text-grey">
              {industry.solutions.map((sol) => (
                <li key={sol} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section className="py-14 bg-milk border-b border-line">
        <div className="container-site space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">
            Recommended Lines for {industry.shortName}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {recommended.map((prod) => (
              <Link key={prod.slug} href={`/products/${prod.slug}`} className="group block">
                <GlassCard className="p-5 h-full">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-ink group-hover:text-accent transition-colors">
                      {prod.name}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xs text-grey leading-relaxed">{prod.tagline}</p>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-surface border-b border-line">
        <div className="container-site max-w-4xl space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">
            {industry.shortName} Packaging FAQs
          </h2>
          <div className="space-y-4">
            {industry.faqs.map((faq) => (
              <GlassCard key={faq.question} interactive={false} className="p-6">
                <h3 className="font-heading text-lg font-bold text-ink">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-ink text-white">
        <div className="container-site max-w-4xl space-y-6">
          <h2 className="font-heading text-3xl font-extrabold text-white">
            Request a {industry.shortName} Packaging Quote
          </h2>
          <GlassCard dark interactive={false} className="p-6 sm:p-8">
            <QuoteForm darkSurface />
          </GlassCard>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
