import { ImageSlot } from '@/components/ui/ImageSlot';
import { GlassCard } from '@/components/ui/GlassCard';
import { Scroll3DEntry } from '@/components/motion/Scroll3D';

const WHY_CARDS = [
  {
    num: '01',
    title: 'Custom Design and Dielines',
    detail:
      'Boxes engineered around exact product dimensions, board GSM or ply, and fitment tolerances.',
    filename: 'why-1.jpg',
    alt: 'Close-up of precisely die-cut cardboard edges',
  },
  {
    num: '02',
    title: 'Quality-Checked Printing',
    detail:
      'Multi-colour offset printing with sharp micro-typography, consistent ink density, and batch checks.',
    filename: 'why-2.jpg',
    alt: 'Printed sheets being inspected on a light table with a loupe',
  },
  {
    num: '03',
    title: 'Multiple Finishing Options',
    detail:
      'In-house lamination, pasting, hot foil stamping, and UV coating under one roof.',
    filename: 'why-3.jpg',
    alt: 'Neatly stacked finished boxes on a pallet',
  },
  {
    num: '04',
    title: 'On-Time Dispatch Support',
    detail:
      'Positioned in Hosur for scheduled deliveries across SIPCOT, Krishnagiri, Bengaluru, and Chennai.',
    filename: 'why-4.jpg',
    alt: 'Cartons being packed for dispatch',
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-24 lg:py-32 bg-surface border-y border-line">
      <div className="container-site">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            01 · Why Choose Us
          </p>
          <h2 id="why-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Engineered for procurement &amp; QA confidence.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CARDS.map((card, idx) => (
            <Scroll3DEntry key={card.num} mode="flip" delay={idx * 0.08}>
              <GlassCard className="h-full p-4 flex flex-col justify-between gap-4">
                <div className="overflow-hidden rounded-xl">
                  <ImageSlot
                    filename={card.filename}
                    alt={card.alt}
                    width={2400}
                    height={1600}
                  />
                </div>
                <div className="px-2 pb-2 space-y-2">
                  <span className="font-mono text-xs font-bold text-accent">{card.num}</span>
                  <h3 className="font-heading text-lg font-bold text-ink">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-grey">{card.detail}</p>
                </div>
              </GlassCard>
            </Scroll3DEntry>
          ))}
        </div>
      </div>
    </section>
  );
}

