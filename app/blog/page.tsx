import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/content/blog';
import { BLOG_IMAGE_FILES } from '@/lib/imageSlots';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { ImageSlot } from '@/components/ui/ImageSlot';

export const metadata = buildPageMetadata({
  title: 'Packaging Insights & Guides | IWill Paper Products',
  description:
    'Technical guides on duplex vs corrugated boxes, automotive ply selection, foil vs UV finishes, watch boxes, pharma cartons & artwork prep.',
  path: '/blog',
});

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Technical Insights"
        title="Practical guides for packaging buyers."
        description="Straightforward manufacturing notes on board selection, flute strength, pre-press artwork preparation, and surface finishing."
        breadcrumbs={[{ name: 'Insights', path: '/blog' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <GlassCard className="flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="mb-5 overflow-hidden rounded-xl">
                      <ImageSlot
                        filename={BLOG_IMAGE_FILES[post.slug] || 'blog-1.jpg'}
                        alt={post.imageAlt}
                        width={2400}
                        height={1600}
                      />
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-accent font-bold">
                      <span>{post.category}</span>
                      <span className="text-grey">{post.readTime}</span>
                    </div>
                    <h2 className="mt-2 font-heading text-xl font-bold text-ink group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-grey">{post.excerpt}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-line flex items-center justify-between text-xs text-grey">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span className="inline-flex items-center gap-1 font-bold text-accent">
                      Read guide <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
