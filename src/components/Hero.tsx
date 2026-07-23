import React from 'react';
import { COMPANY_INFO } from '../data/atlasnexData';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  Bot,
  Zap,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

interface HeroProps {
  onOpenConsultationModal: () => void;
  onExploreServicesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultationModal,
  onExploreServicesClick,
}) => {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden bg-slate-50 text-slate-900"
    >
      {/* Background glowing gradients & tech mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/70 via-slate-50 to-slate-50 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-200/30 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-200/30 blur-[120px] rounded-full pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-sans shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin-slow" />
              <span className="font-semibold text-indigo-900">{COMPANY_INFO.name}</span>
              <span className="text-indigo-200">|</span>
              <span className="text-indigo-700 font-medium">Malaysia's Premier Enterprise AI Solutions</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              Enterprise AI Solutions That{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
                Transform Businesses
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg font-semibold text-indigo-700 tracking-wide font-sans">
              {COMPANY_INFO.slogan}
            </p>

            {/* Paragraph body */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              {COMPANY_INFO.overview}{' '}
              <span className="text-slate-500">
                {COMPANY_INFO.mission}
              </span>
            </p>

            {/* 6 Key Highlights Grid */}
            <div className="pt-2 pb-2">
              <p className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3 font-semibold">
                Core AI Capabilities
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COMPANY_INFO.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:border-indigo-300 hover:shadow-sm transition-all text-sm font-medium shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                id="hero-get-strategy-btn"
                onClick={onOpenConsultationModal}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-white font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer font-sans"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Schedule Free AI Strategy Session</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                id="hero-explore-services-btn"
                onClick={onExploreServicesClick}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-slate-700 font-semibold text-sm bg-white hover:bg-slate-50 border border-slate-200/80 shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>Explore AI Services</span>
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center gap-2 px-4 py-3.5 rounded-full text-slate-700 hover:text-indigo-600 text-sm font-semibold hover:bg-slate-100/80 transition-colors"
              >
                <Phone className="w-4 h-4 text-indigo-600" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="pt-4 flex items-center gap-6 text-xs text-slate-500 font-sans font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Enterprise Grade Security</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>Tailor-Made AI Architecture</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-blue-600" />
                <span>100% Scalable Cloud Native</span>
              </div>
            </div>

          </div>

          {/* Right Column: AI Robot Showcase Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Image Frame */}
              <div className="relative rounded-2xl overflow-hidden p-1 bg-white border border-slate-200/90 shadow-xl shadow-slate-200/60 group">
                <div className="bg-slate-900 rounded-xl overflow-hidden relative">
                  
                  {/* Generated Robot Image */}
                  <img
                    src="/src/assets/images/ai_hero_robot_1784808164092.jpg"
                    alt="ATLASNEX AI Robot Crafting Digital Experiences"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover object-center transform group-hover:scale-105 transition-transform duration-700 aspect-[16/9] lg:aspect-auto"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Floating badge 1: Crafting Digital Experiences */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-slate-200/80 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-900 shadow-lg flex items-center gap-2">
                    <Bot className="w-4 h-4 text-indigo-600 animate-bounce" />
                    <div>
                      <div className="text-[10px] text-indigo-600 font-mono uppercase font-semibold">Crafting Digital Experiences</div>
                      <div className="text-slate-900 font-bold">ATLASNEX AI Engine</div>
                    </div>
                  </div>

                  {/* Floating badge 2: Realtime metrics */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-slate-200/90 p-3.5 rounded-xl text-xs shadow-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                      <div>
                        <span className="text-slate-500 block text-[10px] font-mono font-medium">INTELLIGENT WORKFLOWS</span>
                        <span className="text-slate-900 font-bold">Deploying Smarter Solutions</span>
                      </div>
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-mono text-[11px] border border-indigo-100 transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>

                </div>
              </div>

              {/* Decorative accent orb */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-200/50 rounded-full blur-xl pointer-events-none" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
