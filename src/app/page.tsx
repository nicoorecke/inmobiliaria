import Hero from '@/components/Hero';
import FeaturedProperties from '@/components/FeaturedProperties';
import ServicesSection from '@/components/ServicesSection';
import StatsSection from '@/components/StatsSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturedProperties />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
