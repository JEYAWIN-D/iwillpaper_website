import { buildPageMetadata, buildFAQJsonLd } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = buildPageMetadata({
  title: 'Capabilities | Offset Printing, Foil, UV & Die-Cutting Hosur',
  description:
    'In-house multi-colour offset printing, lamination, pasting, hot foil stamping, UV coating, and die-cutting capabilities in Hosur.',
  path: '/capabilities',
});

const CAPABILITIES = [
  {
    code: 'CAP-01',
    name: 'Multi-Colour Offset Printing',
    detail:
      'High-definition CMYK and spot Pantone printing across duplex board, FBB, art card, and wrap papers—calibrated for sharp pharmaceutical micro-text and consistent brand palettes.',
  },
  {
    code: 'CAP-02',
    name: 'Lamination (Matte & Gloss BOPP)',
    detail:
      'Thermal and wet lamination that shields printed cartons, carry bags, and catalogs against scuffing, transit moisture, and crease cracking.',
  },
  {
    code: 'CAP-03',
    name: 'Hot Foil Stamping',
    detail:
      'Precision heated-die metallic gold, silver, and pigment foil transfer for watch boxes, apparel hang tags, and rigid presentation packaging.',
  },
  {
    code: 'CAP-04',
    name: 'UV & Spot UV Coating',
    detail:
      'Full flood UV protection or raised spot-UV highlights over matte-laminated sheets to draw light to brand emblems and product photography.',
  },
  {
    code: 'CAP-05',
    name: 'Die-Cutting, Creasing & Foam Punching',
    detail:
      'Steel-rule die-cutting for custom carton profiles, euro-slot header cards, interlocking corrugated partitions, and die-punched EPE/EVA foam cavities.',
  },
  {
    code: 'CAP-06',
    name: 'Folder-Gluer Pasting & Rigid Wrapping',
    detail:
      'Consistent side-seam and crash-lock carton pasting alongside hand-crafted rigid kappa/straw board wrapping with crisp 90-degree corners.',
  },
];

const CAP_FAQS = [
  {
    question: 'Are finishing processes like lamination, foiling, and UV handled in-house?',
    answer:
      'Yes. Multi-colour offset printing, lamination, pasting, hot foil stamping, and UV coating are part of our integrated workflow, keeping lead times predictable and colour registration tight.',
  },
];

export default function CapabilitiesPage() {
  const faqJsonLd = buildFAQJsonLd(CAP_FAQS);

  return (
    <>
      <PageHero
        eyebrow="Manufacturing Capabilities"
        title="Printing, finishing, and structural conversion."
        description="Six core processes working together in Hosur—from pre-press dieline engineering to finished, pallet-ready cartons."
        breadcrumbs={[{ name: 'Capabilities', path: '/capabilities' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <GlassCard key={cap.code} className="p-7 space-y-3">
                <span className="font-mono text-xs font-bold text-accent">{cap.code}</span>
                <h2 className="font-heading text-xl font-bold text-ink">{cap.name}</h2>
                <p className="text-sm leading-relaxed text-grey">{cap.detail}</p>
              </GlassCard>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-accent/30 bg-accent/5 p-6 text-xs text-ink space-y-2">
            <p className="font-mono font-bold uppercase tracking-wider text-accent">
              Machinery &amp; Capacity Placeholders (PH-07)
            </p>
            <p>{siteConfig.placeholders.machinery}</p>
            <p>{siteConfig.placeholders.capacity}</p>
          </div>

          <div className="mt-10">
            <MagneticButton href="/contact#quote-form" variant="accent">
              Discuss Your Spec With Our Engineers
            </MagneticButton>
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
