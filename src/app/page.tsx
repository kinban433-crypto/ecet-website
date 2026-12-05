import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import AgenciesSection from '@/components/AgenciesSection';
import ProjectsSection from '@/components/ProjectsSection';
import ImageTrailGallery from '@/components/ImageTrailGallery';
import ClientsSection from '@/components/ClientsSection';
import AboutSection from '@/components/AboutSection';
import CareersSection from '@/components/CareersSection';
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
        <ServicesGrid />
        <AgenciesSection />
        <ProjectsSection />
        <ImageTrailGallery />
        <ClientsSection />
        <AboutSection />
        <CareersSection />
      </main>
      <Footer />
      <QuoteModal />
    </>
  );
}
