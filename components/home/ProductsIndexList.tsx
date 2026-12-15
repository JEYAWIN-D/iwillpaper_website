'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '@/content/products';
import { PRODUCT_IMAGE_FILES } from '@/lib/imageSlots';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function ProductsIndexList() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, tilt: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tilt = ((x / rect.width) - 0.5) * 14;
    setCursor({ x, y, tilt });
  }

  const hoveredProduct = PRODUCTS.find((p) => p.slug === hoveredSlug);

  return (
    <section aria-labelledby="products-list-heading" className="py-24 lg:py-32 bg-surface border-y border-line">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              04 · Complete Product Index
            </p>
            <h2 id="products-list-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
              Eleven packaging &amp; print lines (01–11).
            </h2>
          </div>
          <MagneticButton href="/contact#quote-form" variant="accent">
            <span>Discuss your project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>
        </div>

        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredSlug(null)}
          className="relative divide-y divide-line border-y border-line"
        >
          {PRODUCTS.map((product, idx) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              onMouseEnter={() => setHoveredSlug(product.slug)}
              className="group flex flex-col gap-3 py-5 px-2 sm:flex-row sm:items-center sm:justify-between hover:bg-milk/70 transition-colors"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-sm font-bold text-accent w-7 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-grey mt-0.5">{product.tagline}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-12 sm:pl-0">
                <span className="rounded-full border border-line bg-panel px-3 py-1 text-[11px] font-medium text-ink">
                  {product.category}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-grey transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}

          {hoveredProduct && (
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute z-30 w-64 overflow-hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl"
              style={{
                left: `${Math.min(cursor.x + 28, 860)}px`,
                top: `${Math.max(cursor.y - 90, 0)}px`,
                transform: `perspective(900px) rotateY(${cursor.tilt}deg) rotateX(4deg)`,
                willChange: 'transform',
              }}
            >
              <ImageSlot
                filename={PRODUCT_IMAGE_FILES[hoveredProduct.slug] || 'product-duplex.jpg'}
                alt={hoveredProduct.imageAlt}
                width={2400}
                height={1600}
                className="rounded-xl"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
