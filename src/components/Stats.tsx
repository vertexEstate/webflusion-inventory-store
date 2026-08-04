import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/inventory';

export function Stats() {
  return (
    <section className="relative py-20">
      <div className="relative mx-auto max-w-wf px-6">
        <div className="overflow-hidden rounded-3xl wf-glass-strong px-6 py-12 sm:px-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[600px] -translate-x-1/2 rounded-full bg-wfpurple/15 blur-[120px]" />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) =>
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center">
              
                <p className="wf-gradient-text font-display text-4xl font-bold sm:text-5xl">{s.value}</p>
                <p className="mt-2 text-sm text-gray-400">{s.label}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}