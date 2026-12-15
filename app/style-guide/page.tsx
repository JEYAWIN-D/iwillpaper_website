import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = buildPageMetadata({
  title: 'Design System & Style Guide | IWill Paper Products',
  description:
    'Milk-White Corporate B2B design tokens, Sora + Inter typography, frosted glass hover cards, and burnt orange accents.',
  path: '/style-guide',
});

const SWATCHES = [
  { name: 'Milk White (Background)', hex: '#FAF7F0', cls: 'bg-milk text-ink border border-line' },
  { name: 'Pure Surface', hex: '#FFFFFF', cls: 'bg-surface text-ink border border-line' },
  { name: 'Soft Panel', hex: '#F2EEE5', cls: 'bg-panel text-ink border border-line' },
  { name: 'Deep Ink', hex: '#15171B', cls: 'bg-ink text-white' },
  { name: 'Burnt Orange (Accent)', hex: '#E8590C', cls: 'bg-accent text-white' },
];

export default function StyleGuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Design System"
        title="Corporate Milk-White — Style Guide"
        description="CSS variables, Sora & Inter typographic scale, frosted glass hover cards, and burnt orange CTAs."
        breadcrumbs={[{ name: 'Style Guide', path: '/style-guide' }]}
      />

      <section className="py-16 lg:py-20 bg-milk space-y-16">
        <div className="container-site space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">01. Colour Palette</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SWATCHES.map((sw) => (
              <GlassCard key={sw.name} interactive={false} className="overflow-hidden">
                <div className={`h-24 p-4 flex items-end font-mono text-xs font-bold ${sw.cls}`}>
                  {sw.hex}
                </div>
                <div className="p-4 text-xs font-semibold text-ink">{sw.name}</div>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="container-site space-y-6">
          <h2 className="font-heading text-2xl font-extrabold text-ink">02. Buttons &amp; Cards</h2>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton variant="accent">Burnt Orange CTA</MagneticButton>
            <MagneticButton variant="ink">Deep Ink CTA</MagneticButton>
            <MagneticButton variant="outline">Outline Variant</MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
