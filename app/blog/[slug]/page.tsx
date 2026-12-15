import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BLOG_POSTS, getBlogPostBySlug } from '@/content/blog';
import { PRODUCTS } from '@/content/products';
import { BLOG_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata, getBaseUrl } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const relatedProducts = PRODUCTS.filter((p) => post.relatedProductSlugs.includes(p.slug));
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'IWill Paper Products',
    },
    url: `${getBaseUrl()}/blog/${post.slug}`,
  };

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${post.readTime}`}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { name: 'Insights', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <article className="py-16 lg:py-24 bg-milk">
        <div className="container-site max-w-4xl space-y-8">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-sm">
            <div className="overflow-hidden rounded-xl">
              <ImageSlot
                filename={BLOG_IMAGE_FILES[post.slug] || 'blog-1.jpg'}
                alt={post.imageAlt}
                width={2400}
                height={1600}
                priority
              />
            </div>
          </div>

          <GlassCard interactive={false} className="p-8 sm:p-10 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-ink">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-grey">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1 text-sm text-ink">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {relatedProducts.length > 0 && (
              <div className="border-t border-line pt-8 space-y-4">
                <h2 className="font-heading text-xl font-bold text-ink">Related Packaging Lines</h2>
                <div className="flex flex-wrap gap-3">
                  {relatedProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="rounded-xl border border-line bg-milk px-4 py-2 text-xs font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
                    >
                      {p.name} &rarr;
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <MagneticButton href="/contact#quote-form" variant="accent">
                Request a Sample or Quote
              </MagneticButton>
            </div>
          </GlassCard>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
