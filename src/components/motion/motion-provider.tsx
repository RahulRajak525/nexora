"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { duration, ease } from "@/lib/animation/tokens";

/**
 * App-wide Framer Motion defaults. reducedMotion="user" strips
 * transform animations for people who prefer reduced motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: duration.base, ease: ease.outExpo }}>
      {children}
    </MotionConfig>
  );
}
