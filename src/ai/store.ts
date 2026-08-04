import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { generateContent } from './contentGenerator';
import { processDesignCommand } from './designAssistant';
import { inferFromText } from './inference';
import { buildWizardSteps, getAnswerValue, setAnswerValue } from './wizardSteps';
import { themeToBrandColors, themeToDesign, ThemeSuggestion } from './themeSuggestions';
import {
  ChatMessage,
  defaultAnswers,
  defaultDesign,
  PersonalizationAnswers,
  PersonalizationState,
} from './types';

interface PersonalizationStore extends PersonalizationState {
  inferredFields: string[];
  initProject: (projectId: string) => void;
  submitAnswer: (field: string, value: string | string[]) => void;
  submitIntro: (text: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToReview: () => void;
  goToPreview: () => void;
  editField: (field: string, value: string | string[]) => void;
  sendDesignCommand: (command: string) => void;
  applyTheme: (theme: ThemeSuggestion) => void;
  regenerateContent: () => void;
  getSteps: () => ReturnType<typeof buildWizardSteps>;
  getCurrentStep: () => ReturnType<typeof buildWizardSteps>[number] | null;
  reset: () => void;
}

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const welcomeMessage = (projectId: string): ChatMessage => ({
  id: uid(),
  role: 'assistant',
  content: `Welcome to your AI personalization studio! I'll help you customize this template before you buy. Tell me about your business, or we'll go step by step.`,
  timestamp: Date.now(),
});

function createInitialState(projectId: string): PersonalizationState {
  return {
    projectId,
    answers: { ...defaultAnswers, dynamicAnswers: {} },
    generatedContent: null,
    design: { ...defaultDesign },
    chatMessages: [],
    wizardMessages: [welcomeMessage(projectId)],
    currentStepIndex: 0,
    completedSteps: [],
    phase: 'wizard',
    lastSaved: null,
  };
}

export const usePersonalizationStore = create<PersonalizationStore>()(
  persist(
    (set, get) => ({
      ...createInitialState(''),
      inferredFields: [],

      initProject(projectId) {
        const stored = get();
        if (stored.projectId === projectId && stored.answers.businessName) {
          set({ projectId });
          return;
        }
        set({ ...createInitialState(projectId), inferredFields: [] });
      },

      getSteps() {
        const { answers, inferredFields } = get();
        return buildWizardSteps(answers, inferredFields);
      },

      getCurrentStep() {
        const steps = get().getSteps();
        const idx = get().currentStepIndex;
        return steps[idx] ?? null;
      },

      submitIntro(text) {
        const { answers, wizardMessages, inferredFields } = get();
        const inference = inferFromText(text, answers);
        const newAnswers = { ...answers, ...inference.updates } as PersonalizationAnswers;
        const content = generateContent(newAnswers);

        const userMsg: ChatMessage = { id: uid(), role: 'user', content: text, timestamp: Date.now() };
        const assistantMsg: ChatMessage = {
          id: uid(),
          role: 'assistant',
          content: inference.assistantReply,
          timestamp: Date.now(),
        };

        set({
          answers: newAnswers,
          generatedContent: content,
          inferredFields: [...new Set([...inferredFields, ...inference.inferredFields])],
          wizardMessages: [...wizardMessages, userMsg, assistantMsg],
          currentStepIndex: 1,
          lastSaved: Date.now(),
        });
      },

      submitAnswer(field, value) {
        const { answers, wizardMessages, currentStepIndex, completedSteps } = get();
        let newAnswers = setAnswerValue(answers, field, value);

        if (field === 'brandColors' && typeof value === 'string') {
          try {
            newAnswers = { ...newAnswers, brandColors: JSON.parse(value) };
          } catch {
            /* keep parsed value from setAnswerValue */
          }
        }
        if (field === 'socialLinks' && typeof value === 'string') {
          try {
            newAnswers = { ...newAnswers, socialLinks: JSON.parse(value) };
          } catch {
            /* ignore */
          }
        }
        if (field === 'workingHours' && typeof value === 'string') {
          try {
            newAnswers = { ...newAnswers, workingHours: JSON.parse(value) };
          } catch {
            /* ignore */
          }
        }
        if (field === 'logo' && typeof value === 'string' && value.startsWith('data:')) {
          newAnswers = { ...newAnswers, logo: value };
        }

        if (field === 'businessType' && typeof value === 'string') {
          newAnswers = { ...newAnswers, businessType: value as PersonalizationAnswers['businessType'] };
        }

        const content = generateContent(newAnswers);
        const step = get().getCurrentStep();
        const display =
          typeof value === 'string'
            ? value
            : Array.isArray(value)
              ? value.join(', ')
              : getAnswerValue(newAnswers, field);

        const userMsg: ChatMessage = { id: uid(), role: 'user', content: display || '(skipped)', timestamp: Date.now() };

        set({
          answers: newAnswers,
          generatedContent: content,
          wizardMessages: [...wizardMessages, userMsg],
          currentStepIndex: currentStepIndex + 1,
          completedSteps: step ? [...completedSteps, step.id] : completedSteps,
          lastSaved: Date.now(),
        });

        const nextStep = buildWizardSteps(newAnswers, get().inferredFields)[currentStepIndex + 1];
        if (nextStep) {
          set((s) => ({
            wizardMessages: [
              ...s.wizardMessages,
              { id: uid(), role: 'assistant', content: nextStep.question, timestamp: Date.now() },
            ],
          }));
        }
      },

      nextStep() {
        set((s) => ({ currentStepIndex: s.currentStepIndex + 1 }));
      },

      prevStep() {
        set((s) => ({ currentStepIndex: Math.max(0, s.currentStepIndex - 1) }));
      },

      goToReview() {
        const { answers } = get();
        set({
          phase: 'review',
          generatedContent: generateContent(answers),
          lastSaved: Date.now(),
        });
      },

      goToPreview() {
        const { answers } = get();
        set({
          phase: 'preview',
          generatedContent: generateContent(answers),
          lastSaved: Date.now(),
        });
      },

      editField(field, value) {
        const newAnswers = setAnswerValue(get().answers, field, value);
        set({
          answers: newAnswers,
          generatedContent: generateContent(newAnswers),
          lastSaved: Date.now(),
        });
      },

      sendDesignCommand(command) {
        const { answers, design, chatMessages, generatedContent } = get();
        const result = processDesignCommand(command, answers, design);

        const userMsg: ChatMessage = { id: uid(), role: 'user', content: command, timestamp: Date.now() };
        const assistantMsg: ChatMessage = { id: uid(), role: 'assistant', content: result.reply, timestamp: Date.now() };

        set({
          design: result.design ? { ...design, ...result.design } : design,
          answers: result.brandColors
            ? { ...answers, brandColors: { ...answers.brandColors, ...result.brandColors } }
            : answers,
          generatedContent: generatedContent
            ? { ...generatedContent, ...result.content }
            : generateContent(answers),
          chatMessages: [...chatMessages, userMsg, assistantMsg],
          lastSaved: Date.now(),
        });
      },

      applyTheme(theme) {
        const { answers } = get();
        const brandColors = themeToBrandColors(theme);
        const design = themeToDesign(theme);
        set({
          answers: { ...answers, brandColors },
          design,
          lastSaved: Date.now(),
        });
      },

      regenerateContent() {
        const { answers } = get();
        set({ generatedContent: generateContent(answers), lastSaved: Date.now() });
      },

      reset() {
        const { projectId } = get();
        set({ ...createInitialState(projectId), inferredFields: [] });
      },
    }),
    {
      name: 'webflusion-ai-personalization',
      partialize: (state) => ({
        projectId: state.projectId,
        answers: state.answers,
        generatedContent: state.generatedContent,
        design: state.design,
        chatMessages: state.chatMessages,
        wizardMessages: state.wizardMessages,
        currentStepIndex: state.currentStepIndex,
        completedSteps: state.completedSteps,
        phase: state.phase,
        lastSaved: state.lastSaved,
        inferredFields: state.inferredFields,
      }),
    }
  )
);

export function getTextLogo(businessName: string): string {
  if (!businessName) return 'LOGO';
  const words = businessName.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
