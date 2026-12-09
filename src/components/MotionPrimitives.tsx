import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Smooth, natural settling curves (Apple / editorial UI physics)
export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SNAPPY: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TAB = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 36,
  mass: 0.85
};

export const VIEW_TRANSITION = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.22, ease: EASE_SMOOTH }
};

export const SUBVIEW_TRANSITION = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.18, ease: EASE_SMOOTH }
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02
    }
  }
};

export const STAGGER_ITEM = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_SMOOTH }
  }
};

/**
 * Smooth rolling numeric counter for seat counts and live KPIs.
 * Memoized to avoid unnecessary reconciliation when parent renders.
 */
export const AnimatedNumber = React.memo(function AnimatedNumber({
  value,
  className = ''
}: {
  value: number | string;
  className?: string;
}) {
  return (
    <span className={`relative inline-flex items-baseline overflow-hidden tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={String(value)}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_SMOOTH }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
});

/**
 * Smooth compositor-accelerated occupancy bar using scaleX.
 */
export const SmoothOccupancyBar = React.memo(function SmoothOccupancyBar({
  rate,
  barColor,
  barTrack,
  heightClass = 'h-2.5'
}: {
  rate: number;
  barColor: string;
  barTrack: string;
  heightClass?: string;
}) {
  const clamped = Math.min(100, Math.max(0, Number(rate) || 0));
  return (
    <div className={`w-full ${heightClass} rounded-full overflow-hidden ${barTrack}`}>
      <motion.div
        className={`h-full w-full rounded-full origin-left ${barColor}`}
        initial={false}
        animate={{ scaleX: clamped / 100 }}
        transition={{ duration: 0.4, ease: EASE_SMOOTH }}
      />
    </div>
  );
});

/**
 * Smooth height + opacity accordion wrapper for collapsible sections.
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
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_SMOOTH }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Animated inline alert/notice banner with smooth entrance & exit.
 */
export function AnimatedNotice({
  show,
  noticeKey,
  className = '',
  children
}: {
  show: boolean;
  noticeKey?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence initial={false} mode="wait">
      {show && (
        <motion.div
          key={noticeKey || 'notice'}
          initial={{ opacity: 0, y: -6, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.99 }}
          transition={{ duration: 0.18, ease: EASE_SMOOTH }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Isolated 1-second countdown display for 2-hour temporary entry passes.
 * Ticks strictly inside this leaf component so the main app never re-renders every second.
 */
export const CountdownTimer = React.memo(function CountdownTimer({
  expiresAtMs,
  onExpire
}: {
  expiresAtMs?: number | null;
  onExpire?: () => void;
}) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const expiredCalledRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    expiredCalledRef.current = false;
    if (!expiresAtMs) return;

    const tick = () => {
      const current = Date.now();
      setNowMs(current);
      if (current >= expiresAtMs && !expiredCalledRef.current) {
        expiredCalledRef.current = true;
        onExpireRef.current?.();
      }
    };

    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [expiresAtMs]);

  if (!expiresAtMs) return <>00:00:00</>;
  const remainingSec = Math.max(0, Math.ceil((expiresAtMs - nowMs) / 1000));
  const hrs = String(Math.floor(remainingSec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((remainingSec % 3600) / 60)).padStart(2, '0');
  const secs = String(remainingSec % 60).padStart(2, '0');
  return <>{`${hrs}:${mins}:${secs}`}</>;
});
