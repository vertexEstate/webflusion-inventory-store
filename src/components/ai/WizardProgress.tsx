import React from 'react';
import { motion } from 'framer-motion';

interface WizardProgressProps {
  current: number;
  total: number;
}

export function WizardProgress({ current, total }: WizardProgressProps) {
  const pct = total > 0 ? Math.min(100, ((current + 1) / total) * 100) : 0;

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500">
          Step {Math.min(current + 1, total)} of {total}
        </span>
        <span className="text-[9px] text-gray-600">{Math.round(pct)}%</span>
      </div>
      <div className="h-px w-full bg-[#1A1A1A]">
        <motion.div
          className="h-px bg-wfaccent"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
