import type { Variants } from 'framer-motion';

/**
 * Standard animation variants for AI Agent Builder
 * Used to ensure motion consistency across the application.
 */

export const FADE_IN_UP: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 }
};

export const FADE_IN_SCALE: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 }
};

export const STAGGER_CONTAINER: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const POP_ITEM: Variants = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
};

export const FOOTER_SLIDE: Variants = {
  initial: { y: 50, opacity: 0 },
  animate: { y: 0, opacity: 1 }
};

export const HOVER_SCALE = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 }
};
