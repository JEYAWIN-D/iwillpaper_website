import type { Metadata } from 'next';
import { siteConfig } from '@/content/site.config';

export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://www.iwillpaperproducts.com';
}

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = '/images/hero-box-studio.svg',
}: BuildMetadataInput): Metadata {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}${path}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.company.name,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.company.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`],
    },
  };
}

export function buildOrganizationJsonLd() {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: siteConfig.company.name,
    url: baseUrl,
    foundingDate: '2002-02',
    description: siteConfig.company.vision,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address.line1,
      addressLocality: 'Hosur',
      addressRegion: 'Tamil Nadu',
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: 'IN',
    },
    areaServed: siteConfig.company.regionServed.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    openingHours: 'Mo-Sa 09:00-18:00',
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildFAQJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildProductJsonLd(product: {
  name: string;
  description: string;
  slug: string;
  image: string;
  material: string;
}) {
  const baseUrl = getBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `${baseUrl}${product.image}`,
    material: product.material,
    url: `${baseUrl}/products/${product.slug}`,
    manufacturer: {
      '@type': 'Organization',
      name: siteConfig.company.name,
    },
  };
}
