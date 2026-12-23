import CTASection from '@/components/shared/CTASection';
import usePageTitle from '@/hooks/usePageTitle';
import AdvantageSection from './sections/AdvantageSection';
import CertificationsSection from './sections/CertificationsSection';
import HeroSection from './sections/HeroSection';
import InsightsSection from './sections/InsightsSection';
import MarketsSection from './sections/MarketsSection';
import PortfolioSection from './sections/PortfolioSection';
import ProcessSection from './sections/ProcessSection';
import TestimonialsSection from './sections/TestimonialsSection';

export default function HomePage() {
  usePageTitle();

  return (
    <>
      <HeroSection />
      <CertificationsSection />
      <AdvantageSection />
      <PortfolioSection />
      <ProcessSection />
      <MarketsSection />
      <TestimonialsSection />
      <InsightsSection />
      <CTASection />
    </>
  );
}
