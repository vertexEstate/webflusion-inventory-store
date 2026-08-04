import { DYNAMIC_STEPS, GENERAL_STEPS } from './businessTypes';
import { shouldSkipStep } from './inference';
import { BusinessType, PersonalizationAnswers, WizardStep } from './types';

export function buildWizardSteps(answers: PersonalizationAnswers, inferredFields: string[]): WizardStep[] {
  const general = GENERAL_STEPS.filter((step) => {
    if (step.id === 'intro') return true;
    if (step.id === 'description' && answers.description) return false;
    return !shouldSkipStep(step.id, step.field as string, answers, inferredFields);
  });

  const dynamic =
    answers.businessType && answers.businessType in DYNAMIC_STEPS
      ? DYNAMIC_STEPS[answers.businessType as BusinessType].filter((step) => {
          const key = step.id;
          const val = answers.dynamicAnswers[key];
          return !val || (Array.isArray(val) && val.length === 0);
        })
      : [];

  return [...general, ...dynamic];
}

export function getAnswerValue(answers: PersonalizationAnswers, field: string): string {
  if (field.startsWith('dynamic:')) {
    const key = field.replace('dynamic:', '');
    const val = answers.dynamicAnswers[key];
    return Array.isArray(val) ? val.join(', ') : val ?? '';
  }
  const v = answers[field as keyof PersonalizationAnswers];
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object') return JSON.stringify(v);
  return '';
}

export function setAnswerValue(
  answers: PersonalizationAnswers,
  field: string,
  value: string | string[]
): PersonalizationAnswers {
  if (field.startsWith('dynamic:')) {
    const key = field.replace('dynamic:', '');
    return {
      ...answers,
      dynamicAnswers: { ...answers.dynamicAnswers, [key]: value },
    };
  }
  return { ...answers, [field]: value } as PersonalizationAnswers;
}

export function getMissingFields(answers: PersonalizationAnswers): string[] {
  const required = ['businessName', 'businessType', 'email', 'phone'];
  const missing: string[] = [];
  for (const f of required) {
    const val = answers[f as keyof PersonalizationAnswers];
    if (!val || (typeof val === 'string' && !val.trim())) missing.push(f);
  }
  if (!answers.city) missing.push('city');
  return missing;
}
