import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ChatMessage } from '../ai/types';
import { inferFromIntro, getAssistantReply } from './inference';
import { BOOKING_STEPS, getBookingSteps, setBookingAnswer } from './steps';
import { defaultBookingAnswers, BookingAnswers, BookingPhase, BookingRecord } from './types';
import { submitBookingToServer } from './submitBooking';

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function generateBookingId() {
  return `WF-${Date.now().toString(36).toUpperCase().slice(-6)}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

function welcomeMessage(templateName?: string): ChatMessage {
  return {
    id: uid(),
    role: 'assistant',
    content: templateName
      ? `Hello! I'll help you book ${templateName}. We'll collect your details, prepare a formal agreement, and send an SMS confirmation to your phone. Ready when you are.`
      : "Hello! I'm your Webflusion booking assistant. We'll prepare your agreement and send an SMS confirmation when you're done.",
    timestamp: Date.now(),
  };
}

interface BookingStore {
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

  initBooking: (opts?: {
    projectId?: string;
    projectName?: string;
    projectPrice?: number;
    projectLicense?: string;
    projectIndustry?: string;
  }) => void;
  getSteps: () => typeof BOOKING_STEPS;
  getCurrentStep: () => (typeof BOOKING_STEPS)[number] | null;
  submitAnswer: (field: keyof BookingAnswers, value: string) => void;
  goToReview: () => void;
  goToAgreement: () => void;
  setClientSignature: (dataUrl: string) => void;
  setClientSignedName: (name: string) => void;
  setAgreedToTerms: (v: boolean) => void;
  confirmBooking: () => Promise<BookingRecord | null>;
  reset: () => void;
}

function createInitial(projectName = '') {
  return {
    projectId: '',
    projectName,
    projectPrice: 0,
    projectLicense: '',
    projectIndustry: '',
    answers: { ...defaultBookingAnswers },
    wizardMessages: [welcomeMessage(projectName || undefined)],
    currentStepIndex: 0,
    phase: 'wizard' as BookingPhase,
    clientSignature: '',
    clientSignedName: '',
    agreedToTerms: false,
    bookingId: '',
    smsSent: false,
    smsMessage: '',
  };
}

export const useBookingStore = create<BookingStore>()((set, get) => ({
  ...createInitial(),

  initBooking(opts) {
    const name = opts?.projectName ?? '';
    set({
      ...createInitial(name),
      projectId: opts?.projectId ?? '',
      projectName: name,
      projectPrice: opts?.projectPrice ?? 0,
      projectLicense: opts?.projectLicense ?? '',
      projectIndustry: opts?.projectIndustry ?? '',
    });
  },

  getSteps() {
    return getBookingSteps(get().answers);
  },

  getCurrentStep() {
    const steps = get().getSteps();
    return steps[get().currentStepIndex] ?? null;
  },

  submitAnswer(field, value) {
    const { answers, wizardMessages, currentStepIndex } = get();
    let newAnswers = setBookingAnswer(answers, field, value);

    if (field === 'intro' && value.trim()) {
      newAnswers = { ...newAnswers, ...inferFromIntro(value) };
    }

    const userMsg: ChatMessage = { id: uid(), role: 'user', content: value || '(skipped)', timestamp: Date.now() };
    const assistantMsg: ChatMessage = {
      id: uid(),
      role: 'assistant',
      content: getAssistantReply(field, value, newAnswers),
      timestamp: Date.now(),
    };

    const nextIndex = currentStepIndex + 1;
    const steps = getBookingSteps(newAnswers);

    set({
      answers: newAnswers,
      wizardMessages: [...wizardMessages, userMsg, assistantMsg],
      currentStepIndex: nextIndex,
    });

    if (nextIndex >= steps.length) {
      setTimeout(() => get().goToReview(), 400);
    }
  },

  goToReview() {
    const { wizardMessages } = get();
    set({
      phase: 'review',
      wizardMessages: [
        ...wizardMessages,
        {
          id: uid(),
          role: 'assistant',
          content: "Perfect — I've compiled your details. Review everything below, then we'll open your official agreement.",
          timestamp: Date.now(),
        },
      ],
    });
  },

  goToAgreement() {
    const { answers, wizardMessages } = get();
    set({
      phase: 'agreement',
      clientSignedName: answers.fullName,
      bookingId: generateBookingId(),
      wizardMessages: [
        ...wizardMessages,
        {
          id: uid(),
          role: 'assistant',
          content: 'Please read your Website License & Development Agreement below. Sign at the bottom to complete your booking.',
          timestamp: Date.now(),
        },
      ],
    });
  },

  setClientSignature(dataUrl) {
    set({ clientSignature: dataUrl });
  },

  setClientSignedName(name) {
    set({ clientSignedName: name });
  },

  setAgreedToTerms(v) {
    set({ agreedToTerms: v });
  },

  async confirmBooking() {
    const state = get();
    set({ phase: 'processing' });

    const record: BookingRecord = {
      id: state.bookingId || generateBookingId(),
      createdAt: Date.now(),
      answers: state.answers,
      templateId: state.projectId || undefined,
      templateName: state.projectName || undefined,
      templatePrice: state.projectPrice || undefined,
      templateLicense: state.projectLicense || undefined,
      clientSignature: state.clientSignature,
      clientSignedName: state.clientSignedName,
      agreedAt: Date.now(),
      smsSent: false,
    };

    try {
      const result = await submitBookingToServer(record);
      record.smsSent = result.smsSent;
      record.smsMessage = result.smsMessage;
      useBookingRecordsStore.getState().addRecord(record);

      set({
        phase: 'success',
        bookingId: record.id,
        smsSent: result.smsSent,
        smsMessage: result.smsMessage,
      });
      return record;
    } catch {
      record.smsMessage = buildSmsPreview(record);
      useBookingRecordsStore.getState().addRecord(record);
      set({
        phase: 'success',
        bookingId: record.id,
        smsSent: false,
        smsMessage: record.smsMessage,
      });
      return record;
    }
  },

  reset() {
    set(createInitial());
  },
}));

export function buildSmsPreview(record: BookingRecord): string {
  const template = record.templateName ? `"${record.templateName}"` : 'your custom website';
  return `Webflusion: Hi ${record.answers.fullName.split(' ')[0]}! Your booking for ${template} is CONFIRMED. Ref: ${record.id}. Our team will contact you within 24 hours. Questions? webflusion@gmail.com`;
}

interface BookingRecordsStore {
  records: BookingRecord[];
  addRecord: (record: BookingRecord) => void;
}

export const useBookingRecordsStore = create<BookingRecordsStore>()(
  persist(
    (set) => ({
      records: [],
      addRecord(record) {
        set((s) => ({ records: [record, ...s.records] }));
      },
    }),
    { name: 'webflusion-bookings' }
  )
);
