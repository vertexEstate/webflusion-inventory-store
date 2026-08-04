import React, { useEffect, useRef, useState } from 'react';
import {
  MonitorIcon,
  SmartphoneIcon,
  TabletIcon,
  Maximize2Icon,
  Minimize2Icon,
  RefreshCwIcon,
} from 'lucide-react';
import { DemoDisclaimerBanner } from './DemoDisclaimer';

type Device = 'desktop' | 'tablet' | 'mobile';

interface LivePreviewFrameProps {
  url: string;
  children: React.ReactNode;
  onRefresh?: () => void;
  className?: string;
  height?: string;
}

const DEVICE_WIDTH: Record<Device, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export function LivePreviewFrame({
  url,
  children,
  onRefresh,
  className = '',
  height = 'min(75vh, 820px)',
}: LivePreviewFrameProps) {
  const [device, setDevice] = useState<Device>('desktop');
  const [fullscreen, setFullscreen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  useEffect(() => {
    document.body.style.overflow = fullscreen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [fullscreen]);

  const frameHeight = fullscreen ? 'calc(100vh - 44px)' : height;

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-sm border border-[#1A1A1A] bg-[#0A0A0A] ${
        fullscreen ? 'fixed inset-0 z-[200]' : className
      }`}>
      {/* Browser chrome — matches screenshot */}
      <div className="flex shrink-0 items-center gap-3 border-b border-[#1A1A1A] bg-[#0A0A0A] px-4 py-2.5">
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2A]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2A2A2A]" />
        </div>

        <div className="min-w-0 flex-1 truncate rounded-sm border border-[#1A1A1A] bg-[#050505] px-4 py-1.5 text-[9px] uppercase tracking-[0.15em] text-gray-500">
          https://{url}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[8px] font-medium uppercase tracking-widest text-emerald-500">Live</span>
          </span>

          <div className="flex items-center gap-0.5 border-l border-[#1A1A1A] pl-2">
            {(['desktop', 'tablet', 'mobile'] as Device[]).map((d) => {
              const Icon = d === 'desktop' ? MonitorIcon : d === 'tablet' ? TabletIcon : SmartphoneIcon;
              const active = device === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDevice(d)}
                  title={d}
                  className={`rounded p-1.5 transition-colors ${
                    active ? 'bg-wfaccent/15 text-wfaccent' : 'text-gray-600 hover:text-gray-300'
                  }`}>
                  <Icon className="h-3.5 w-3.5" />
                </button>
              );
            })}
          </div>

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              title="Refresh"
              className="rounded p-1.5 text-gray-600 transition-colors hover:text-gray-300">
              <RefreshCwIcon className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="rounded p-1.5 text-gray-600 transition-colors hover:text-gray-300">
            {fullscreen ? <Minimize2Icon className="h-3.5 w-3.5" /> : <Maximize2Icon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <DemoDisclaimerBanner />

      {/* Isolated preview viewport — no bleed from app navbar */}
      <div
        ref={scrollRef}
        className="relative isolate flex-1 overflow-y-auto overflow-x-hidden bg-[#050505]"
        style={{ height: frameHeight }}>
        <div
          className="mx-auto transition-all duration-300"
          style={{ width: DEVICE_WIDTH[device], maxWidth: '100%' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
