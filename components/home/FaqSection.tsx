'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { buildFAQJsonLd } from '@/lib/seo';

const HOME_FAQS = [
  {
    question: 'What packaging materials and board types do you manufacture with?',
    answer:
      'We manufacture with grey-back and white-back duplex boards, FBB, 3-ply/5-ply/7-ply kraft corrugated boards, heavy straw board, rigid kappa board, and die-punched EPE/EVA foam materials.',
  },
  {
    question: 'Do you make custom box sizes and dielines?',
    answer:
      'Yes. Every duplex box, corrugated carton, rigid hand-made box, partition, and punched foam insert is custom-sized to your product dimensions or CAD dieline.',
  },
  {
    question: 'Which printing and surface finishes are available in-house?',
    answer:
      'We provide multi-colour offset printing alongside matte/gloss lamination, pasting, hot foil stamping, and UV / spot UV coating.',
  },
  {
    question: 'Can we review a structural sample before bulk production?',
    answer:
      'Yes. We can prepare structural dummy samples so your team can verify product fitment and insert clearances prior to production.',
  },
  {
    question: 'Which regions do you supply from Hosur?',
    answer:
      'From our Hosur facility in Tamil Nadu, we serve Hosur SIPCOT, Krishnagiri, Bengaluru, Chennai, and industrial clients across Tamil Nadu.',
  },
  {
    question: 'How do we start a quotation or send artwork?',
    answer:
      'Use our Get a Quote form to share your product type, dimensions, estimated quantity, and attach a PDF dieline or sample photo, or call +91 4344 653 141.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const faqJsonLd = buildFAQJsonLd(HOME_FAQS);

  return (
    <section aria-labelledby="faq-heading" className="py-24 lg:py-32 bg-surface border-t border-line">
      <div className="container-site max-w-4xl">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            10 · Frequently Asked Questions
          </p>
          <h2 id="faq-heading" className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Common procurement questions.
          </h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = idx === openIdx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-heading text-base font-bold text-ink sm:text-lg">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  ) : (
                    <Plus className="h-5 w-5 shrink-0 text-grey" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-grey">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  );
}

