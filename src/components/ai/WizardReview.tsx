import React from 'react';
import { EditIcon } from 'lucide-react';
import { PersonalizationAnswers } from '../../ai/types';
import { getMissingFields } from '../../ai/wizardSteps';
import { getTextLogo, usePersonalizationStore } from '../../ai/store';
import { SampleContentBadge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface WizardReviewProps {
  answers: PersonalizationAnswers;
  onConfirm: () => void;
  onEdit: () => void;
}

export function WizardReview({ answers, onConfirm, onEdit }: WizardReviewProps) {
  const missing = getMissingFields(answers);
  const generatedContent = usePersonalizationStore((s) => s.generatedContent);

  const rows = [
    { label: 'Business Name', value: answers.businessName || '—' },
    { label: 'Industry', value: answers.businessType || '—' },
    { label: 'Logo', value: answers.logo ? 'Uploaded' : `Text logo: ${getTextLogo(answers.businessName)}` },
    { label: 'Primary Color', value: answers.brandColors.primary, color: answers.brandColors.primary },
    { label: 'Location', value: [answers.city, answers.country].filter(Boolean).join(', ') || '—' },
    { label: 'Contact', value: answers.email || answers.phone || '—' },
    {
      label: 'Generated Content',
      value: generatedContent
        ? `Hero, About, ${generatedContent.services.length} services, ${generatedContent.testimonials.length} testimonials`
        : '—',
    },
    { label: 'Uploaded Images', value: answers.logo ? 'Logo uploaded' : 'Using industry placeholders' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-wfaccent">Final Review</p>
        <h2 className="mt-2 font-display text-2xl text-white">Review your personalized site</h2>
        <p className="mt-2 text-sm text-gray-500">Confirm details before generating your final preview.</p>
      </div>

      <div className="space-y-0 border border-[#1A1A1A]">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between border-b border-[#1A1A1A] px-4 py-3 last:border-0">
            <span className="text-[10px] uppercase tracking-widest text-gray-500">{row.label}</span>
            <div className="flex items-center gap-2 text-sm text-white">
              {'color' in row && row.color && (
                <span className="inline-block h-4 w-4 rounded-full border border-[#333]" style={{ backgroundColor: row.color }} />
              )}
              {row.value}
            </div>
          </div>
        ))}
      </div>

      {missing.length > 0 && (
        <div className="border border-wfaccent/20 bg-wfaccent/5 p-4">
          <p className="text-[10px] uppercase tracking-widest text-wfaccent">Missing Information</p>
          <p className="mt-1 text-sm text-gray-400">{missing.join(', ')} — you can still preview with AI-generated placeholders.</p>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-gray-500">
        <SampleContentBadge />
        <span>Sample testimonials, stats, and listings are clearly marked in the preview.</span>
      </div>

      <div className="flex gap-3">
        <Button variant="primary" onClick={onConfirm}>
          Generate Final Preview
        </Button>
        <Button variant="secondary" onClick={onEdit}>
          <EditIcon className="h-3 w-3" /> Continue Editing
        </Button>
      </div>
    </div>
  );
}
