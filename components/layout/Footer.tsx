import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/content/site.config';
import { PRODUCTS } from '@/content/products';
import { INDUSTRIES } from '@/content/industries';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white border-t border-white/10">
      <div className="container-site py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white font-heading text-sm font-bold"
              >
                IW
              </span>
              <div>
                <p className="font-heading text-lg font-bold text-white">IWill Paper Products</p>
                <p className="text-xs text-white/60">Hosur · Est. February 2002</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {siteConfig.company.vision}
            </p>
            <div className="space-y-2 pt-2 text-sm text-white/85">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <Phone className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-white/70">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" aria-hidden="true" />
                <span>{siteConfig.contact.address.fullFormatted}</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Products
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {PRODUCTS.slice(0, 8).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="hover:text-white transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products" className="inline-flex items-center gap-1 text-accent font-semibold">
                  All 11 products <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/style-guide" className="hover:text-white transition-colors">
                  Style Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-accent">
              Industries
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}`} className="hover:text-white transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.contact.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
            >
              Google Maps Directions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-white/60">
          <p>
            &copy; {currentYear} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-white">
              XML Sitemap
            </Link>
            <span>·</span>
            <span>{siteConfig.contact.workingHours}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
