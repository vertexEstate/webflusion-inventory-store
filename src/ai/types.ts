export type BusinessType =
  | 'Real Estate'
  | 'Restaurant'
  | 'Marketing Agency'
  | 'Law Firm'
  | 'Software Company'
  | 'Doctor'
  | 'Clinic'
  | 'Hospital'
  | 'Gym'
  | 'Salon'
  | 'Freelancer'
  | 'Photographer'
  | 'Ecommerce Store'
  | 'Builder'
  | 'Architect'
  | 'Car Dealer'
  | 'Travel Agency'
  | 'Education'
  | 'NGO'
  | 'Finance'
  | 'Other';

export type WizardInputType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'
  | 'url'
  | 'select'
  | 'multiselect'
  | 'file'
  | 'color'
  | 'hours'
  | 'social';

export interface WizardStep {
  id: string;
  field: keyof PersonalizationAnswers | string;
  question: string;
  placeholder?: string;
  inputType: WizardInputType;
  options?: string[];
  optional?: boolean;
  category?: 'general' | 'business' | 'dynamic' | 'review';
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  youtube?: string;
  tiktok?: string;
}

export interface WorkingHours {
  [day: string]: string;
}

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface GeneratedContent {
  heroHeading: string;
  heroDescription: string;
  aboutUs: string;
  mission: string;
  vision: string;
  services: { title: string; description: string; sample?: boolean }[];
  features: { title: string; description: string; sample?: boolean }[];
  testimonials: { name: string; role: string; quote: string; sample: boolean }[];
  faqs: { question: string; answer: string; sample?: boolean }[];
  team: { name: string; role: string; image: string; sample: boolean }[];
  footerText: string;
  ctaPrimary: string;
  ctaSecondary: string;
  blogTitles: string[];
  metaDescription: string;
  seoTitle: string;
  stats: { value: string; label: string; sample: boolean }[];
  gallery: string[];
  listings?: { title: string; price: string; location: string; image: string; sample: boolean }[];
}

export interface DesignPreferences {
  theme: 'light' | 'dark' | 'premium-dark';
  fontStyle: 'modern' | 'classic' | 'elegant';
  luxuryLevel: number;
}

export interface PersonalizationAnswers {
  firstName: string;
  lastName: string;
  businessName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  website: string;
  address: string;
  city: string;
  country: string;
  description: string;
  logo: string;
  brandColors: BrandColors;
  socialLinks: SocialLinks;
  workingHours: WorkingHours;
  businessType: BusinessType | '';
  dynamicAnswers: Record<string, string | string[]>;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user' | 'system';
  content: string;
  timestamp: number;
}

export interface PersonalizationState {
  projectId: string;
  answers: PersonalizationAnswers;
  generatedContent: GeneratedContent | null;
  design: DesignPreferences;
  chatMessages: ChatMessage[];
  wizardMessages: ChatMessage[];
  currentStepIndex: number;
  completedSteps: string[];
  phase: 'wizard' | 'review' | 'preview';
  lastSaved: number | null;
}

export const defaultBrandColors: BrandColors = {
  primary: '#EAB308',
  secondary: '#FFFFFF',
  accent: '#1A1A1A',
};

export const defaultWorkingHours: WorkingHours = {
  Mon: '9:00 AM – 6:00 PM',
  Tue: '9:00 AM – 6:00 PM',
  Wed: '9:00 AM – 6:00 PM',
  Thu: '9:00 AM – 6:00 PM',
  Fri: '9:00 AM – 6:00 PM',
  Sat: '10:00 AM – 4:00 PM',
  Sun: 'Closed',
};

export const defaultAnswers: PersonalizationAnswers = {
  firstName: '',
  lastName: '',
  businessName: '',
  tagline: '',
  email: '',
  phone: '',
  whatsapp: '',
  website: '',
  address: '',
  city: '',
  country: '',
  description: '',
  logo: '',
  brandColors: { ...defaultBrandColors },
  socialLinks: {},
  workingHours: { ...defaultWorkingHours },
  businessType: '',
  dynamicAnswers: {},
};

export const defaultDesign: DesignPreferences = {
  theme: 'premium-dark',
  fontStyle: 'elegant',
  luxuryLevel: 3,
};
