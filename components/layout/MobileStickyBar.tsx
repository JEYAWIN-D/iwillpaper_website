import Link from 'next/link';
import { Phone, MessageSquare, FileText } from 'lucide-react';
import { siteConfig } from '@/content/site.config';

export function MobileStickyBar() {
  return (
    <div
      aria-label="Quick enquiry actions"
      className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-line bg-surface/95 backdrop-blur-lg text-ink shadow-xl md:hidden"
    >
      <a
        href={siteConfig.contact.phoneHref}
        className="flex min-h-[52px] items-center justify-center gap-1.5 text-xs font-semibold hover:bg-panel"
      >
        <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[52px] items-center justify-center gap-1.5 border-x border-line text-xs font-semibold hover:bg-panel"
      >
        <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <Link
        href="/contact#quote-form"
        className="flex min-h-[52px] items-center justify-center gap-1.5 bg-accent text-xs font-bold text-white"
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        <span>Quote</span>
      </Link>
    </div>
  );
}
