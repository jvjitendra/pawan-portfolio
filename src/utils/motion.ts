import type { Variants } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15 as const
};

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

export const fadeSlideUp = (distance = 22, duration = 0.55): Variants => ({
  hidden: {
    opacity: 0,
    y: distance
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      ease: EDITORIAL_EASE
    }
  }
});

export const maskLineReveal: Variants = {
  hidden: {
    opacity: 0,
    y: '100%'
  },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE
    }
  }
};
