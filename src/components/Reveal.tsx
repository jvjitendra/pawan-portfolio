import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EDITORIAL_EASE, VIEWPORT_ONCE } from '../utils/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function Reveal({ children, delay = 0, className = '', yOffset = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
