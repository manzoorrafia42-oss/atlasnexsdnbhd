import React from 'react';
import { TECH_STACK } from '../data/atlasnexData';
import {
  Brain,
  Bot,
  LineChart,
  Camera,
  Cloud,
  Cpu,
  CheckCircle2,
} from 'lucide-react';

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Brain':
      return Brain;
    case 'Bot':
      return Bot;
    case 'LineChart':
      return LineChart;
    case 'Camera':
      return Camera;
    case 'Cloud':
      return Cloud;
    default:
      return Cpu;
  }
};

export const TechStackSection: React.FC = () => {
  return (
    <section id="technologies" className="py-20 bg-slate-50 border-b border-slate-200/80 relative text-slate-900">
      {/* Glow background */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-indigo-100/30 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Cpu className="w-3.5 h-3.5 text-indigo-600" />
            <span>Tech Stack & Enterprise Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Technologies We{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              Work With
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We leverage state-of-the-art artificial intelligence frameworks, scalable cloud architectures, and modern engineering stacks.
          </p>
        </div>

        {/* 5 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TECH_STACK.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.iconName);
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 sm:p-8 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.technologies.map((tech, tidx) => (
                    <div
                      key={tidx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-700 hover:border-indigo-200 hover:text-indigo-700 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{tech}</span>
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
