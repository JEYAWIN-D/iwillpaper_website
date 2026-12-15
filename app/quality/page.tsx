import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';

export const metadata = buildPageMetadata({
  title: 'Quality Assurance & Inspection | IWill Paper Products',
  description:
    'Quality policy, incoming board GSM checks, print-register verification, and dimensional sampling at IWill Paper Products, Hosur.',
  path: '/quality',
});

const QA_STAGES = [
  {
    stage: '01 · Incoming Material Check',
    detail:
      'Verification of paperboard GSM, caliper uniformity, kraft liner grade, and moisture condition before sheets enter production.',
  },
  {
    stage: '02 · Pre-Press & Press-Sheet Sign-Off',
    detail:
      'Dieline overlay proofing, Pantone/CMYK ink density checks, and micro-text sharpness inspection during offset press make-ready.',
  },
  {
    stage: '03 · Creasing, Die-Cut & Glue Flap Integrity',
    detail:
      'Sampling fold lines for clean cracking resistance, checking window/slot alignment, and verifying adhesive bond strength on pasted seams.',
  },
  {
    stage: '04 · Final Count, Strapping & Dispatch',
    detail:
      'Batch labelling, protective wrapping against transit humidity, and scheduled dispatch verification.',
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality Assurance"
        title="Disciplined inspection from incoming board to final bundle."
        description={siteConfig.company.qualityPolicy}
        breadcrumbs={[{ name: 'Quality', path: '/quality' }]}
      />

      <section className="py-16 lg:py-24 bg-milk">
        <div className="container-site space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {QA_STAGES.map((item) => (
              <GlassCard key={item.stage} className="p-7 space-y-2.5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
                  {item.stage}
                </p>
                <p className="text-sm leading-relaxed text-grey">{item.detail}</p>
              </GlassCard>
            ))}
          </div>

          <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 text-xs text-ink space-y-2">
            <p className="font-mono font-bold uppercase tracking-wider text-accent">
              Certifications Placeholder (PH-06)
            </p>
            <p>{siteConfig.placeholders.certifications}</p>
          </div>
        </div>
      </section>
    </>
  );
}
