import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, CalendarIcon } from 'lucide-react';
import { Particles } from './Particles';

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-24">
      <div className="mx-auto max-w-wf px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl wf-glass-strong px-6 py-20 text-center sm:px-12">
          
          <Particles count={18} />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wfblue/20 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-wfpurple/20 blur-[110px]" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Ready to Build Your <span className="wf-gradient-text">Digital Business?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-gray-400">
              Preview our inventory or book a free consultation with our team. Ship a premium web
              experience in days, not months.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-wfblue to-wfpurple px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(59,130,246,0.7)] transition-transform hover:scale-[1.03]">
                
                <CalendarIcon className="h-4 w-4" />
                Book Free Consultation
              </a>
              <a
                href="#inventory"
                className="group inline-flex items-center gap-2 rounded-xl wf-glass px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5">
                
                Explore Inventory
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}