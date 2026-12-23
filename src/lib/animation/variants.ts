import type { Variants } from "framer-motion";
import { distance, duration, ease, stagger } from "./tokens";

/*
 * Framer Motion variant presets. Every preset uses the states
 * "hidden" and "visible" so they compose with Reveal and Stagger.
 * MotionProvider sets reducedMotion="user", which removes transforms
 * for people who ask for less motion and keeps the opacity change.
 */

export type RevealPreset = "fade" | "rise" | "scale" | "slide-left" | "slide-right";

const transition = { duration: duration.slow, ease: ease.outExpo };

export const revealVariants: Record<RevealPreset, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition },
  },
  rise: {
    hidden: { opacity: 0, y: distance.md },
    visible: { opacity: 1, y: 0, transition },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition },
  },
  "slide-left": {
    hidden: { opacity: 0, x: distance.lg },
    visible: { opacity: 1, x: 0, transition },
  },
  "slide-right": {
    hidden: { opacity: 0, x: -distance.lg },
    visible: { opacity: 1, x: 0, transition },
  },
};

export function staggerContainer(interval: number = stagger.base, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: interval, delayChildren: delay } },
  };
}

/** Panels, drawers and menus that open in response to a click. */
export const panelVariants: Variants = {
  hidden: { opacity: 0, y: -distance.sm, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: duration.base, ease: ease.outExpo },
  },
  exit: {
    opacity: 0,
    y: -distance.sm / 2,
    transition: { duration: duration.fast, ease: ease.outQuart },
  },
};
