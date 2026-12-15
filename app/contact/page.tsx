import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/content/site.config';
import { PageHero } from '@/components/layout/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { QuoteForm } from '@/components/forms/QuoteForm';

export const metadata = buildPageMetadata({
  title: 'Contact & Get a Quote | IWill Paper Products Hosur',
  description:
    'Request a packaging quote or dieline consultation from IWill Paper Products, Hosur. Call +91 4344 653 141 or upload your artwork specs.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Quotations"
        title="Speak with our Hosur packaging desk."
        description="Share your box dimensions, board GSM or ply, quantity, and delivery schedule. Attach a PDF dieline or sample photo if available."
        breadcrumbs={[{ name: 'Contact', path: '/contact' }]}
      />

      <section id="quote-form" className="py-16 lg:py-24 bg-milk">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <GlassCard interactive={false} className="p-7 space-y-5">
              <h2 className="font-heading text-2xl font-bold text-ink">Direct Channels</h2>

              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-start gap-3 text-sm text-ink hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">Telephone</p>
                  <p className="text-grey">{siteConfig.contact.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-start gap-3 text-sm text-ink hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">Email (Placeholder — PH-02)</p>
                  <p className="text-grey">{siteConfig.contact.email}</p>
                </div>
              </a>

              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-ink hover:text-accent"
              >
                <MessageSquare className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">WhatsApp Enquiry (PH-03)</p>
                  <p className="text-grey">Message our procurement desk &rarr;</p>
                </div>
              </a>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">Factory Address (Placeholder — PH-01)</p>
                  <p className="text-grey">{siteConfig.contact.address.fullFormatted}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-ink">Hours (Placeholder)</p>
                  <p className="text-grey">{siteConfig.contact.workingHours}</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard interactive={false} className="p-4 space-y-3">
              <iframe
                title="IWill Paper Products Hosur Map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                className="h-60 w-full rounded-xl border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={siteConfig.contact.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-bold text-accent link-underline"
              >
                Open Google Business Profile &rarr;
              </a>
            </GlassCard>
          </div>

          <div className="lg:col-span-7">
            <GlassCard interactive={false} className="p-6 sm:p-8 lg:p-10">
              <h2 className="font-heading text-2xl font-bold text-ink mb-2">
                Request a Packaging Quotation
              </h2>
              <p className="text-sm text-grey mb-6">
                Fields marked * are required. Uploaded artwork/dielines are routed directly to our
                estimating team.
              </p>
              <QuoteForm />
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
