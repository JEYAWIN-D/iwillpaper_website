import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/content/blog';
import { BLOG_IMAGE_FILES } from '@/lib/imageSlots';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { GlassCard } from '@/components/ui/GlassCard';

export function InsightsPreview() {
  const latest = BLOG_POSTS.slice(0, 3);

  return (
    <section aria-labelledby="insights-heading" className="py-24 lg:py-32 bg-milk">
      <div className="container-site">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              09 · Insights
            </p>
            <h2 id="insights-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
              Technical guides for packaging buyers.
            </h2>
          </div>
          <Link href="/blog" className="link-underline text-sm font-bold text-accent">
            View all insights &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {latest.map((post) => (
            <article key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <GlassCard className="h-full p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl">
                      <ImageSlot
                        filename={BLOG_IMAGE_FILES[post.slug] || 'blog-1.jpg'}
                        alt={post.imageAlt}
                        width={2400}
                        height={1600}
                      />
                    </div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-heading text-lg font-bold text-ink group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-grey line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-bold text-ink group-hover:text-accent">
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </GlassCard>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
