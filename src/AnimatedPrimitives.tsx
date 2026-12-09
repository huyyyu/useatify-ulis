import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SMOOTH_EASE } from './motionPresets';

interface AnimatedNumberProps {
  value: number;
  className?: string;
}

/**
 * Smooth directional rolling number ticker.
 * Slides up when value increases, slides down when value decreases.
 * Strictly compositor-only (transform + opacity) with tabular numerals.
 */
export function AnimatedNumber({ value, className = '' }: AnimatedNumberProps) {
  const prevRef = useRef<number>(value);
  const direction = value > prevRef.current ? 1 : value < prevRef.current ? -1 : 0;

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return (
    <span className={`relative inline-flex overflow-hidden align-baseline tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.span
          key={value}
          custom={direction}
          initial={{ y: direction >= 0 ? '42%' : '-42%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: direction >= 0 ? '-42%' : '42%', opacity: 0 }}
          transition={{ duration: 0.22, ease: SMOOTH_EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface OccupancyBarProps {
  occupancyRate: number;
  barColor: string;
  barTrack: string;
  heightClass?: string;
}

/**
 * Compositor-only occupancy progress bar (animates scaleX from origin-left instead of width).
 */
export function OccupancyBar({
  occupancyRate,
  barColor,
  barTrack,
  heightClass = 'h-3'
}: OccupancyBarProps) {
  const clampedRatio = Math.min(1, Math.max(0, occupancyRate / 100));

  return (
    <div className={`w-full ${heightClass} rounded-full overflow-hidden ${barTrack}`}>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: clampedRatio }}
        transition={{ duration: 0.55, ease: SMOOTH_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        className={`h-full w-full rounded-full ${barColor}`}
      />
    </div>
  );
}
