import { BusinessType, DesignPreferences } from './types';
import { SUGGESTED_COLORS } from './placeholderImages';

export interface ThemeSuggestion {
  id: string;
  name: string;
  tag: string;
  primary: string;
  secondary: string;
  accent: string;
  theme: DesignPreferences['theme'];
  fontStyle: DesignPreferences['fontStyle'];
  recommended?: boolean;
}

const UNIVERSAL_THEMES: ThemeSuggestion[] = [
  {
    id: 'premium-gold',
    name: 'Premium Gold',
    tag: 'Luxury',
    primary: '#EAB308',
    secondary: '#FFFFFF',
    accent: '#0A0A0A',
    theme: 'premium-dark',
    fontStyle: 'elegant',
    recommended: true,
  },
  {
    id: 'midnight',
    name: 'Midnight',
    tag: 'Dark',
    primary: '#6366F1',
    secondary: '#E0E7FF',
    accent: '#030712',
    theme: 'dark',
    fontStyle: 'modern',
  },
  {
    id: 'clean-white',
    name: 'Clean White',
    tag: 'Light',
    primary: '#18181B',
    secondary: '#71717A',
    accent: '#FAFAFA',
    theme: 'light',
    fontStyle: 'modern',
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    tag: 'Trust',
    primary: '#0EA5E9',
    secondary: '#FFFFFF',
    accent: '#0C4A6E',
    theme: 'premium-dark',
    fontStyle: 'modern',
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    tag: 'Natural',
    primary: '#10B981',
    secondary: '#ECFDF5',
    accent: '#064E3B',
    theme: 'dark',
    fontStyle: 'classic',
  },
];

const INDUSTRY_THEMES: Partial<Record<BusinessType, ThemeSuggestion[]>> = {
  'Real Estate': [
    {
      id: 're-luxury',
      name: 'Luxury Estates',
      tag: 'AI Pick',
      primary: '#C9A962',
      secondary: '#F5F0E6',
      accent: '#1C1C1C',
      theme: 'premium-dark',
      fontStyle: 'elegant',
      recommended: true,
    },
    {
      id: 're-modern',
      name: 'Modern Living',
      tag: 'Contemporary',
      primary: '#334155',
      secondary: '#F8FAFC',
      accent: '#0F172A',
      theme: 'light',
      fontStyle: 'modern',
    },
    {
      id: 're-classic',
      name: 'Classic Broker',
      tag: 'Traditional',
      primary: '#1E3A5F',
      secondary: '#C9A962',
      accent: '#0F172A',
      theme: 'dark',
      fontStyle: 'classic',
    },
  ],
  Restaurant: [
    {
      id: 'rest-warm',
      name: 'Warm Bistro',
      tag: 'AI Pick',
      primary: '#D4522A',
      secondary: '#FFF7ED',
      accent: '#2D1810',
      theme: 'premium-dark',
      fontStyle: 'elegant',
      recommended: true,
    },
    {
      id: 'rest-elegant',
      name: 'Fine Dining',
      tag: 'Upscale',
      primary: '#92400E',
      secondary: '#FEF3C7',
      accent: '#1C1917',
      theme: 'dark',
      fontStyle: 'classic',
    },
    {
      id: 'rest-fresh',
      name: 'Fresh & Light',
      tag: 'Casual',
      primary: '#EA580C',
      secondary: '#44403C',
      accent: '#FFFBEB',
      theme: 'light',
      fontStyle: 'modern',
    },
  ],
  'Law Firm': [
    {
      id: 'law-trust',
      name: 'Trusted Counsel',
      tag: 'AI Pick',
      primary: '#1E3A5F',
      secondary: '#C9A962',
      accent: '#0F172A',
      theme: 'premium-dark',
      fontStyle: 'classic',
      recommended: true,
    },
    {
      id: 'law-executive',
      name: 'Executive',
      tag: 'Corporate',
      primary: '#374151',
      secondary: '#F9FAFB',
      accent: '#111827',
      theme: 'light',
      fontStyle: 'classic',
    },
  ],
  'Software Company': [
    {
      id: 'tech-startup',
      name: 'Tech Startup',
      tag: 'AI Pick',
      primary: '#3B82F6',
      secondary: '#DBEAFE',
      accent: '#0F172A',
      theme: 'premium-dark',
      fontStyle: 'modern',
      recommended: true,
    },
    {
      id: 'tech-saas',
      name: 'SaaS Purple',
      tag: 'Modern',
      primary: '#8B5CF6',
      secondary: '#EDE9FE',
      accent: '#1E1B4B',
      theme: 'dark',
      fontStyle: 'modern',
    },
  ],
  Clinic: [
    {
      id: 'health-calm',
      name: 'Calm Care',
      tag: 'AI Pick',
      primary: '#14B8A6',
      secondary: '#F0FDFA',
      accent: '#134E4A',
      theme: 'light',
      fontStyle: 'modern',
      recommended: true,
    },
    {
      id: 'health-clinical',
      name: 'Clinical Blue',
      tag: 'Medical',
      primary: '#2563EB',
      secondary: '#EFF6FF',
      accent: '#1E3A8A',
      theme: 'light',
      fontStyle: 'classic',
    },
  ],
  Gym: [
    {
      id: 'gym-power',
      name: 'Power Red',
      tag: 'AI Pick',
      primary: '#EF4444',
      secondary: '#FFFFFF',
      accent: '#1C1C1C',
      theme: 'premium-dark',
      fontStyle: 'modern',
      recommended: true,
    },
    {
      id: 'gym-neon',
      name: 'Neon Energy',
      tag: 'Bold',
      primary: '#A3E635',
      secondary: '#FFFFFF',
      accent: '#0A0A0A',
      theme: 'dark',
      fontStyle: 'modern',
    },
  ],
  Salon: [
    {
      id: 'salon-blush',
      name: 'Blush Beauty',
      tag: 'AI Pick',
      primary: '#EC4899',
      secondary: '#FDF2F8',
      accent: '#500724',
      theme: 'light',
      fontStyle: 'elegant',
      recommended: true,
    },
  ],
  'Ecommerce Store': [
    {
      id: 'shop-fresh',
      name: 'Fresh Market',
      tag: 'AI Pick',
      primary: '#10B981',
      secondary: '#ECFDF5',
      accent: '#064E3B',
      theme: 'light',
      fontStyle: 'modern',
      recommended: true,
    },
  ],
  Finance: [
    {
      id: 'finance-trust',
      name: 'Wealth Trust',
      tag: 'AI Pick',
      primary: '#1D4ED8',
      secondary: '#C9A962',
      accent: '#172554',
      theme: 'premium-dark',
      fontStyle: 'classic',
      recommended: true,
    },
  ],
};

export function getThemeSuggestions(businessType: BusinessType | ''): ThemeSuggestion[] {
  const industry = businessType ? INDUSTRY_THEMES[businessType] : undefined;
  const base = industry ?? [];
  const industryDefault = businessType ? SUGGESTED_COLORS[businessType] : null;

  const merged: ThemeSuggestion[] = [...base];

  if (industryDefault && !merged.some((t) => t.recommended)) {
    merged.unshift({
      id: `${businessType}-default`.toLowerCase().replace(/\s+/g, '-'),
      name: 'Industry Default',
      tag: 'AI Pick',
      primary: industryDefault.primary,
      secondary: industryDefault.secondary,
      accent: '#1A1A1A',
      theme: 'premium-dark',
      fontStyle: 'elegant',
      recommended: true,
    });
  }

  for (const theme of UNIVERSAL_THEMES) {
    if (!merged.some((t) => t.id === theme.id)) {
      merged.push(theme);
    }
  }

  return merged.slice(0, 6);
}

export function themeToBrandColors(theme: ThemeSuggestion) {
  return { primary: theme.primary, secondary: theme.secondary, accent: theme.accent };
}

export function themeToDesign(theme: ThemeSuggestion): DesignPreferences {
  return {
    theme: theme.theme,
    fontStyle: theme.fontStyle,
    luxuryLevel: theme.theme === 'premium-dark' ? 5 : theme.theme === 'light' ? 2 : 3,
  };
}
