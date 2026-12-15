'use client';

import { useState } from 'react';
import { X, Phone, MessageSquare, FileText } from 'lucide-react';
import { siteConfig } from '@/content/site.config';
import { QuoteForm } from '@/components/forms/QuoteForm';

export function QuoteModalAndFloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col items-end gap-2.5">
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-lg hover:border-accent hover:text-accent transition-colors"
        >
          <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call IWill Paper Products"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-lg hover:border-accent hover:text-accent transition-colors"
        >
          <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{siteConfig.contact.phoneDisplay}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xl hover:bg-accent-hover transition-colors"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Quick Quote</span>
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-2xl border border-line bg-surface p-6 sm:p-8 shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quote modal"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-ink hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Request a Quotation
            </p>
            <h2 id="quote-modal-title" className="mt-1 font-heading text-2xl font-bold text-ink mb-5">
              Tell us what you need to pack
            </h2>

            <QuoteForm compact />
          </div>
        </div>
      )}
    </>
  );
}
