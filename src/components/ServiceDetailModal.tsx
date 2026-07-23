import React from 'react';
import { ServiceItem } from '../types';
import { COMPANY_INFO } from '../data/atlasnexData';
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Phone,
  Compass,
  Code2,
  BrainCircuit,
  Workflow,
  Eye,
  BarChart3,
  Layers,
} from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onOpenConsultationModal: (preselectedService?: string) => void;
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

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onOpenConsultationModal,
}) => {
  if (!service) return null;

  const IconComponent = getServiceIcon(service.iconName);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header decoration */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Service Title Header */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
              <IconComponent className="w-7 h-7 text-indigo-600" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-semibold mb-1">
                ATLASNEX Enterprise AI Service
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                {service.title}
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-base leading-relaxed">
            {service.description}
          </p>

          {/* Sub Items List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              <span>{service.subTypeLabel}:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-sm font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Benefits */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Business Impact & Key Value:</span>
            </h4>
            <ul className="space-y-2">
              {service.keyBenefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600"
                >
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600"
            >
              <Phone className="w-4 h-4 text-indigo-600" />
              <span>Direct Hotline: {COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenConsultationModal(service.title);
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all hover:scale-[1.02] cursor-pointer font-sans"
            >
              <span>Get Proposal for {service.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
