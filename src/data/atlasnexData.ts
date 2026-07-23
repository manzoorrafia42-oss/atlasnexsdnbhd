import {
  ServiceItem,
  IndustryItem,
  WhyChooseUsItem,
  TechCategory,
  ProcessStep,
} from '../types';

export const COMPANY_INFO = {
  name: 'ATLASNEX SDN. BHD.',
  tagline: 'Enterprise AI Solutions That Transform Businesses',
  slogan: 'Innovate Smarter. Automate Faster. Grow Without Limits.',
  phone: '+60 17-381 4799',
  phoneRaw: '+60173814799',
  email: 'hello@atlasnex.my',
  location: 'Malaysia',
  overview: `ATLASNEX is a leading Artificial Intelligence solutions company helping businesses leverage the power of AI to automate operations, enhance decision-making, improve customer experiences, and accelerate digital transformation.`,
  mission: `We design, develop, and deploy intelligent AI solutions tailored to your business objectives—combining advanced technologies with practical implementation to deliver measurable business outcomes.`,
  vision: `Whether you're looking to streamline workflows, build intelligent applications, or integrate AI into your existing systems, ATLASNEX provides the expertise to turn your vision into reality.`,
  highlights: [
    'AI Strategy & Consulting',
    'Custom AI Development',
    'Machine Learning Solutions',
    'Generative AI Applications',
    'Intelligent Automation',
    'AI Integration Services',
  ],
  aboutDetailed: `Artificial Intelligence is reshaping the way businesses operate, compete, and grow. At ATLASNEX, we help organizations unlock the full potential of AI through innovative, scalable, and enterprise-ready solutions. Our team combines expertise in Artificial Intelligence, Machine Learning, Large Language Models (LLMs), Computer Vision, Data Analytics, and Intelligent Automation to develop solutions that solve complex business challenges and drive long-term value. From strategy and development to deployment and continuous optimization, we partner with businesses throughout their AI transformation journey.`,
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ai-strategy-consulting',
    title: 'AI Strategy & Consulting',
    category: 'consulting',
    description:
      'Develop a clear roadmap for AI adoption with expert guidance tailored to your business objectives.',
    iconName: 'Compass',
    subTypeLabel: 'Services Include',
    items: [
      'AI Readiness Assessment',
      'AI Strategy Development',
      'Digital Transformation Consulting',
      'AI Opportunity Identification',
      'Technology Advisory',
      'AI Implementation Roadmap',
    ],
    keyBenefits: [
      'Clear ROI roadmap before capital investment',
      'Identification of high-impact AI use cases',
      'Risk mitigation & AI governance frameworks',
    ],
  },
  {
    id: 'custom-ai-development',
    title: 'Custom AI Development',
    category: 'custom',
    description:
      'Design and develop intelligent applications built specifically around your business processes.',
    iconName: 'Code2',
    subTypeLabel: 'Solutions',
    items: [
      'Enterprise AI Applications',
      'AI Software Development',
      'Custom AI Platforms',
      'AI-Powered Web Applications',
      'AI Mobile Solutions',
      'API Development & Integration',
    ],
    keyBenefits: [
      'Tailored algorithms fit to exact workflows',
      'Seamless multi-platform deployment',
      'Proprietary competitive technological edge',
    ],
  },
  {
    id: 'machine-learning-solutions',
    title: 'Machine Learning Solutions',
    category: 'ml',
    description:
      'Transform your data into intelligent business insights through advanced machine learning models.',
    iconName: 'BrainCircuit',
    subTypeLabel: 'Capabilities',
    items: [
      'Predictive Analytics',
      'Forecasting Models',
      'Recommendation Engines',
      'Customer Behavior Analysis',
      'Risk Prediction',
      'Intelligent Decision Support',
    ],
    keyBenefits: [
      'Data-driven forecasting accuracy',
      'Automated customer retention & risk scoring',
      'Real-time decision intelligence',
    ],
  },
  {
    id: 'generative-ai-solutions',
    title: 'Generative AI Solutions',
    category: 'genai',
    description:
      'Harness the power of Large Language Models (LLMs) to improve productivity and automate knowledge-intensive tasks.',
    iconName: 'Sparkles',
    subTypeLabel: 'Solutions',
    items: [
      'AI Chatbots',
      'AI Virtual Assistants',
      'Knowledge Management Systems',
      'AI Content Generation',
      'Intelligent Search',
      'Document Intelligence',
    ],
    keyBenefits: [
      '24/7 intelligent customer & internal support',
      'Instant search across unstructured enterprise documents',
      'Up to 10x speed boost in content & reporting creation',
    ],
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent Automation',
    category: 'automation',
    description:
      'Automate repetitive tasks and improve operational efficiency using AI-powered workflows.',
    iconName: 'Workflow',
    subTypeLabel: 'Services',
    items: [
      'Workflow Automation',
      'Business Process Automation',
      'Intelligent Document Processing',
      'Robotic Process Automation (RPA)',
      'Approval Workflow Automation',
      'Smart Task Orchestration',
    ],
    keyBenefits: [
      'Elimination of manual data entry errors',
      'Accelerated process cycle times by 70%+',
      '24/7 autonomous document processing',
    ],
  },
  {
    id: 'computer-vision-solutions',
    title: 'Computer Vision Solutions',
    category: 'vision',
    description:
      'Extract valuable insights from images and video using advanced computer vision technologies.',
    iconName: 'Eye',
    subTypeLabel: 'Applications',
    items: [
      'Image Recognition',
      'Object Detection',
      'Video Analytics',
      'Automated Inspection',
      'Quality Control',
      'Facial Recognition Solutions',
    ],
    keyBenefits: [
      'Automated zero-defect manufacturing inspection',
      'Real-time security & video stream analytics',
      'Precise visual inventory tracking',
    ],
  },
  {
    id: 'data-analytics-bi',
    title: 'Data Analytics & Business Intelligence',
    category: 'analytics',
    description:
      'Turn data into actionable insights that support better business decisions.',
    iconName: 'BarChart3',
    subTypeLabel: 'Solutions',
    items: [
      'Executive Dashboards',
      'Business Intelligence Reporting',
      'Operational Analytics',
      'Performance Monitoring',
      'Data Visualization',
      'Predictive Business Insights',
    ],
    keyBenefits: [
      'Single source of truth for executive metrics',
      'Proactive bottleneck detection',
      'Self-service visual business intelligence',
    ],
  },
  {
    id: 'ai-integration-services',
    title: 'AI Integration Services',
    category: 'integration',
    description: 'Integrate AI seamlessly into your existing business ecosystem.',
    iconName: 'Layers',
    subTypeLabel: 'Integration Capabilities',
    items: [
      'ERP Systems',
      'CRM Platforms',
      'Enterprise Applications',
      'Cloud Infrastructure',
      'Third-Party APIs',
      'Legacy System Modernization',
    ],
    keyBenefits: [
      'Zero disturbance to legacy operations',
      'Unified data flow between cloud & local ERP/CRM',
      'Enterprise-grade security & encryption',
    ],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'government',
    name: 'Government & Public Sector',
    iconName: 'Building2',
    description:
      'Enhancing citizen services, optimizing public records processing, and enabling smart administrative automation.',
    aiUseCases: [
      'Intelligent Document Processing',
      'Citizen Service Chatbots',
      'Policy Data Analytics',
    ],
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    iconName: 'Landmark',
    description:
      'Algorithmic risk prediction, automated fraud detection, and hyper-personalized wealth advisory AI.',
    aiUseCases: [
      'Real-time Fraud Detection',
      'Credit Risk Scoring',
      'Automated Loan Processing',
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    iconName: 'Activity',
    description:
      'Accelerating diagnostic insight, automating medical records management, and streamlining clinical workflows.',
    aiUseCases: [
      'Medical Document Intelligence',
      'Patient Triage Assistants',
      'Predictive Health Analytics',
    ],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    iconName: 'Factory',
    description:
      'Predictive equipment maintenance, visual quality inspection, and automated supply optimization.',
    aiUseCases: [
      'Computer Vision Quality Inspection',
      'Predictive Maintenance',
      'Supply Chain AI',
    ],
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    iconName: 'ShoppingBag',
    description:
      'Hyper-personalized product recommendation engines, inventory forecasting, and AI customer support.',
    aiUseCases: [
      'AI Recommendation Engines',
      'Demand & Inventory Forecasting',
      'Visual Search & Discovery',
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    iconName: 'Truck',
    description:
      'Dynamic route optimization, automated warehouse tracking, and predictive freight management.',
    aiUseCases: [
      'Fleet Route Optimization',
      'Automated Waybill Processing',
      'Warehouse Computer Vision',
    ],
  },
  {
    id: 'construction',
    name: 'Construction & Engineering',
    iconName: 'HardHat',
    description:
      'Site safety video monitoring, automated blueprint analysis, and project risk forecasting.',
    aiUseCases: [
      'Safety Inspection Computer Vision',
      'Document & Blueprint AI',
      'Cost Risk Modeling',
    ],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    iconName: 'Home',
    description:
      'Automated property valuation models, virtual assistant lead qualification, and document indexing.',
    aiUseCases: [
      'Predictive Property Valuation',
      'AI Virtual Leasing Agents',
      'Lease Agreement Intelligence',
    ],
  },
  {
    id: 'education',
    name: 'Education',
    iconName: 'GraduationCap',
    description:
      'Personalized adaptive learning pathways, automated administrative grading, and institutional analytics.',
    aiUseCases: [
      'Adaptive AI Tutoring',
      'Student Retention Analytics',
      'Automated Document Processing',
    ],
  },
  {
    id: 'telecom',
    name: 'Telecommunications',
    iconName: 'Radio',
    description:
      'Network traffic prediction, automated customer support resolution, and churn prevention modeling.',
    aiUseCases: [
      'Network Anomaly Detection',
      'Predictive Customer Churn',
      'Intelligent Virtual Assistants',
    ],
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    iconName: 'Briefcase',
    description:
      'Automated contract auditing, knowledge management, and AI research generation for legal & consulting.',
    aiUseCases: [
      'Legal & Contract Analytics',
      'Enterprise Knowledge Search',
      'Time & Workflow Automation',
    ],
  },
  {
    id: 'smart-infrastructure',
    name: 'Smart Infrastructure',
    iconName: 'Cpu',
    description:
      'Smart grid energy forecasting, IoT sensor analytics, and automated municipal asset monitoring.',
    aiUseCases: [
      'IoT Sensor Predictive Modeling',
      'Energy Grid Optimization',
      'Traffic Analytics Computer Vision',
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'ai-first',
    title: 'AI-First Approach',
    description:
      'Artificial Intelligence is at the core of every solution we design, ensuring maximum intelligent automation.',
    iconName: 'Zap',
    metric: '100%',
    metricLabel: 'AI & Data Focused',
  },
  {
    id: 'tailor-made',
    title: 'Tailor-Made Solutions',
    description:
      'Every AI solution is customized to meet your unique business requirements—no generic cookie-cutter templates.',
    iconName: 'Sliders',
    metric: 'Custom',
    metricLabel: 'Architecture Design',
  },
  {
    id: 'enterprise-ready',
    title: 'Enterprise-Ready Technology',
    description:
      'Secure, scalable, and cloud-native solutions designed for long-term growth, high compliance, and robust reliability.',
    iconName: 'ShieldCheck',
    metric: '99.9%',
    metricLabel: 'Enterprise Reliability',
  },
  {
    id: 'end-to-end',
    title: 'End-to-End Delivery',
    description:
      'From consulting and solution design to implementation, integration, training, and ongoing technical support.',
    iconName: 'CheckCircle2',
    metric: 'Full Spectrum',
    metricLabel: 'Lifecycle Support',
  },
  {
    id: 'business-focused',
    title: 'Business-Focused Innovation',
    description:
      'We develop AI solutions that deliver measurable business value, operational efficiency, and sustainable growth.',
    iconName: 'TrendingUp',
    metric: '3x - 10x',
    metricLabel: 'Measurable Value',
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    title: 'Artificial Intelligence',
    iconName: 'Brain',
    technologies: [
      'Machine Learning',
      'Deep Learning',
      'Predictive Analytics',
      'Natural Language Processing (NLP)',
      'Large Language Models (LLMs)',
    ],
  },
  {
    title: 'Automation',
    iconName: 'Bot',
    technologies: [
      'Intelligent Automation',
      'Robotic Process Automation (RPA)',
      'AI Agents',
      'Workflow Automation',
    ],
  },
  {
    title: 'Data & Analytics',
    iconName: 'LineChart',
    technologies: [
      'Business Intelligence',
      'Data Engineering',
      'Predictive Modeling',
      'Dashboard Development',
    ],
  },
  {
    title: 'Computer Vision',
    iconName: 'Camera',
    technologies: [
      'Image Recognition',
      'Object Detection',
      'Video Analytics',
      'Visual Intelligence',
    ],
  },
  {
    title: 'Cloud & Enterprise Technologies',
    iconName: 'Cloud',
    technologies: [
      'Cloud Computing',
      'API Integration',
      'Enterprise Software',
      'MLOps',
      'Scalable AI Infrastructure',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Understand your business goals, operational challenges, and opportunities for AI adoption.',
    details: [
      'Stakeholder Interviews & Operational Audits',
      'Data Availability & Quality Assessment',
      'Use Case Prioritization Matrix',
    ],
    iconName: 'Search',
  },
  {
    step: '02',
    title: 'Strategy',
    description:
      'Develop a comprehensive AI roadmap aligned with your organizational objectives.',
    details: [
      'Architecture & Infrastructure Mapping',
      'ROI & Financial Impact Modeling',
      'Governance & Security Planning',
    ],
    iconName: 'Target',
  },
  {
    step: '03',
    title: 'Design & Development',
    description:
      'Build intelligent, secure, and scalable AI solutions tailored to your business.',
    details: [
      'Custom Model Training & Fine-Tuning',
      'UI/UX & Workflow Integration',
      'Rigorous Accuracy & Performance Validation',
    ],
    iconName: 'Code',
  },
  {
    step: '04',
    title: 'Deployment',
    description:
      'Integrate AI seamlessly into your existing systems and workflows.',
    details: [
      'Cloud & Hybrid Environment Staging',
      'API Bridge Setup & ERP/CRM Coupling',
      'Team Onboarding & Operational Handoff',
    ],
    iconName: 'Rocket',
  },
  {
    step: '05',
    title: 'Support & Optimization',
    description:
      'Provide continuous monitoring, maintenance, performance optimization, and ongoing technical support.',
    details: [
      '24/7 Model Drift & Health Monitoring',
      'Continuous Learning Pipeline Updates',
      'Dedicated Technical Advisory',
    ],
    iconName: 'Settings2',
  },
];
