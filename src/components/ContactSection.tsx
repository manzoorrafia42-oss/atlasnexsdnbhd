import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/atlasnexData';
import {
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  MapPin,
  Building,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface ContactSectionProps {
  initialService?: string;
  initialMessage?: string;
  isModalOpen?: boolean;
  onCloseModal?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  initialMessage = '',
  isModalOpen = false,
  onCloseModal,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(initialService || SERVICES_DATA[0].title);
  const [message, setMessage] = useState(initialMessage || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setServiceNeeded(initialService);
    if (initialMessage) setMessage(initialMessage);
  }, [initialService, initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  const formContent = (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg shadow-slate-200/50 relative overflow-hidden">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          Request AI Strategy Consultation
        </h3>
      </div>

      {submitted ? (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center mx-auto text-indigo-600">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-2xl font-bold text-slate-900">Inquiry Received!</h4>
          <p className="text-slate-600 max-w-md mx-auto text-sm">
            Thank you for reaching out to <strong className="text-indigo-600">{COMPANY_INFO.name}</strong>. One of our senior AI Strategy Consultants will contact you within 24 hours.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-sans font-bold border border-indigo-100"
            >
              <Phone className="w-4 h-4 text-indigo-600" />
              <span>Call Us: {COMPANY_INFO.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                if (onCloseModal) onCloseModal();
              }}
              className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tan Sri / Dato / Alex Wong"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
                Work Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex@yourcompany.my"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +60 12-345 6789"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
                Company / Organization
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Enterprise / Government Agency"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
              Select Required AI Service
            </label>
            <select
              value={serviceNeeded}
              onChange={(e) => setServiceNeeded(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600"
            >
              {SERVICES_DATA.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-700 font-bold mb-1.5">
              Project Description / Business Objectives
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your operational goals, key automation targets, or legacy systems..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all hover:scale-[1.01] cursor-pointer font-sans disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Transmitting Inquiry...</span>
            ) : (
              <>
                <Send className="w-4 h-4 text-white" />
                <span>Submit AI Consultation Request</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden text-slate-900 border-b border-slate-200/80">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-100/30 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Call to action Header */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Zap className="w-3.5 h-3.5 text-indigo-600" />
            <span>Connect with ATLASNEX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Let's Build Smarter Businesses{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              with AI
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Whether you're exploring Artificial Intelligence for the first time or expanding enterprise-wide AI capabilities, <strong className="text-indigo-600">{COMPANY_INFO.name}</strong> provides the expertise, technology, and innovation needed to drive meaningful business transformation.
          </p>
        </div>

        {/* 2-Column Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Get In Touch Direct
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our AI architects and enterprise consultants are available for direct calls, email inquiries, and on-site discovery sessions.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Card */}
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-semibold">
                    Hotline / Phone
                  </span>
                  <span className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-mono">
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-semibold">
                    Official Email
                  </span>
                  <span className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-mono">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>

              {/* WhatsApp direct */}
              <a
                href={`https://wa.me/${COMPANY_INFO.phoneRaw.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-teal-300 transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block font-semibold">
                    Instant WhatsApp
                  </span>
                  <span className="text-base font-bold text-teal-700 group-hover:text-teal-800 transition-colors">
                    Chat with AI Advisor (+60 17-381 4799)
                  </span>
                </div>
              </a>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Enterprise SLA & Governance</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                All client conversations, datasets, and strategic inquiries are guarded under strict non-disclosure compliance and enterprise security protocols.
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            {formContent}
          </div>

        </div>

      </div>
    </section>
  );
};
