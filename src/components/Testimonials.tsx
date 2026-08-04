import React from 'react';
import { motion } from 'framer-motion';
import { StarIcon } from 'lucide-react';
import { testimonials } from '../data/inventory';
import { SectionHeading } from './SectionHeading';

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-wfpurple/10 blur-[130px]" />
      <div className="relative mx-auto max-w-wf px-6">
        <SectionHeading
          eyebrow="Loved by Builders"
          title="Trusted by teams worldwide"
          subtitle="Founders and product teams ship faster with Webflusion." />
        
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) =>
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col rounded-2xl wf-glass p-6 transition-shadow duration-500 hover:shadow-[0_20px_60px_-24px_rgba(139,92,246,0.5)]">
            
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, s) =>
              <StarIcon key={s} className="h-4 w-4 fill-wfcyan text-wfcyan" />
              )}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-300">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                src={t.avatar}
                alt={t.name}
                className="h-10 w-10 rounded-full border border-white/10 object-cover"
                loading="lazy" />
              
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-500">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          )}
        </div>
      </div>
    </section>);

}