import React, { useState } from 'react';
import {
  CalendarIcon,
  DownloadIcon,
  ExternalLinkIcon,
  MessageSquareIcon,
  SaveIcon,
  ShareIcon,
  ShoppingCartIcon,
  GlobeIcon,
  FileOutputIcon,
} from 'lucide-react';
import { Project } from '../../data/inventory';
import { Button } from '../ui/Button';

interface WizardFinalActionsProps {
  project: Project;
  businessName: string;
  onContinueEditing: () => void;
}

export function WizardFinalActions({ project, businessName, onContinueEditing }: WizardFinalActionsProps) {
  const [saved, setSaved] = useState(false);
  const [shared, setShared] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: `${businessName} Demo`, url });
    } else {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const actions = [
    { label: 'Buy Template', icon: ShoppingCartIcon, variant: 'primary' as const, primary: true },
    { label: 'Continue Editing', icon: MessageSquareIcon, variant: 'secondary' as const, onClick: onContinueEditing },
    { label: saved ? 'Saved!' : 'Save Demo', icon: SaveIcon, variant: 'secondary' as const, onClick: handleSave },
    { label: shared ? 'Link Copied!' : 'Share Preview', icon: ShareIcon, variant: 'secondary' as const, onClick: handleShare },
    { label: 'Download PDF Preview', icon: DownloadIcon, variant: 'secondary' as const, onClick: () => window.print() },
    { label: 'Request Customization', icon: MessageSquareIcon, variant: 'secondary' as const },
    { label: 'Purchase & Publish', icon: CalendarIcon, variant: 'accent' as const },
    { label: 'Connect Domain', icon: GlobeIcon, variant: 'secondary' as const },
    { label: 'Export Data', icon: FileOutputIcon, variant: 'secondary' as const },
  ];

  return (
    <div className="border border-[#1A1A1A] bg-[#050505] p-6">
      <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Your demo is ready</p>
      <h2 className="mt-2 font-display text-2xl text-white">{businessName || project.name}</h2>
      <p className="mt-2 text-sm text-gray-500">
        Personalized preview for <span className="text-white">{project.name}</span> — ${project.price.toLocaleString()}
      </p>

      <div className="mt-4 border border-wfaccent/20 bg-wfaccent/5 p-4">
        <p className="text-[10px] uppercase tracking-widest text-wfaccent">Important</p>
        <p className="mt-2 text-xs leading-relaxed text-gray-400">
          This demo uses sample content for preview only. When you purchase, our team will contact you to collect your
          details and create your real website with a brand-new custom design.
        </p>
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {actions.map((action) => (
          <Button
            key={action.label}
            variant={action.variant}
            size="md"
            className="w-full justify-start"
            onClick={action.onClick}>
            <action.icon className="h-3.5 w-3.5" />
            {action.label}
          </Button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-[#1A1A1A] pt-4">
        <ExternalLinkIcon className="h-3 w-3 text-gray-600" />
        <span className="text-[9px] uppercase tracking-widest text-gray-600">
          Preview powered by Webflusion AI
        </span>
      </div>
    </div>
  );
}
