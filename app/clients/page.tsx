import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = buildPageMetadata({
  title: 'Clients & Sectors | IWill Paper Products Hosur',
  description:
    'Trusted by industry leaders across watchmaking, automotive, industrial controls, food & dairy, textiles, and pharmaceuticals.',
  path: '/clients',
});

export default function ClientsPage() {
  const { fallbackHeadline, fallbackSubline, verifiedList } = siteConfig.clients;

  return (
    <>
      <PageHero
        eyebrow="Client Roster"
        title={fallbackHeadline}
        description={fallbackSubline}
        breadcrumbs={[{ name: 'Clients', path: '/clients' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site space-y-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {verifiedList.map((client) => (
              <GlassCard key={client.name} className="p-6 flex flex-col justify-between gap-2">
                <h2 className="font-heading text-xl font-bold text-ink">{client.name}</h2>
                <p className="text-xs uppercase tracking-wider text-accent font-bold">
                  {client.sector}
                </p>
              </GlassCard>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <MagneticButton href="/contact#quote-form" variant="accent">
              Become a Supply Partner
            </MagneticButton>
            <Link href="/industries" className="text-sm font-bold text-accent link-underline">
              Explore sector solutions &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
