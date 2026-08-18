'use client';

import { motion, type Variants, type HTMLMotionProps } from 'framer-motion';

/**
 * Shared easing/timing so every animated element across the site feels like
 * part of the same design system rather than a grab-bag of effects.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } },
};

interface RevealProps extends HTMLMotionProps<'div'> {
  /** Delay before the animation starts, in seconds. Useful for manual staggering. */
  delay?: number;
  /** Visual style of the reveal. Defaults to a subtle fade + rise. */
  variant?: 'up' | 'fade' | 'scale';
  /** Re-trigger every time the element scrolls into view. Defaults to false (animate once). */
  repeat?: boolean;
  /** Fraction of the element that must be visible before triggering. */
  amount?: number;
}

/**
 * Scroll-triggered reveal wrapper. Use this around section headers, cards,
 * and any standalone block that should animate in as the user scrolls to it.
 */
export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  repeat = false,
  amount = 0.2,
  ...rest
}: RevealProps) {
  const variants =
    variant === 'fade' ? fadeInVariants : variant === 'scale' ? scaleInVariants : fadeUpVariants;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: !repeat, amount }}
      variants={variants}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container that staggers the entrance of its direct motion children
 * (use with <StaggerItem /> or any motion.* element using `fadeUpItem`/
 * `fadeInItem` variants below). Wrap a grid or list with this.
 */
export function StaggerGroup({
  children,
  staggerDelay = 0.09,
  amount = 0.15,
  ...rest
}: HTMLMotionProps<'div'> & { staggerDelay?: number; amount?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export const fadeInItem: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: EASE } },
};

/** A direct child of <StaggerGroup />; animates in as part of the parent's stagger sequence. */
export function StaggerItem({
  children,
  variant = 'up',
  ...rest
}: HTMLMotionProps<'div'> & { variant?: 'up' | 'fade' }) {
  return (
    <motion.div variants={variant === 'fade' ? fadeInItem : fadeUpItem} {...rest}>
      {children}
    </motion.div>
  );
}

/** Consistent hover/tap lift for interactive cards. Spread onto a motion.div/motion.a. */
export const hoverLift = {
  whileHover: { y: -6, transition: { duration: 0.25, ease: EASE } },
  whileTap: { scale: 0.98 },
};

/** Consistent hover/tap feedback for buttons and links. */
export const hoverPress = {
  whileHover: { scale: 1.02, transition: { duration: 0.2, ease: EASE } },
  whileTap: { scale: 0.96 },
};

export { motion, AnimatePresence } from 'framer-motion';
