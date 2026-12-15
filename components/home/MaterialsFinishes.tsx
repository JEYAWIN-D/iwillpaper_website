import { ImageSlot } from '@/components/ui/ImageSlot';
import { GlassCard } from '@/components/ui/GlassCard';

const COLUMNS = [
  {
    title: 'Boards',
    subtitle: 'Duplex · Corrugated · Straw Board · Hand-made',
    filename: 'process-diecut.jpg',
    alt: 'Die-cutting and creasing of cardboard sheets',
    items: ['Grey-back & White-back Duplex', '3-Ply, 5-Ply & 7-Ply Corrugated', 'Heavy Straw Board', 'Rigid Kappa / Hand-made Board'],
  },
  {
    title: 'Printing',
    subtitle: 'Multi-colour offset workflow',
    filename: 'process-printing.jpg',
    alt: 'Offset printing press close-up with colour sheets',
    items: ['CMYK & Spot Pantone Matching', 'Crisp Pharma Micro-Typography', 'Calibrated Press-Sheet Proofs', 'Consistent Repeat Batch Colour'],
  },
  {
    title: 'Finishes',
    subtitle: 'Lamination · Foiling · UV · Pasting',
    filename: 'process-foil.jpg',
    alt: 'Macro of gold foil stamping on a dark box',
    items: ['Matte & Gloss BOPP Lamination', 'Hot Gold & Silver Foil Stamping', 'Full & Spot UV Coating', 'Precision Folder-Gluer Pasting'],
  },
];

export function MaterialsFinishes() {
  return (
    <section aria-labelledby="materials-heading" className="py-24 lg:py-32 bg-milk">
      <div className="container-site">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            07 · Materials &amp; Finishes
          </p>
          <h2 id="materials-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Substrates, offset print, and surface protection.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {COLUMNS.map((col) => (
            <GlassCard key={col.title} className="p-6 flex flex-col gap-5">
              <div className="overflow-hidden rounded-xl">
                <ImageSlot
                  filename={col.filename}
                  alt={col.alt}
                  width={2400}
                  height={1600}
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent">{col.subtitle}</p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-grey">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

