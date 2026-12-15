import { buildPageMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/home/HeroSection';
import { ServingTicker } from '@/components/home/ServingTicker';
import { StorySection } from '@/components/home/StorySection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ProcessSection } from '@/components/home/ProcessSection';
import { CartonFoldTransition } from '@/components/home/CartonFoldTransition';
import { PackagingShowcase } from '@/components/home/PackagingShowcase';
import { ProductsIndexList } from '@/components/home/ProductsIndexList';
import { StatsRow } from '@/components/home/StatsRow';
import { IndustriesAccordion } from '@/components/home/IndustriesAccordion';
import { WaysToOrder } from '@/components/home/WaysToOrder';
import { MaterialsFinishes } from '@/components/home/MaterialsFinishes';
import { ManagementQuote } from '@/components/home/ManagementQuote';
import { ClientMarquee } from '@/components/home/ClientMarquee';
import { InsightsPreview } from '@/components/home/InsightsPreview';
import { FaqSection } from '@/components/home/FaqSection';
import { QuoteModalAndFloatingActions } from '@/components/forms/QuoteModal';

export const metadata = buildPageMetadata({
  title: 'IWill Paper Products | Packaging Manufacturer in Hosur',
  description:
    'Corrugated & duplex box manufacturer in Hosur SIPCOT since 2002. Offset printing, rigid boxes, partitions, foam inserts & carry bags.',
  path: '/',
  ogImage: '/images/og-banner.jpg',
  keywords: [
    'corrugated box manufacturer in Hosur',
    'duplex box manufacturer Hosur',
    'packaging company Hosur SIPCOT',
    'custom packaging Tamil Nadu',
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServingTicker />
      <StorySection />
      <WhyChooseUs />
      <ProcessSection />
      <CartonFoldTransition />
      <PackagingShowcase />
      <ProductsIndexList />
      <StatsRow />
      <IndustriesAccordion />
      <WaysToOrder />
      <MaterialsFinishes />
      <ManagementQuote />
      <ClientMarquee />
      <InsightsPreview />
      <FaqSection />
      <QuoteModalAndFloatingActions />
    </>
  );
}
