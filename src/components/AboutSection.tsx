import React from 'react';
import { COMPANY_INFO } from '../data/atlasnexData';
import {
  Brain,
  Cpu,
  Sparkles,
  Layers,
  LineChart,
  Eye,
  Workflow,
  ArrowRight,
} from 'lucide-react';

interface AboutSectionProps {
  onOpenConsultationModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenConsultationModal,
}) => {
  const corePillars = [
    {
      title: 'Artificial Intelligence & ML',
      desc: 'Custom deep learning algorithms & statistical modeling.',
      icon: Brain,
      color: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    },
    {
      title: 'Large Language Models (LLMs)',
      desc: 'Generative AI, enterprise RAG, & document intelligence.',
      icon: Sparkles,
      color: 'bg-blue-50 border-blue-100 text-blue-600',
    },
    {
      title: 'Computer Vision',
      desc: 'Visual quality inspection & automated object recognition.',
      icon: Eye,
      color: 'bg-sky-50 border-sky-100 text-sky-600',
    },
    {
      title: 'Data Analytics & BI',
      desc: 'Predictive forecasting & operational executive dashboards.',
      icon: LineChart,
      color: 'bg-amber-50 border-amber-100 text-amber-600',
    },
    {
      title: 'Intelligent Automation',
      desc: 'Smart task orchestration & process automation.',
      icon: Workflow,
      color: 'bg-purple-50 border-purple-100 text-purple-600',
    },
    {
      title: 'Full Lifecycle Partnership',
      desc: 'From initial discovery to continuous model optimization.',
      icon: Layers,
      color: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden text-slate-900 border-y border-slate-100">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-100/40 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Cpu className="w-3.5 h-3.5 text-indigo-600" />
            <span>About ATLASNEX SDN. BHD.</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Building the Future with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              Artificial Intelligence
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Empowering organizations to compete, grow, and innovate through enterprise-ready AI capabilities.
          </p>
        </div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Image & Graphics side */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden p-1 bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50">
              <div className="bg-slate-900 rounded-xl overflow-hidden relative">
                <img
                  src="/src/assets/images/ai_strategy_mesh_1784808183031.jpg"
                  alt="ATLASNEX Enterprise AI Network Mesh Strategy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-xl hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating overlay stats badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200/90 shadow-lg">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <span className="text-2xl font-black text-indigo-600 font-sans">100%</span>
                      <span className="block text-[11px] text-slate-500 font-sans font-medium">Tailored AI Models</span>
                    </div>
                    <div className="border-l border-slate-200">
                      <span className="text-2xl font-black text-blue-600 font-sans">End-to-End</span>
                      <span className="block text-[11px] text-slate-500 font-sans font-medium">Deployment & Support</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Text Content side */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Unlocking the Full Potential of AI for Modern Enterprises
            </h3>
            
            <p className="text-slate-600 leading-relaxed text-base">
              Artificial Intelligence is reshaping the way businesses operate, compete, and grow. At{' '}
              <strong className="text-indigo-600 font-semibold">{COMPANY_INFO.name}</strong>, we help organizations unlock the full potential of AI through innovative, scalable, and enterprise-ready solutions.
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              Our team combines expertise in Artificial Intelligence, Machine Learning, Large Language Models (LLMs), Computer Vision, Data Analytics, and Intelligent Automation to develop solutions that solve complex business challenges and drive long-term value.
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              From strategy and development to deployment and continuous optimization, we partner with businesses throughout their entire AI transformation journey.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultationModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>Partner with ATLASNEX</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* 6 Core Competency Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border ${pillar.color} mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
