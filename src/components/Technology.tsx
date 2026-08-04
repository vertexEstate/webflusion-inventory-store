import React from 'react';
import { technologies } from '../data/inventory';
import { SectionHeading } from './SectionHeading';

export function Technology() {
  const doubled = [...technologies, ...technologies];
  return (
    <section id="technology" className="relative py-24">
      <div className="relative mx-auto max-w-wf px-6">
        <SectionHeading
          eyebrow="Modern Stack"
          title="Built with the tools you trust"
          subtitle="Every project ships on a battle-tested, scalable technology foundation." />
        
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-wfblack to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-wfblack to-transparent" />
        <div className="flex w-max wf-marquee gap-4">
          {doubled.map((tech, i) =>
          <div
            key={`${tech}-${i}`}
            className="flex items-center gap-3 rounded-xl wf-glass px-6 py-4 transition-colors hover:bg-white/[0.05]">
            
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-wfblue to-wfpurple" />
              <span className="whitespace-nowrap font-display text-base font-medium text-gray-200">
                {tech}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>);

}