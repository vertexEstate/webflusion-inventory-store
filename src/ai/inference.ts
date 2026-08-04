import { BusinessType, PersonalizationAnswers } from './types';
import { BUSINESS_TYPE_OPTIONS } from './businessTypes';
import { SUGGESTED_COLORS } from './placeholderImages';

const CITY_PATTERNS = /\b(?:in|at|from)\s+([A-Z][a-zA-Z\s]+?)(?:\.|,|$|\s+(?:that|which|we|I|and))/i;
const BUSINESS_TYPE_PATTERNS: { pattern: RegExp; type: BusinessType }[] = [
  { pattern: /real\s*estate|property|realtor|homes?/i, type: 'Real Estate' },
  { pattern: /restaurant|caf[eé]|dining|food/i, type: 'Restaurant' },
  { pattern: /marketing\s*agency|digital\s*marketing|seo\s*agency/i, type: 'Marketing Agency' },
  { pattern: /law\s*firm|attorney|lawyer|legal/i, type: 'Law Firm' },
  { pattern: /software|saas|tech\s*company|app\s*development/i, type: 'Software Company' },
  { pattern: /doctor|physician|medical\s*practice/i, type: 'Doctor' },
  { pattern: /clinic|dental|dermatology/i, type: 'Clinic' },
  { pattern: /hospital/i, type: 'Hospital' },
  { pattern: /gym|fitness|crossfit/i, type: 'Gym' },
  { pattern: /salon|beauty|spa|hair/i, type: 'Salon' },
  { pattern: /freelanc/i, type: 'Freelancer' },
  { pattern: /photograph/i, type: 'Photographer' },
  { pattern: /e-?commerce|online\s*store|shop/i, type: 'Ecommerce Store' },
  { pattern: /builder|construction|contractor/i, type: 'Builder' },
  { pattern: /architect/i, type: 'Architect' },
  { pattern: /car\s*dealer|automotive|dealership/i, type: 'Car Dealer' },
  { pattern: /travel\s*agency|tour\s*operator/i, type: 'Travel Agency' },
  { pattern: /school|education|academy|university|training/i, type: 'Education' },
  { pattern: /ngo|non-?profit|charity/i, type: 'NGO' },
  { pattern: /finance|financial|investment|insurance/i, type: 'Finance' },
];

export interface InferenceResult {
  updates: Partial<PersonalizationAnswers>;
  inferredFields: string[];
  assistantReply: string;
}

export function inferFromText(text: string, current: PersonalizationAnswers): InferenceResult {
  const updates: Partial<PersonalizationAnswers> = {};
  const inferredFields: string[] = [];
  const replies: string[] = [];

  for (const { pattern, type } of BUSINESS_TYPE_PATTERNS) {
    if (pattern.test(text) && !current.businessType) {
      updates.businessType = type;
      inferredFields.push('businessType');
      replies.push(`I detected you're in ${type}.`);
      break;
    }
  }

  const cityMatch = text.match(CITY_PATTERNS) ?? text.match(/\b(Islamabad|Karachi|Lahore|Dubai|London|New York)\b/i);
  if (cityMatch && !current.city) {
    updates.city = cityMatch[1]?.trim() ?? cityMatch[0];
    inferredFields.push('city');
    replies.push(`I've noted your location as ${updates.city}.`);
  }

  const companyMatch = text.match(
    /(?:run|own|started|founded|work at|company called|business called|named)\s+([A-Z][A-Za-z0-9\s&'.-]{2,40})/i
  );
  if (companyMatch && !current.businessName) {
    updates.businessName = companyMatch[1].trim();
    inferredFields.push('businessName');
    replies.push(`Got it — ${updates.businessName}.`);
  }

  if (!current.description && text.length > 20) {
    updates.description = text.trim();
    inferredFields.push('description');
  }

  const nameMatch = text.match(/(?:I'm|I am|my name is)\s+([A-Z][a-z]+)(?:\s+([A-Z][a-z]+))?/i);
  if (nameMatch) {
    if (!current.firstName) {
      updates.firstName = nameMatch[1];
      inferredFields.push('firstName');
    }
    if (nameMatch[2] && !current.lastName) {
      updates.lastName = nameMatch[2];
      inferredFields.push('lastName');
    }
  }

  if (updates.businessType && !current.brandColors?.primary) {
    const colors = SUGGESTED_COLORS[updates.businessType];
    updates.brandColors = { primary: colors.primary, secondary: colors.secondary, accent: '#1A1A1A' };
    inferredFields.push('brandColors');
  }

  const assistantReply =
    replies.length > 0
      ? replies.join(' ') + " I'll only ask for what's still missing."
      : "Thanks! Let's continue building your personalized site.";

  return { updates, inferredFields, assistantReply };
}

export function shouldSkipStep(
  stepId: string,
  field: string,
  answers: PersonalizationAnswers,
  inferredFields: string[]
): boolean {
  if (field === 'description' && stepId === 'description' && answers.description) return true;
  if (field === 'businessType' && answers.businessType) return true;
  if (field === 'city' && answers.city && inferredFields.includes('city')) return true;
  if (field === 'businessName' && answers.businessName && inferredFields.includes('businessName')) return true;
  if (field === 'firstName' && answers.firstName && inferredFields.includes('firstName')) return true;
  if (field === 'lastName' && answers.lastName && inferredFields.includes('lastName')) return true;
  return false;
}

export function isValidBusinessType(value: string): value is BusinessType {
  return BUSINESS_TYPE_OPTIONS.includes(value as BusinessType);
}
