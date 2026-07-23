import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { AiCalculatorSection } from './components/AiCalculatorSection';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TechStackSection } from './components/TechStackSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceItem } from './types';
import { COMPANY_INFO } from './data/atlasnexData';
import { X } from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [modalService, setModalService] = useState('');
  const [modalMessage, setModalMessage] = useState('');

  const handleOpenConsultation = (serviceTitle = '', initialMsg = '') => {
    setModalService(serviceTitle);
    setModalMessage(initialMsg);
    setConsultationModalOpen(true);
  };

  const handleAssessmentInquiry = (summaryText: string) => {
    setModalMessage(summaryText);
    setConsultationModalOpen(true);
    // Smooth scroll to contact section as well
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesEl = document.querySelector('#services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top sticky navigation */}
      <Navbar
        onOpenConsultationModal={() =>
          handleOpenConsultation('', 'I would like to request an AI Strategy session for my business.')
        }
      />

      {/* Main Single Page Sections */}
      <main>
        {/* Hero Banner Section */}
        <Hero
          onOpenConsultationModal={() =>
            handleOpenConsultation('', 'I would like to schedule a free AI Strategy Session.')
          }
          onExploreServicesClick={scrollToServices}
        />

        {/* About Section */}
        <AboutSection
          onOpenConsultationModal={() =>
            handleOpenConsultation('', 'I would like to partner with ATLASNEX for AI transformation.')
          }
        />

        {/* Services Section */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onOpenConsultationModal={(serviceTitle) =>
            handleOpenConsultation(serviceTitle, `Inquiry regarding ${serviceTitle} for our business.`)
          }
        />

        {/* AI Calculator / ROI Assessment Tool */}
        <AiCalculatorSection onSendAssessmentInquiry={handleAssessmentInquiry} />

        {/* Industries We Serve */}
        <IndustriesSection
          onOpenConsultationModal={(industryName) =>
            handleOpenConsultation('', `Inquiry regarding AI solutions for the ${industryName} sector.`)
          }
        />

        {/* Why Choose Us */}
        <WhyChooseUsSection />

        {/* Tech Stack */}
        <TechStackSection />

        {/* 5-Step Process */}
        <ProcessSection />

        {/* Contact Section */}
        <ContactSection
          initialService={modalService}
          initialMessage={modalMessage}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Service Specifications Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenConsultationModal={(serviceTitle) => {
          setSelectedService(null);
          handleOpenConsultation(
            serviceTitle,
            `Inquiry regarding custom implementation of ${serviceTitle}.`
          );
        }}
      />

      {/* Floating Strategy Modal Drawer (When triggered from buttons) */}
      {consultationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
          <div
            className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setConsultationModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
              {COMPANY_INFO.name} • AI Strategy Request
            </div>

            <ContactSection
              initialService={modalService}
              initialMessage={modalMessage}
              isModalOpen={true}
              onCloseModal={() => setConsultationModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
