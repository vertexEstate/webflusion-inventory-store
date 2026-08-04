import React from 'react';
import { SafeImage } from './SafeImage';

interface BrowserMockupProps {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  fallbackSrc?: string;
}

export function BrowserMockup({
  src,
  alt,
  url = 'webflusion.app',
  className = '',
  fallbackSrc,
}: BrowserMockupProps) {
  return (
    <div className={`overflow-hidden bg-[#0A0A0A] ${className}`}>
      <div className="flex items-center gap-2 border-b border-[#1A1A1A] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#333]" />
        <span className="h-2 w-2 rounded-full bg-[#333]" />
        <span className="h-2 w-2 rounded-full bg-[#333]" />
        <div className="ml-2 hidden flex-1 truncate px-3 py-0.5 text-[9px] uppercase tracking-widest text-gray-600 sm:block">
          {url}
        </div>
      </div>
      <div className="aspect-video w-full min-h-[180px] overflow-hidden bg-[#0A0A0A]">
        <SafeImage
          src={src}
          fallbackSrc={fallbackSrc}
          alt={alt}
          className="block h-full w-full object-cover object-top"
          loading="eager"
        />
      </div>
    </div>
  );
}

export function LogoImage({ className = '', alt = 'Webflusion' }: { className?: string; alt?: string }) {
  return (
    <SafeImage
      src="/Logo_circle_only_white_colour.png"
      alt={alt}
      className={className}
    />
  );
}
