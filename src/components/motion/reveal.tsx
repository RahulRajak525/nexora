"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { revealVariants, type RevealPreset } from "@/lib/animation/variants";

export interface RevealProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  preset?: RevealPreset;
  delay?: number;
  /** Animate only the first time the element enters the viewport. */
  once?: boolean;
  /** Fraction of the element that must be visible to trigger. */
  amount?: number;
}

/**
 * Scroll-triggered entrance. Use for one meaningful moment per section,
 * not on every element. Content is visible without JavaScript after hydration.
 */
export function Reveal({
  preset = "rise",
  delay = 0,
  once = true,
  amount = 0.3,
  transition,
  children,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={revealVariants[preset]}
      transition={delay ? { delay, ...transition } : transition}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
