"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { stagger as staggerTokens } from "@/lib/animation/tokens";
import { revealVariants, staggerContainer, type RevealPreset } from "@/lib/animation/variants";

export interface StaggerProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  interval?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
}

/** Parent that reveals its <StaggerItem> children in sequence. */
export function Stagger({
  interval = staggerTokens.base,
  delay = 0,
  once = true,
  amount = 0.2,
  children,
  ...rest
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={staggerContainer(interval, delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps extends Omit<HTMLMotionProps<"div">, "variants"> {
  preset?: RevealPreset;
}

export function StaggerItem({ preset = "rise", children, ...rest }: StaggerItemProps) {
  return (
    <motion.div variants={revealVariants[preset]} {...rest}>
      {children}
    </motion.div>
  );
}
