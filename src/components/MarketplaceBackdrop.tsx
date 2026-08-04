import React from 'react';
import { BrowserMockup } from './BrowserMockup';
import { PREVIEW_FALLBACKS } from '../utils/images';

export function MarketplaceBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[750px] overflow-hidden lg:block">
      <div className="absolute left-[2%] top-40 w-72 -rotate-[12deg] opacity-[0.15] blur-[0.5px] wf-float-slow">
        <BrowserMockup
          src="/71e1a570-76a8-4b4a-a4b1-97a2ca2a471b.jpg"
          fallbackSrc={PREVIEW_FALLBACKS.default}
          alt=""
          url=""
        />
      </div>

      {/* 3D Motion Video Hologram */}
      <div className="absolute right-[5%] top-10 w-[500px] opacity-80 wf-float mix-blend-screen [mask-image:radial-gradient(circle_at_center,black_50%,transparent_80%)]">
        <video
          src="/original-7ce086edbed517c384821b4a33ecb077.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full" />
        
      </div>
    </div>);

}