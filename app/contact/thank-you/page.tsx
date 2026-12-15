import Link from 'next/link';
import { CheckCircle2, Phone } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { GlassCard } from '@/components/ui/GlassCard';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = buildPageMetadata({
  title: 'Enquiry Received | IWill Paper Products',
  description: 'Thank you for submitting your packaging quote request to IWill Paper Products, Hosur.',
  path: '/contact/thank-you',
});

export default function QuoteThankYouPage({
  searchParams,
}: {
  searchParams: { ref?: string };
}) {
  const refCode = searchParams.ref || 'IWP-ENQ';

  return (
    <section className="py-20 lg:py-28 bg-milk">
      <div className="container-site max-w-2xl">
        <GlassCard interactive={false} className="p-8 sm:p-12 space-y-6 border-l-4 border-l-accent">
          <div className="flex items-center gap-3 text-accent">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
              Reference: {refCode}
            </span>
          </div>

          <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Your packaging enquiry has been logged.
          </h1>

          <p className="text-base leading-relaxed text-grey">
            Thank you for contacting IWill Paper Products, Hosur. Our estimating and technical
            team will review your dimensions, board grade, and quantity and follow up shortly.
          </p>

          <div className="border-t border-line pt-5 text-sm text-grey space-y-2">
            <p className="font-bold text-ink">Need urgent dispatch or sample sign-off?</p>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-2 font-bold text-accent hover:text-accent-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {siteConfig.contact.phoneDisplay}
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <MagneticButton href="/products" variant="accent">
              Browse Products
            </MagneticButton>
            <Link href="/" className="inline-flex items-center px-4 py-3 text-sm font-bold text-ink link-underline">
              Return Home
            </Link>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
