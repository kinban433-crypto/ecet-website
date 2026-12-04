import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AgenciesSection from '@/components/AgenciesSection';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import LenisProvider from '@/components/LenisProvider';
import MotionManager from '@/components/MotionManager';

export default function Home() {
  return (
    <>
      <LenisProvider />
      <MotionManager />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AgenciesSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      <Footer />
      <QuoteModal />
    </>
  );
}
