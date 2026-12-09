import type { Transition, Variants } from 'motion/react';

// Crisp exponential settling curve (fast response, smooth deceleration, no cartoon bounce)
export const SMOOTH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const QUICK_SPRING: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 34,
  mass: 0.85
};

export const SHEET_SPRING: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.9
};

export const SOFT_TWEEN: Transition = {
  duration: 0.22,
  ease: SMOOTH_EASE
};

export const FAST_TWEEN: Transition = {
  duration: 0.16,
  ease: SMOOTH_EASE
};

export const tabContentVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: SMOOTH_EASE }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.15, ease: SMOOTH_EASE }
  }
};

export const subTabVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: SMOOTH_EASE }
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.14, ease: SMOOTH_EASE }
  }
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.02
    }
  }
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: SMOOTH_EASE }
  }
};

export const dropdownVariants: Variants = {
  initial: { opacity: 0, y: -6, scale: 0.96 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: SMOOTH_EASE }
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.96,
    transition: { duration: 0.13, ease: SMOOTH_EASE }
  }
};

export const modalBackdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.18, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' } }
};

export const modalPanelVariants: Variants = {
  initial: { opacity: 0, scale: 0.94, y: 10 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: SHEET_SPRING
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 6,
    transition: { duration: 0.14, ease: SMOOTH_EASE }
  }
};

export const accordionVariants: Variants = {
  initial: { opacity: 0, height: 0 },
  animate: {
    opacity: 1,
    height: 'auto',
    transition: {
      height: { duration: 0.24, ease: SMOOTH_EASE },
      opacity: { duration: 0.18, delay: 0.04 }
    }
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      height: { duration: 0.18, ease: SMOOTH_EASE },
      opacity: { duration: 0.12 }
    }
  }
};

export const noticeVariants: Variants = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: SMOOTH_EASE }
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: 0.14, ease: SMOOTH_EASE }
  }
};
