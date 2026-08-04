import { BookingAnswers, BookingStep } from './types';

export const BOOKING_STEPS: BookingStep[] = [
  {
    id: 'intro',
    field: 'intro',
    question:
      "Welcome! I'm your Webflusion booking assistant. I'll ask a few questions to prepare your agreement and send you an SMS confirmation. Tell me briefly what you're looking for — or tap Continue to go step by step.",
    placeholder: 'e.g. I need a real estate website for my agency in Lahore...',
    inputType: 'textarea',
    optional: true,
  },
  {
    id: 'fullName',
    field: 'fullName',
    question: "Great! Let's start with your full legal name — this will appear on your agreement.",
    placeholder: 'e.g. Ahmed Khan',
    inputType: 'text',
  },
  {
    id: 'email',
    field: 'email',
    question: 'What email should we use for your booking confirmation and project updates?',
    placeholder: 'you@company.com',
    inputType: 'email',
  },
  {
    id: 'phone',
    field: 'phone',
    question: "What's your mobile number? We'll send your official booking confirmation via SMS to this number.",
    placeholder: 'e.g. +92 300 1234567',
    inputType: 'tel',
  },
  {
    id: 'businessName',
    field: 'businessName',
    question: 'What is your business or brand name?',
    placeholder: 'e.g. Meridian Estates',
    inputType: 'text',
  },
  {
    id: 'businessType',
    field: 'businessType',
    question: 'Which industry best describes your business?',
    inputType: 'select',
    options: [
      'Real Estate',
      'Restaurant & Food',
      'Ecommerce',
      'Healthcare',
      'Finance',
      'Education',
      'Creative / Agency',
      'Technology / SaaS',
      'Other',
    ],
  },
  {
    id: 'city',
    field: 'city',
    question: 'Which city will this website primarily serve?',
    placeholder: 'e.g. Islamabad',
    inputType: 'text',
  },
  {
    id: 'country',
    field: 'country',
    question: 'And your country?',
    placeholder: 'e.g. Pakistan',
    inputType: 'text',
  },
  {
    id: 'timeline',
    field: 'timeline',
    question: 'When would you like to launch?',
    inputType: 'select',
    options: ['ASAP (within 1 week)', '1–2 weeks', '3–4 weeks', 'Flexible / not sure'],
  },
  {
    id: 'requirements',
    field: 'requirements',
    question: 'Any specific pages, features, or design preferences we should know about?',
    placeholder: 'e.g. Property listings, WhatsApp chat, dark theme...',
    inputType: 'textarea',
    optional: true,
  },
];

export function getBookingSteps(answers: BookingAnswers): BookingStep[] {
  return BOOKING_STEPS.filter((step) => {
    if (step.id === 'intro') return true;
    const val = answers[step.field];
    return !val || (typeof val === 'string' && !val.trim());
  });
}

export function setBookingAnswer(
  answers: BookingAnswers,
  field: keyof BookingAnswers,
  value: string
): BookingAnswers {
  return { ...answers, [field]: value };
}
