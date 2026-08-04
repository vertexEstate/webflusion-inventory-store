import { ChatMessage } from '../ai/types';

export type BookingPhase = 'wizard' | 'review' | 'agreement' | 'processing' | 'success';

export type BookingInputType = 'text' | 'textarea' | 'email' | 'tel' | 'select';

export interface BookingStep {
  id: string;
  field: keyof BookingAnswers;
  question: string;
  placeholder?: string;
  inputType: BookingInputType;
  options?: string[];
  optional?: boolean;
}

export interface BookingAnswers {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  city: string;
  country: string;
  timeline: string;
  requirements: string;
  intro: string;
}

export interface BookingRecord {
  id: string;
  createdAt: number;
  answers: BookingAnswers;
  templateId?: string;
  templateName?: string;
  templatePrice?: number;
  templateLicense?: string;
  clientSignature: string;
  clientSignedName: string;
  agreedAt: number;
  smsSent: boolean;
  smsMessage?: string;
}

export interface BookingState {
  projectId: string;
  projectName: string;
  projectPrice: number;
  projectLicense: string;
  projectIndustry: string;
  answers: BookingAnswers;
  wizardMessages: ChatMessage[];
  currentStepIndex: number;
  phase: BookingPhase;
  clientSignature: string;
  clientSignedName: string;
  agreedToTerms: boolean;
  bookingId: string;
  smsSent: boolean;
  smsMessage: string;
}

export const defaultBookingAnswers: BookingAnswers = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  businessType: '',
  city: '',
  country: '',
  timeline: '',
  requirements: '',
  intro: '',
};

export const TIMELINE_OPTIONS = ['ASAP (within 1 week)', '1–2 weeks', '3–4 weeks', 'Flexible / not sure'];

export const BUSINESS_TYPE_OPTIONS = [
  'Real Estate',
  'Restaurant & Food',
  'Ecommerce',
  'Healthcare',
  'Finance',
  'Education',
  'Creative / Agency',
  'Technology / SaaS',
  'Other',
];
