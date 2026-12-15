'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, Mail, X, ChevronDown, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/content/site.config';
import { PRODUCTS } from '@/content/products';
import { INDUSTRIES } from '@/content/industries';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<'products' | 'industries' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(null);
  }, [pathname]);

  const navLinks = [
    { label: 'About', href: '/about' },
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Quality', href: '/quality' },
    { label: 'Clients', href: '/clients' },
    { label: 'Insights', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(null)}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-milk/85 backdrop-blur-xl border-b border-line shadow-sm py-3'
            : 'bg-surface border-b border-line py-3.5'
        }`}
      >
        {/* Slim Utility Bar */}
        {!scrolled && (
          <div className="hidden border-b border-line pb-2 mb-3 lg:block">
            <div className="container-site flex items-center justify-between text-xs text-grey">
              <div className="flex items-center gap-5">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span>SIPCOT Hosur, Tamil Nadu · Est. Feb 2002</span>
              </div>
            </div>
          </div>
        )}

        <div className="container-site flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white font-heading text-sm font-bold transition-colors group-hover:bg-accent"
            >
              IW
            </span>
            <div className="leading-tight">
              <span className="block font-heading text-lg font-bold tracking-tight text-ink">
                IWill Paper Products
              </span>
              <span className="block text-[11px] font-medium text-grey">
                Hosur · Since 2002
              </span>
            </div>
          </Link>

          {/* Main Nav + Mega-Menus */}
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <div onMouseEnter={() => setMegaOpen('products')}>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors py-1"
              >
                Products
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div onMouseEnter={() => setMegaOpen('industries')}>
              <Link
                href="/industries"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors py-1"
              >
                Industries
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {navLinks.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(null)}
                  className={`link-underline text-sm font-medium transition-colors py-1 ${
                    active ? 'text-accent font-semibold' : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact#quote-form"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Frosted Mega-Menu Dropdown */}
        {megaOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full border-b border-line bg-surface/95 backdrop-blur-xl shadow-xl">
            <div className="container-site py-8">
              {megaOpen === 'products' ? (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-line">
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">
                      11 Packaging &amp; Print Lines
                    </p>
                    <Link href="/products" className="text-xs font-semibold text-ink hover:text-accent">
                      View all products &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {PRODUCTS.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        className="rounded-xl border border-line bg-milk/60 p-3 hover:border-accent hover:bg-surface transition-all"
                      >
                        <p className="font-heading text-sm font-semibold text-ink">{p.name}</p>
                        <p className="text-xs text-grey truncate mt-0.5">{p.category}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-line">
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">
                      Industries Served
                    </p>
                    <Link href="/industries" className="text-xs font-semibold text-ink hover:text-accent">
                      All sectors &rarr;
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {INDUSTRIES.map((ind) => (
                      <Link
                        key={ind.slug}
                        href={`/industries/${ind.slug}`}
                        className="rounded-xl border border-line bg-milk/60 p-4 hover:border-accent hover:bg-surface transition-all"
                      >
                        <p className="font-heading text-sm font-semibold text-ink">{ind.name}</p>
                        <p className="text-xs text-grey line-clamp-2 mt-1">{ind.summary}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-milk p-6 lg:hidden overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-line pb-4">
            <span className="font-heading text-lg font-bold text-ink">IWill Paper Products</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-6 flex flex-col gap-2">
            {siteConfig.navigation.map((item) => {
              const active =
                pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[48px] flex items-center justify-between rounded-xl px-4 text-lg font-heading font-semibold ${
                    active ? 'bg-accent text-white' : 'text-ink hover:bg-panel'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-line pt-4 space-y-3">
            <a href={siteConfig.contact.phoneHref} className="block text-sm font-semibold text-ink">
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link
              href="/contact#quote-form"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-accent text-sm font-semibold text-white"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
