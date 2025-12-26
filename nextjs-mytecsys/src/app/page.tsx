import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Services from '@/components/Services/Services';
import Industries from '@/components/Industries/Industries';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import Stats from '@/components/Stats/Stats';
import TechStack from '@/components/TechStack/TechStack';
import Testimonials from '@/components/Testimonials/Testimonials';
import ContactCTA from '@/components/ContactCTA/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Industries />
      <WhyChooseUs />
      <Stats />
      <TechStack />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
