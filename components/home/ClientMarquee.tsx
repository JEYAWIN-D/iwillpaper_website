import Link from 'next/link';
import { siteConfig } from '@/content/site.config';

export function ClientMarquee() {
  const clients = siteConfig.clients.verifiedList;
  const row1 = clients.slice(0, 6);
  const row2 = clients.slice(5);

  return (
    <section aria-labelledby="clients-heading" className="py-20 lg:py-24 bg-surface border-b border-line overflow-hidden">
      <div className="container-site mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            08 · Clients
          </p>
          <h2 id="clients-heading" className="mt-1 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            Trusted by leading industrial &amp; retail brands
          </h2>
        </div>
        <Link href="/clients" className="link-underline text-xs font-bold uppercase tracking-wider text-accent">
          View client sectors &rarr;
        </Link>
      </div>

      <div className="space-y-3 marquee-wrapper">
        <div className="border-y border-line bg-milk/70 py-4">
          <div className="animate-marquee gap-10 px-6">
            {[...row1, ...row1].map((c, idx) => (
              <div key={`r1-${c.name}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-heading text-xl sm:text-2xl font-bold text-ink/80 hover:text-accent transition-colors">
                  {c.name}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>

        <div className="border-b border-line bg-milk/40 py-4">
          <div className="animate-marquee-reverse gap-10 px-6">
            {[...row2, ...row2].map((c, idx) => (
              <div key={`r2-${c.name}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-heading text-xl sm:text-2xl font-bold text-grey hover:text-accent transition-colors">
                  {c.name}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink/30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
