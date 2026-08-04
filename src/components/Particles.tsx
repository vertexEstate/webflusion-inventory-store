import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export function Particles({ count = 22 }: {count?: number;}) {
  const dots = useMemo(
    () =>
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 6,
      color: ['#3B82F6', '#06B6D4', '#8B5CF6'][i % 3]
    })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) =>
      <motion.span
        key={d.id}
        className="absolute rounded-full"
        style={{
          left: `${d.x}%`,
          top: `${d.y}%`,
          width: d.size,
          height: d.size,
          background: d.color,
          boxShadow: `0 0 8px ${d.color}`
        }}
        animate={{ y: [0, -28, 0], opacity: [0.15, 0.7, 0.15] }}
        transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }} />

      )}
    </div>);

}