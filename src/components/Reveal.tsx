'use client';

import { m } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Fade + slide-up when scrolled into view. Reduced-motion handled by MotionConfig in layout. */
export function Reveal({ children, delay = 0, className }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35, ease: 'easeOut', delay }}
    >
      {children}
    </m.div>
  );
}
