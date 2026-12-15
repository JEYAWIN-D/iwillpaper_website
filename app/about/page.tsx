import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = buildPageMetadata({
  title: 'About IWill Paper Products | Hosur Packaging Since 2002',
  description:
    'Founded in February 2002 in Hosur by technical experts. Learn about our vision, mission, quality policy, and values in duplex & corrugated packaging.',
  path: '/about',
});

const VALUES = [
  {
    title: 'Engineering Rigour',
    detail:
      'Every box begins with product weight, flute geometry, and crease-tolerance calculations—not guesswork.',
  },
  {
    title: 'Print & Colour Integrity',
    detail:
      'From pharmaceutical dosage panels to watch presentation wraps, we treat colour accuracy and legibility as non-negotiable.',
  },
  {
    title: 'Accountable Schedules',
    detail:
      'Industrial buyers rely on predictable deliveries. We plan raw board procurement and press runs around your dispatch calendar.',
  },
  {
    title: 'Transparent Specifications',
    detail:
      'We state exact board GSM, ply grades, and finishes clearly so procurement teams can compare apples to apples.',
  },
];

export default function AboutPage() {
  const years = new Date().getFullYear() - siteConfig.company.establishedYear;

  return (
    <>
      <PageHero
        eyebrow={`About Us · ${years} Years in Manufacturing`}
        title="Founded Feb 2002 by technical experts."
        description="Operating from Hosur, Tamil Nadu, we manufacture printed duplex cartons, corrugated shippers, rigid board boxes, partitions, and punched foam fitments."
        breadcrumbs={[{ name: 'About', path: '/about' }]}
      />

      <section className="py-16 lg:py-24 bg-milk border-b border-line">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-grey">
            <h2 className="font-heading text-3xl font-extrabold text-ink">Our Story</h2>
            <p>
              IWill Paper Products was founded in February 2002 in Hosur by technical experts who
              saw a clear gap in the regional market: industrial and consumer brands needed a single
              packaging partner capable of both fine multi-colour offset printing and heavy-duty
              structural conversion.
            </p>
            <p>
              Over {years} years, our product portfolio has grown to eleven integrated lines—spanning
              Printed Duplex Boxes, 3/5/7-Ply Corrugated Boxes, Straw Board Boxes, Hand-made Board
              Boxes, Corrugated Partitions, Punched Foam Materials, Paper Carry Bags, Tags, Posters,
              Catalogs, and Header Cards.
            </p>
            <p>
              Situated in Hosur near the Tamil Nadu–Karnataka industrial belt, we serve OEMs and
              brands across Hosur SIPCOT, Krishnagiri, Bengaluru, and Chennai in seven core sectors.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <GlassCard interactive={false} className="p-7 space-y-3 border-l-4 border-l-accent">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Vision</p>
              <p className="font-heading text-xl font-bold text-ink leading-snug">
                {siteConfig.company.vision}
              </p>
            </GlassCard>
            <GlassCard interactive={false} className="p-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Mission</p>
              <p className="text-sm leading-relaxed text-grey">{siteConfig.company.mission}</p>
            </GlassCard>
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 text-xs text-ink space-y-1.5">
              <p className="font-mono uppercase tracking-wider font-bold text-accent">
                Pending Client Confirmation
              </p>
              <p>{siteConfig.placeholders.teamSize}</p>
              <p>{siteConfig.placeholders.capacity}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface">
        <div className="container-site space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Quality Policy &amp; Core Values
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-ink">
              Shop-floor discipline
            </h2>
            <p className="text-base leading-relaxed text-grey">
              {siteConfig.company.qualityPolicy}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {VALUES.map((val, idx) => (
              <GlassCard key={val.title} className="p-7">
                <span className="font-mono text-xs font-bold text-accent">0{idx + 1}</span>
                <h3 className="mt-2 font-heading text-xl font-bold text-ink">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">{val.detail}</p>
              </GlassCard>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton href="/capabilities" variant="accent">
              Explore Capabilities
            </MagneticButton>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center px-4 py-3 text-sm font-bold text-accent link-underline"
            >
              Request a quote &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
