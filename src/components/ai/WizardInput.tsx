import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, SkipForwardIcon } from 'lucide-react';
import { WizardStep } from '../../ai/types';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';

interface WizardInputProps {
  step: WizardStep;
  onSubmit: (value: string | string[]) => void;
  onSkip?: () => void;
}

export function WizardInputField({ step, onSubmit, onSkip }: WizardInputProps) {
  const [value, setValue] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [social, setSocial] = useState({ instagram: '', facebook: '', linkedin: '', twitter: '' });
  const [colors, setColors] = useState({ primary: '#EAB308', secondary: '#FFFFFF' });
  const [logoPreview, setLogoPreview] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setValue('');
    setSelected([]);
    inputRef.current?.focus();
  }, [step.id]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    switch (step.inputType) {
      case 'multiselect':
        if (selected.length) onSubmit(selected);
        break;
      case 'select':
        if (value) onSubmit(value);
        break;
      case 'social':
        onSubmit(JSON.stringify(social));
        break;
      case 'color':
        onSubmit(JSON.stringify({ primary: colors.primary, secondary: colors.secondary, accent: '#1A1A1A' }));
        break;
      case 'file':
        onSubmit(logoPreview || '');
        break;
      case 'hours':
        onSubmit(JSON.stringify({ Mon: '9–6', Tue: '9–6', Wed: '9–6', Thu: '9–6', Fri: '9–6', Sat: '10–4', Sun: 'Closed' }));
        break;
      default:
        if (value.trim() || step.optional) onSubmit(value.trim());
    }
  };

  const toggleSelect = (opt: string) => {
    setSelected((prev) => (prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setLogoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.form
        key={step.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
        onSubmit={handleSubmit}
        className="mt-4 space-y-4">
        {step.inputType === 'textarea' && (
          <Textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={step.placeholder}
            autoFocus
          />
        )}

        {['text', 'email', 'tel', 'url'].includes(step.inputType) && (
          <Input
            type={step.inputType === 'text' ? 'text' : step.inputType}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={step.placeholder}
            autoFocus
          />
        )}

        {step.inputType === 'select' && step.options && (
          <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto">
            {step.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setValue(opt);
                  onSubmit(opt);
                }}
                className={`border px-3 py-2.5 text-left text-[10px] uppercase tracking-widest transition-colors ${
                  value === opt ? 'border-wfaccent bg-wfaccent/10 text-white' : 'border-[#1A1A1A] text-gray-400 hover:border-white/20'
                }`}>
                {opt}
              </button>
            ))}
          </div>
        )}

        {step.inputType === 'multiselect' && step.options && (
          <div className="grid grid-cols-2 gap-2">
            {step.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => toggleSelect(opt)}
                className={`border px-3 py-2.5 text-left text-[10px] uppercase tracking-widest transition-colors ${
                  selected.includes(opt) ? 'border-wfaccent bg-wfaccent/10 text-white' : 'border-[#1A1A1A] text-gray-400 hover:border-white/20'
                }`}>
                {opt}
              </button>
            ))}
          </div>
        )}

        {step.inputType === 'file' && (
          <div className="space-y-3">
            <input type="file" accept="image/*" onChange={handleFile} className="text-xs text-gray-400" />
            {logoPreview && <img src={logoPreview} alt="Logo preview" className="h-16 w-16 object-contain" />}
          </div>
        )}

        {step.inputType === 'color' && (
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-xs text-gray-400">
              Primary
              <input type="color" value={colors.primary} onChange={(e) => setColors((c) => ({ ...c, primary: e.target.value }))} />
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-400">
              Secondary
              <input type="color" value={colors.secondary} onChange={(e) => setColors((c) => ({ ...c, secondary: e.target.value }))} />
            </label>
          </div>
        )}

        {step.inputType === 'social' && (
          <div className="space-y-2">
            {(['instagram', 'facebook', 'linkedin', 'twitter'] as const).map((platform) => (
              <Input
                key={platform}
                placeholder={`${platform} URL (optional)`}
                value={social[platform]}
                onChange={(e) => setSocial((s) => ({ ...s, [platform]: e.target.value }))}
              />
            ))}
          </div>
        )}

        {!['select'].includes(step.inputType) && (
          <div className="flex gap-2">
            <Button type="submit" variant="primary" size="md">
              Continue <ArrowRightIcon className="h-3 w-3" />
            </Button>
            {step.optional && onSkip && (
              <Button type="button" variant="ghost" size="md" onClick={onSkip}>
                <SkipForwardIcon className="h-3 w-3" /> Skip
              </Button>
            )}
          </div>
        )}
      </motion.form>
    </AnimatePresence>
  );
}
