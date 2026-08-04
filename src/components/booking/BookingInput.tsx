import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, SkipForwardIcon } from 'lucide-react';
import { BookingStep } from '../../booking/types';
import { Input, Textarea } from '../ui/Input';

interface BookingInputProps {
  step: BookingStep;
  onSubmit: (value: string) => void;
}

export function BookingInputField({ step, onSubmit }: BookingInputProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    setValue('');
  }, [step.id]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (step.inputType === 'select') {
      if (value) onSubmit(value);
      return;
    }
    if (value.trim() || step.optional) onSubmit(value.trim());
  };

  const skip = () => onSubmit('');

  return (
    <AnimatePresence mode="wait">
      <motion.form
        key={step.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        onSubmit={handleSubmit}
        className="mt-4 space-y-4">
        {step.inputType === 'textarea' && (
          <Textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={step.placeholder}
            rows={step.id === 'intro' ? 3 : 4}
          />
        )}
        {(step.inputType === 'text' || step.inputType === 'email' || step.inputType === 'tel') && (
          <Input
            type={step.inputType}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={step.placeholder}
          />
        )}
        {step.inputType === 'select' && (
          <div className="flex flex-wrap gap-2">
            {step.options?.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onSubmit(opt)}
                className={`border px-4 py-2 text-[10px] uppercase tracking-widest transition ${
                  value === opt
                    ? 'border-wfaccent bg-wfaccent/10 text-white'
                    : 'border-[#222] text-gray-400 hover:border-white/30 hover:text-white'
                }`}>
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {step.inputType !== 'select' && (
            <button
              type="submit"
              disabled={!step.optional && !value.trim()}
              className="inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-widest text-black transition hover:bg-gray-200 disabled:opacity-40">
              Continue <ArrowRightIcon className="h-3.5 w-3.5" />
            </button>
          )}
          {step.optional && (
            <button
              type="button"
              onClick={skip}
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-500 hover:text-white">
              <SkipForwardIcon className="h-3.5 w-3.5" /> Skip
            </button>
          )}
        </div>
      </motion.form>
    </AnimatePresence>
  );
}
