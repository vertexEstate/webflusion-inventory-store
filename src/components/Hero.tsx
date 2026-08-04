import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, CalendarIcon, SparklesIcon } from 'lucide-react';
import { BrowserMockup } from './BrowserMockup';
import { Particles } from './Particles';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      <Particles count={26} />
      {/* cinematic glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-wfblue/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-20 right-0 h-[380px] w-[380px] rounded-full bg-wfpurple/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-wf grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full wf-glass px-4 py-1.5 text-xs text-gray-300">
            
            <SparklesIcon className="h-3.5 w-3.5 text-wfcyan" />
            The digital inventory for modern web
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            
            Launch Your Next <span className="wf-gradient-text">Digital Business</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
            
            Browse, preview, and purchase premium websites, SaaS products, and admin dashboards — or
            book a custom build. A ready-made inventory of production-grade web solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4">
            
            <a
              href="#inventory"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-wfblue to-wfpurple px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(59,130,246,0.7)] transition-transform hover:scale-[1.03]">
              
              Browse Inventory
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-xl wf-glass px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/5">
              
              <CalendarIcon className="h-4 w-4 text-wfcyan" />
              Book Consultation
            </a>
          </motion.div>

          <div className="mt-10 flex items-center gap-6 text-xs text-gray-500">
            <span>250+ Projects</span>
            <span className="h-1 w-1 rounded-full bg-gray-700" />
            <span>99% Satisfaction</span>
            <span className="h-1 w-1 rounded-full bg-gray-700" />
            <span>40+ Countries</span>
          </div>
        </div>

        {/* floating browser windows */}
        <div className="relative lg:col-span-6" style={{ perspective: '1600px' }}>
          <motion.div
            initial={{ opacity: 0, rotateY: 18 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto max-w-lg"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-14deg) rotateX(6deg)' }}>
            
            <div className="wf-float">
              <BrowserMockup
                src="/c4da1f97-1687-4c01-8d9e-8ed5d22c3bf9.jpg"
                alt="SaaS dashboard preview"
                url="nebula.webflusion.app"
                className="shadow-[0_30px_80px_-20px_rgba(59,130,246,0.5)]" />
              
            </div>

            <div className="wf-float-slow absolute -bottom-16 -left-10 w-56 sm:w-64">
              <BrowserMockup
                src="/51f41a2c-3ee6-4544-9b02-e8ec4b6d1108.jpg"
                alt="Ecommerce preview"
                url="aurelia.store"
                className="shadow-[0_30px_80px_-20px_rgba(139,92,246,0.5)]" />
              
            </div>

            <div className="wf-float absolute -top-14 -right-6 hidden w-52 sm:block">
              <BrowserMockup
                src="/a67ff3f3-046e-440a-b7bd-478296cad341.jpg"
                alt="Real estate preview"
                url="meridian.estate"
                className="shadow-[0_30px_80px_-20px_rgba(6,182,212,0.5)]" />
              
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}