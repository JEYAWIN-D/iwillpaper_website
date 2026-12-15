import { siteConfig } from '@/content/site.config';
import { GlassCard } from '@/components/ui/GlassCard';

export function ManagementQuote() {
  const { testimonial } = siteConfig;

  return (
    <section aria-labelledby="mgmt-quote-heading" className="py-20 lg:py-28 bg-panel border-y border-line">
      <div className="container-site max-w-5xl">
        <GlassCard interactive={false} className="p-8 sm:p-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center">
            <div className="md:col-span-3 flex flex-col items-center text-center">
              <div
                aria-label="Management portrait placeholder"
                className="flex h-28 w-28 items-center justify-center rounded-full border border-line bg-[#EAE4D7] font-mono text-[10px] text-grey"
              >
                PORTRAIT SLOT
              </div>
              <span className="mt-3 rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent">
                Placeholder · PH-09
              </span>
            </div>

            <div className="md:col-span-9 space-y-4">
              <h2 id="mgmt-quote-heading" className="sr-only">
                Leadership Note
              </h2>
              <blockquote className="font-heading text-xl font-semibold leading-snug text-ink sm:text-2xl">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="text-sm text-grey">
                <span className="font-bold text-ink">{testimonial.author}</span>
                <span className="mx-2">·</span>
                <span>{testimonial.company}</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
