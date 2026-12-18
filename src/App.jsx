import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import ApproachSection from './components/ApproachSection.jsx';
import FeaturedSection from './components/FeaturedSection.jsx';
import WhyChooseUsSection from './components/WhyChooseUsSection.jsx';
import CtaBannerSection from './components/CtaBannerSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import ServiceModal from './components/ServiceModal.jsx';
import ConsultationModal from './components/ConsultationModal.jsx';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceName, setBookingServiceName] = useState('');
  const [highlightedServiceId, setHighlightedServiceId] = useState(null);

  const handleOpenBooking = (serviceName = '') => {
    setBookingServiceName(serviceName);
    setBookingOpen(true);
  };

  const handleNavigateService = (serviceId) => {
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedServiceId(serviceId);
      window.setTimeout(() => {
        setHighlightedServiceId((current) =>
          current === serviceId ? null : current
        );
      }, 2400);
    } else {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F7FB] text-[#1A2B44]">
      <Navbar onBookClick={() => handleOpenBooking()} />

      <main>
        <HeroSection onBookClick={() => handleOpenBooking()} />
        <AboutSection />
        <ServicesSection
          onSelectService={setSelectedService}
          onBookClick={() => handleOpenBooking()}
          highlightedServiceId={highlightedServiceId}
        />
        <ApproachSection />
        <FeaturedSection onBookClick={() => handleOpenBooking()} />
        <WhyChooseUsSection />
        <CtaBannerSection onBookClick={() => handleOpenBooking()} />
        <ContactSection />
      </main>

      <Footer onNavigateService={handleNavigateService} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceTitle) => handleOpenBooking(serviceTitle)}
      />

      <ConsultationModal
        isOpen={bookingOpen}
        initialService={bookingServiceName}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
