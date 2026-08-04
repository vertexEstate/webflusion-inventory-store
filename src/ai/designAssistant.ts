import { BrandColors, DesignPreferences, GeneratedContent, PersonalizationAnswers } from './types';
import { regenerateSection } from './contentGenerator';

export interface DesignCommandResult {
  design?: Partial<DesignPreferences>;
  brandColors?: Partial<BrandColors>;
  content?: Partial<GeneratedContent>;
  reply: string;
}

export function processDesignCommand(
  command: string,
  answers: PersonalizationAnswers,
  design: DesignPreferences
): DesignCommandResult {
  const lower = command.toLowerCase();

  if (/premium|luxury|high.?end|elegant/.test(lower)) {
    return {
      design: { theme: 'premium-dark', fontStyle: 'elegant', luxuryLevel: 5 },
      reply: 'Applied a premium luxury aesthetic — refined typography, deeper contrasts, and elevated spacing.',
    };
  }

  if (/dark|night|black/.test(lower)) {
    return {
      design: { theme: 'dark', fontStyle: design.fontStyle, luxuryLevel: design.luxuryLevel },
      brandColors: { primary: answers.brandColors.primary, secondary: '#FFFFFF', accent: '#0A0A0A' },
      reply: 'Switched to a dark theme with crisp white accents.',
    };
  }

  if (/light|bright|white/.test(lower)) {
    return {
      design: { theme: 'light', fontStyle: 'modern', luxuryLevel: 2 },
      brandColors: { primary: answers.brandColors.primary, secondary: '#1A1A1A', accent: '#F5F5F5' },
      reply: 'Applied a clean light theme for a fresh, modern look.',
    };
  }

  const colorMatch = lower.match(/(?:use|make|change to|switch to)\s+(blue|red|green|gold|purple|pink|teal|orange|yellow|navy|emerald|indigo)/);
  if (colorMatch || /blue branding|red branding|green branding/.test(lower)) {
    const colorMap: Record<string, string> = {
      blue: '#3B82F6',
      red: '#EF4444',
      green: '#10B981',
      gold: '#EAB308',
      purple: '#8B5CF6',
      pink: '#EC4899',
      teal: '#14B8A6',
      orange: '#F97316',
      yellow: '#EAB308',
      navy: '#1E3A5F',
      emerald: '#059669',
      indigo: '#6366F1',
    };
    const key = colorMatch?.[1] ?? (lower.includes('blue') ? 'blue' : 'gold');
    const primary = colorMap[key] ?? '#EAB308';
    return {
      brandColors: { primary, secondary: answers.brandColors.secondary, accent: answers.brandColors.accent },
      reply: `Updated branding to use ${key} as the primary color.`,
    };
  }

  if (/font|typography|modern font|classic font|elegant font/.test(lower)) {
    const fontStyle = /classic|serif|traditional/.test(lower)
      ? 'classic'
      : /modern|sans|clean/.test(lower)
        ? 'modern'
        : 'elegant';
    return {
      design: { ...design, fontStyle: fontStyle as DesignPreferences['fontStyle'] },
      reply: `Typography updated to a ${fontStyle} style.`,
    };
  }

  if (/rewrite hero|new hero|change hero|hero section/.test(lower)) {
    const content = regenerateSection('hero', answers);
    return {
      content,
      reply: 'Hero section rewritten with fresh, industry-specific copy.',
    };
  }

  if (/improve cta|better cta|stronger cta|call to action/.test(lower)) {
    const ctas = ['Get Started Today', 'Book Your Free Consultation', 'Claim Your Spot', 'Start Now — Limited Availability'];
    const ctaPrimary = ctas[Math.floor(Math.random() * ctas.length)];
    return {
      content: { ctaPrimary, ctaSecondary: 'See How It Works' },
      reply: `CTA updated to "${ctaPrimary}" for stronger conversion.`,
    };
  }

  if (/modern|contemporary|minimal/.test(lower)) {
    return {
      design: { theme: 'premium-dark', fontStyle: 'modern', luxuryLevel: 4 },
      reply: 'Applied a modern, minimal design with clean lines and bold typography.',
    };
  }

  if (/about|mission|vision/.test(lower)) {
    return {
      content: regenerateSection('about', answers),
      reply: 'About section refreshed with updated mission and vision copy.',
    };
  }

  if (/testimonial|review/.test(lower)) {
    return {
      content: regenerateSection('testimonials', answers),
      reply: 'Generated new sample testimonials — marked as Sample Content.',
    };
  }

  if (/faq|questions/.test(lower)) {
    return {
      content: regenerateSection('faqs', answers),
      reply: 'FAQs updated with industry-relevant questions and answers.',
    };
  }

  if (/service|feature/.test(lower)) {
    return {
      content: regenerateSection('services', answers),
      reply: 'Services and features sections updated.',
    };
  }

  return {
    reply: 'I can help with: "Make it premium", "Use dark colors", "Use blue branding", "Change fonts", "Rewrite hero", "Improve CTA", or "Make it modern". What would you like?',
  };
}
