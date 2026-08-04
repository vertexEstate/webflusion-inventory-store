import { Project } from '../data/inventory';
import { BusinessType, PersonalizationAnswers, defaultAnswers } from './types';
import { SUGGESTED_COLORS } from './placeholderImages';

const INDUSTRY_TO_TYPE: Record<string, BusinessType> = {
  'Real Estate': 'Real Estate',
  Ecommerce: 'Ecommerce Store',
  Restaurant: 'Restaurant',
  Finance: 'Finance',
  Healthcare: 'Clinic',
  Education: 'Education',
  Creative: 'Freelancer',
  Travel: 'Travel Agency',
  'AI SaaS': 'Software Company',
};

export function getDemoAnswersForProject(project: Project): PersonalizationAnswers {
  const businessType = INDUSTRY_TO_TYPE[project.industry] ?? 'Other';
  const colors = SUGGESTED_COLORS[businessType];

  return {
    ...defaultAnswers,
    businessName: project.name,
    tagline: `Premium ${project.industry} experience`,
    businessType,
    description: `${project.name} is a ${project.category.toLowerCase()} template crafted for ${project.industry.toLowerCase()} businesses. Built with ${project.stack.slice(0, 2).join(' and ')}.`,
    email: `hello@${project.id}.webflusion.app`,
    phone: '+1 (555) 123-4567',
    city: 'Your City',
    country: 'Your Country',
    brandColors: { primary: colors.primary, secondary: colors.secondary, accent: '#1A1A1A' },
    dynamicAnswers: {},
  };
}

export function getPreviewUrl(project: Project): string {
  return `${project.id}.webflusion.app`;
}
