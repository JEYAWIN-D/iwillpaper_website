import { PRODUCTS } from '@/content/products';

const INDUSTRIES_TEXT =
  'Serving: Watch, Automotive, Textile, Pharma, Electrical, Food and Dairy, Apparel';

export function ServingTicker() {
  const productNames = PRODUCTS.map((p) => p.name).join(' · ');

  return (
    <section aria-label="Industries and products ticker" className="border-y border-line bg-panel py-3.5 overflow-hidden marquee-wrapper">
      <div className="animate-marquee gap-10 px-4 text-xs font-semibold uppercase tracking-widest text-ink">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="text-accent font-bold">{INDUSTRIES_TEXT}</span>
            <span aria-hidden="true" className="text-grey">·</span>
            <span>{productNames}</span>
            <span aria-hidden="true" className="text-grey">·</span>
          </div>
        ))}
      </div>
    </section>
  );
}

