import React from 'react';
import { PROCESS_STEPS } from '../data/atlasnexData';
import {
  Search,
  Target,
  Code,
  Rocket,
  Settings2,
  Workflow,
  CheckCircle2,
} from 'lucide-react';

const getProcessIcon = (iconName: string) => {
  switch (iconName) {
    case 'Search':
      return Search;
    case 'Target':
      return Target;
    case 'Code':
      return Code;
    case 'Rocket':
      return Rocket;
    case 'Settings2':
      return Settings2;
    default:
      return Workflow;
  }
};

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-20 bg-white border-y border-slate-100 relative text-slate-900">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-indigo-100/30 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Workflow className="w-3.5 h-3.5 text-indigo-600" />
            <span>Proven Implementation Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Our 5-Step AI Transformation{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              Process
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A structured, risk-mitigated journey from initial discovery to continuous enterprise AI optimization.
          </p>
        </div>

        {/* 5-Step Process Timeline / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {PROCESS_STEPS.map((step) => {
            const Icon = getProcessIcon(step.iconName);
            return (
              <div
                key={step.step}
                className="relative group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-sm hover:shadow-md"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-mono text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-xl">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-slate-100">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
