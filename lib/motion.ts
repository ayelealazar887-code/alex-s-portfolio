import type { Transition, Variants } from "motion/react";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SMOOTH = {
  stiffness: 110,
  damping: 26,
  mass: 0.8,
} as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 360,
  damping: 32,
} as const satisfies Transition;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18,
} as const;

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: MOTION_EASE,
    },
  },
};

export const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      ease: MOTION_EASE,
    },
  },
};

export const panelReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: MOTION_EASE,
    },
  },
};

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 34,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.9,
      ease: MOTION_EASE,
    },
  },
};
