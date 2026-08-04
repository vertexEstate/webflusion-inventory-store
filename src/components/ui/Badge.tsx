import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'sample' | 'accent';
  className?: string;
}

const styles = {
  default: 'border-white/20 text-white',
  sample: 'border-wfaccent/40 bg-wfaccent/10 text-wfaccent',
  accent: 'border-wfaccent/30 text-wfaccent',
};

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 text-[8px] uppercase tracking-widest ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function SampleContentBadge() {
  return <Badge variant="sample">Sample Content</Badge>;
}
