import React from 'react';
import { INDUSTRIES_DATA } from '../data/atlasnexData';
import {
  Building2,
  Landmark,
  Activity,
  Factory,
  ShoppingBag,
  Truck,
  HardHat,
  Home,
  GraduationCap,
  Radio,
  Briefcase,
  Cpu,
  Globe2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface IndustriesSectionProps {
  onOpenConsultationModal: (industryName?: string) => void;
}

const getIndustryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Building2':
      return Building2;
    case 'Landmark':
      return Landmark;
    case 'Activity':
      return Activity;
    case 'Factory':
      return Factory;
    case 'ShoppingBag':
      return ShoppingBag;
    case 'Truck':
      return Truck;
    case 'HardHat':
      return HardHat;
    case 'Home':
      return Home;
    case 'GraduationCap':
      return GraduationCap;
    case 'Radio':
      return Radio;
    case 'Briefcase':
      return Briefcase;
    case 'Cpu':
      return Cpu;
    default:
      return Globe2;
  }
};

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({
  onOpenConsultationModal,
}) => {
  return (
    <section id="industries" className="py-20 bg-slate-50 relative text-slate-900 border-b border-slate-200/80">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-100/30 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Globe2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Cross-Sector Enterprise Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Industries We{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              Serve
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We deliver AI solutions across a wide range of industries, helping organizations embrace digital transformation and improve operational performance.
          </p>
        </div>

        {/* 12 Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => {
            const Icon = getIndustryIcon(ind.iconName);
            return (
              <div
                key={ind.id}
                className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {ind.name}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    {ind.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100 mb-6">
                    <span className="text-[10px] font-mono uppercase text-indigo-600 font-bold block mb-1">
                      Key AI Use Cases:
                    </span>
                    {ind.aiUseCases.map((useCase, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{useCase}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onOpenConsultationModal(ind.name)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200/80 hover:border-indigo-200 transition-all cursor-pointer"
                >
                  <span>Explore {ind.name} AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
