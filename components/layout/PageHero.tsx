import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  const jsonLd = buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, ...breadcrumbs]);

  return (
    <section className="border-b border-line bg-panel py-14 lg:py-20">
      <div className="container-site">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs">
            <li>
              <Link href="/" className="text-grey hover:text-accent">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-grey/50" aria-hidden="true" />
                  {isLast ? (
                    <span className="font-semibold text-accent">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.path} className="text-grey hover:text-accent">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">{eyebrow}</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-grey sm:text-lg">{description}</p>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
