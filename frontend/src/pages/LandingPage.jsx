import { SiteLayout } from '../components/site/SiteLayout.jsx';
import { CalculatorBand } from '../components/site/CalculatorBand.jsx';
import { HeroSection } from '../sections/HeroSection.jsx';
import { CommitmentsSection } from '../sections/CommitmentsSection.jsx';
import { ProjectsSection } from '../sections/ProjectsSection.jsx';
import { DemosSection } from '../sections/DemosSection.jsx';
import { ServicesSection } from '../sections/ServicesSection.jsx';
import { MethodologySection } from '../sections/MethodologySection.jsx';
import { GuaranteesSection } from '../sections/GuaranteesSection.jsx';
import { FaqSection } from '../sections/FaqSection.jsx';
import { ContactSection } from '../sections/ContactSection.jsx';

export function LandingPage() {
  return (
    <SiteLayout>
      <HeroSection />
      <CommitmentsSection />
      <ProjectsSection />
      <DemosSection />
      <ServicesSection />
      <CalculatorBand />
      <MethodologySection />
      <GuaranteesSection />
      <FaqSection />
      <ContactSection />
    </SiteLayout>
  );
}
