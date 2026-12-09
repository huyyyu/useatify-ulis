import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Calibrated motion curves: responsive, tactile, never sluggish
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_STANDARD: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 32,
  mass: 0.75
};

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.85
};

export const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_OUT_EXPO }
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.16, ease: EASE_STANDARD }
  }
};

export const SUBTAB_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: EASE_OUT_EXPO }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: EASE_STANDARD }
  }
};

export const MODAL_BACKDROP = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.18, ease: 'easeOut' as const } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' as const } }
};

export const MODAL_PANEL = {
  initial: { opacity: 0, scale: 0.95, y: 14 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.22, ease: EASE_OUT_EXPO }
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: { duration: 0.15, ease: EASE_STANDARD }
  }
};

/**
 * Smooth vertical tick transition for live numbers (seat counts, totals, KPIs).
 */
export function AnimatedNumber({
  value,
  className = ''
}: {
  value: number | string;
  className?: string;
}) {
  return (
    <span className={`inline-flex overflow-hidden align-bottom tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={String(value)}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Smooth height + opacity accordion wrapper for expandable panels and cards.
 */
export function SmoothCollapse({
  isOpen,
  children,
  className = ''
}: {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: 'auto',
            opacity: 1,
            transition: {
              height: { duration: 0.24, ease: EASE_OUT_EXPO },
              opacity: { duration: 0.18, delay: 0.04 }
            }
          }}
          exit={{
            height: 0,
            opacity: 0,
            transition: {
              height: { duration: 0.2, ease: EASE_STANDARD },
              opacity: { duration: 0.12 }
            }
          }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated inline alert/notice banner with crisp enter/exit.
 */
export function AnimatedNotice({
  notice,
  className = ''
}: {
  notice: { type?: string; text: string } | string | null;
  className?: string;
}) {
  const text = typeof notice === 'string' ? notice : notice?.text;
  const type = typeof notice === 'string' ? 'success' : notice?.type || 'success';

  return (
    <AnimatePresence initial={false}>
      {text && (
        <motion.div
          key={text}
          initial={{ opacity: 0, y: -6, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.985 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className={`p-3 rounded-xl text-xs font-semibold border ${
            type === 'error'
              ? 'bg-rose-50 text-rose-800 border-rose-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          } ${className}`}
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
