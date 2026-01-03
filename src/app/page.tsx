import HeroSection from '@/components/HeroSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import StrategiesSection from '@/components/StrategiesSection';
import IntegrationsSection from '@/components/IntegrationsSection';
import RiskMonitoringSection from '@/components/RiskMonitoringSection';
import FooterCTASection from '@/components/FooterCTASection';

export default function Home() {
  return (
    <main className="min-h-screen bg-radial-glow">
      <HeroSection />
      <HowItWorksSection />
      <StrategiesSection />
      <IntegrationsSection />
      <RiskMonitoringSection />
      <FooterCTASection />
    </main>
  );
}
