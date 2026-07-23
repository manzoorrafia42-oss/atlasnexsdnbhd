import React from 'react';
import { WHY_CHOOSE_US } from '../data/atlasnexData';
import {
  Zap,
  Sliders,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Award,
} from 'lucide-react';

const getPillarIcon = (iconName: string) => {
  switch (iconName) {
    case 'Zap':
      return Zap;
    case 'Sliders':
      return Sliders;
    case 'ShieldCheck':
      return ShieldCheck;
    case 'CheckCircle2':
      return CheckCircle2;
    case 'TrendingUp':
      return TrendingUp;
    default:
      return Award;
  }
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-y border-slate-100 relative text-slate-900">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-indigo-100/20 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Award className="w-3.5 h-3.5 text-indigo-600" />
            <span>The ATLASNEX Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Why Choose{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              ATLASNEX
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Delivering measurable business value, operational efficiency, and sustainable growth.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = getPillarIcon(item.iconName);
            return (
              <div
                key={item.id}
                className={`group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 sm:p-8 transition-all hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col justify-between ${
                  index === 0 ? 'lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 font-bold">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Pillar #{index + 1}</span>
                  <span className="text-indigo-600 font-semibold">{item.metricLabel}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
