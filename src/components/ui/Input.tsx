import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && <label className="mb-2 block text-[9px] uppercase tracking-widest text-gray-500">{label}</label>}
      <input
        className={`w-full border border-[#1A1A1A] bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-colors focus:border-white/30 ${className}`}
        {...props}
      />
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function Textarea({ label, className = '', ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && <label className="mb-2 block text-[9px] uppercase tracking-widest text-gray-500">{label}</label>}
      <textarea
        className={`w-full resize-none border border-[#1A1A1A] bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-colors focus:border-white/30 ${className}`}
        rows={4}
        {...props}
      />
    </div>
  );
}
