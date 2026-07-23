import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/atlasnexData';
import { ServiceItem } from '../types';
import {
  Compass,
  Code2,
  BrainCircuit,
  Sparkles,
  Workflow,
  Eye,
  BarChart3,
  Layers,
  ArrowRight,
  Check,
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenConsultationModal: (serviceTitle?: string) => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Compass':
      return Compass;
    case 'Code2':
      return Code2;
    case 'BrainCircuit':
      return BrainCircuit;
    case 'Sparkles':
      return Sparkles;
    case 'Workflow':
      return Workflow;
    case 'Eye':
      return Eye;
    case 'BarChart3':
      return BarChart3;
    case 'Layers':
      return Layers;
    default:
      return Sparkles;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onOpenConsultationModal,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All AI Services' },
    { id: 'consulting', label: 'Strategy & Consulting' },
    { id: 'custom', label: 'Custom & ML' },
    { id: 'genai', label: 'GenAI & Automation' },
    { id: 'vision', label: 'Vision, BI & Integration' },
  ];

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'consulting') return service.category === 'consulting';
    if (filterCategory === 'custom')
      return service.category === 'custom' || service.category === 'ml';
    if (filterCategory === 'genai')
      return service.category === 'genai' || service.category === 'automation';
    if (filterCategory === 'vision')
      return (
        service.category === 'vision' ||
        service.category === 'analytics' ||
        service.category === 'integration'
      );
    return true;
  });

  return (
    <section id="services" className="py-20 bg-slate-50 relative overflow-hidden text-slate-900 border-b border-slate-200/80">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-indigo-100/30 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-100/30 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Comprehensive Solutions Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Our Enterprise{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              AI Services
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We design, develop, and deploy intelligent AI solutions tailored to your specific business objectives.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-md shadow-slate-200 font-semibold'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid (8 Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredServices.map((service) => {
            const Icon = getServiceIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 sm:p-8 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Top bar with Icon & Badge */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold">
                      {service.subTypeLabel}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Items list preview */}
                  <div className="space-y-2 mb-8">
                    <div className="text-xs font-mono uppercase text-slate-500 font-bold mb-2">
                      {service.subTypeLabel}:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/80"
                        >
                          <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenConsultationModal(service.title)}
                    className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors cursor-pointer"
                  >
                    Inquire Now
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
