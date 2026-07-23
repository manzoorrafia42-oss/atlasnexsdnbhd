import React, { useState } from 'react';
import { INDUSTRIES_DATA, SERVICES_DATA } from '../data/atlasnexData';
import {
  Calculator,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
  Zap,
} from 'lucide-react';

interface AiCalculatorSectionProps {
  onSendAssessmentInquiry: (summaryText: string) => void;
}

export const AiCalculatorSection: React.FC<AiCalculatorSectionProps> = ({
  onSendAssessmentInquiry,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('Financial Services');
  const [teamSize, setTeamSize] = useState<string>('50-250');
  const [primaryGoal, setPrimaryGoal] = useState<string>('Intelligent Workflow Automation');

  const goals = [
    'Intelligent Workflow Automation',
    'Enterprise Knowledge & LLM Chatbot',
    'Predictive Data Analytics & Forecasting',
    'Computer Vision Inspection & Security',
    'Legacy System AI Integration',
    'Customer Experience & Virtual Assistants',
  ];

  const teamSizes = ['10-50', '50-250', '250-1000', '1000+ Enterprise'];

  // Calculate dynamic recommendations based on selection
  const getCalculation = () => {
    let efficiency = '45% - 75%';
    let time = '4 to 8 Weeks';
    let recs = ['AI Strategy & Consulting', 'Intelligent Automation', 'AI Integration Services'];

    if (primaryGoal.includes('LLM Chatbot') || primaryGoal.includes('Knowledge')) {
      efficiency = '60% - 85%';
      time = '3 to 6 Weeks';
      recs = ['Generative AI Solutions', 'Custom AI Development', 'AI Strategy & Consulting'];
    } else if (primaryGoal.includes('Predictive')) {
      efficiency = '35% - 60%';
      time = '6 to 10 Weeks';
      recs = ['Machine Learning Solutions', 'Data Analytics & Business Intelligence'];
    } else if (primaryGoal.includes('Computer Vision')) {
      efficiency = '70% - 90%';
      time = '8 to 12 Weeks';
      recs = ['Computer Vision Solutions', 'Custom AI Development'];
    }

    return { efficiency, time, recs };
  };

  const { efficiency, time, recs } = getCalculation();

  const handleInquirySubmit = () => {
    const summary = `AI Assessment Summary for ${selectedIndustry} (Team size: ${teamSize}): Goal = ${primaryGoal}. Recommended Services: ${recs.join(', ')}. Estimated ROI Efficiency Gain: ${efficiency}, Deploy Timeline: ${time}.`;
    onSendAssessmentInquiry(summary);
  };

  return (
    <section id="calculator" className="py-20 bg-white border-y border-slate-100 relative overflow-hidden text-slate-900">
      {/* Glow background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-100/30 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-sans font-semibold">
            <Calculator className="w-3.5 h-3.5 text-indigo-600" />
            <span>Interactive AI ROI & Readiness Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Estimate Your Enterprise{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">
              AI Impact & ROI
            </span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Configure your industry profile and key goal to view customized ATLASNEX solution recommendations and estimated efficiency gains.
          </p>
        </div>

        {/* Interactive Calculator Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg shadow-slate-200/50">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Industry Selection */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2">
                1. Select Your Industry Sector
              </label>
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 text-sm focus:outline-none focus:border-indigo-600 shadow-sm"
              >
                {INDUSTRIES_DATA.map((ind) => (
                  <option key={ind.id} value={ind.name}>
                    {ind.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Primary AI Goal */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2">
                2. Select Primary AI Objective
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {goals.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setPrimaryGoal(goal)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border ${
                      primaryGoal === goal
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm font-semibold'
                        : 'bg-white border-slate-200/90 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Team / Organization Size */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-bold mb-2">
                3. Organization Size
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {teamSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setTeamSize(size)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer border text-center ${
                      teamSize === size
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100/70'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-sm">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Estimated AI Impact
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-mono font-semibold border border-indigo-100">
                  ATLASNEX Model
                </span>
              </div>

              {/* Stat 1: Efficiency gain */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-sans font-medium">Projected Efficiency Gain</div>
                  <div className="text-2xl font-bold text-indigo-600 font-sans mt-0.5">
                    {efficiency}
                  </div>
                </div>
                <TrendingUp className="w-8 h-8 text-indigo-600" />
              </div>

              {/* Stat 2: Time-to-deploy */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-sans font-medium">Estimated Deployment Time</div>
                  <div className="text-2xl font-bold text-blue-600 font-sans mt-0.5">
                    {time}
                  </div>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>

              {/* Recommended Services */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase text-slate-500 font-bold">
                  Recommended Solutions:
                </div>
                <div className="space-y-1.5">
                  {recs.map((rec, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleInquirySubmit}
                className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-200 transition-all hover:scale-[1.02] cursor-pointer font-sans"
              >
                <Zap className="w-4 h-4 fill-white text-white" />
                <span>Submit Assessment for Custom Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
