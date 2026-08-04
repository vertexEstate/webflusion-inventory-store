import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-white text-black hover:bg-gray-200',
  secondary: 'border border-[#222] bg-[#0A0A0A] text-gray-300 hover:bg-[#111] hover:text-white',
  ghost: 'text-gray-400 hover:text-white hover:bg-white/5',
  accent: 'bg-wfaccent text-black hover:bg-yellow-400',
};

const sizes = {
  sm: 'px-3 py-1.5 text-[9px]',
  md: 'px-4 py-2 text-[10px]',
  lg: 'px-6 py-3 text-[10px]',
};

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold uppercase tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      {children}
    </button>
  );
}
