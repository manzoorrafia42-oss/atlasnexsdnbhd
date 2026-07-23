export interface ServiceItem {
  id: string;
  title: string;
  category: 'consulting' | 'custom' | 'ml' | 'genai' | 'automation' | 'vision' | 'analytics' | 'integration';
  description: string;
  iconName: string;
  subTypeLabel: 'Services Include' | 'Solutions' | 'Capabilities' | 'Applications' | 'Integration Capabilities';
  items: string[];
  keyBenefits: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  aiUseCases: string[];
  description: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  metric: string;
  metricLabel: string;
}

export interface TechCategory {
  title: string;
  iconName: string;
  technologies: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface AssessmentResult {
  industry: string;
  teamSize: string;
  primaryGoal: string;
  recommendedServices: string[];
  estimatedTime: string;
  efficiencyGain: string;
}
