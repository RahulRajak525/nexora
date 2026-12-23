"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { mediaQuery } from "@/config/breakpoints";
import { gsap, SplitText, useGSAP } from "@/lib/animation/gsap";
import { duration, gsapEase, stagger } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Split granularity. Lines reads calmer; words feels more kinetic. */
  by?: "lines" | "words";
  delay?: number;
  /** Start on scroll instead of on mount. */
  onScroll?: boolean;
}

/**
 * Masked line-by-line headline reveal using GSAP SplitText.
 * Intended for the single orchestrated moment on a page (hero headline).
 * Re-splits on resize and font load; skipped entirely for reduced motion.
 */
export function TextReveal({
  as: Tag = "div",
  children,
  className,
  by = "lines",
  delay = 0,
  onScroll = false,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(mediaQuery.motionOk, () => {
        const split = SplitText.create(el, {
          type: by === "lines" ? "lines" : "words,lines",
          mask: "lines",
          linesClass: "nx-line",
          wordsClass: "nx-word",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(by === "lines" ? self.lines : self.words, {
              yPercent: 110,
              duration: duration.slower,
              ease: gsapEase.outExpo,
              stagger: by === "lines" ? stagger.loose : stagger.tight,
              delay,
              scrollTrigger: onScroll ? { trigger: el, start: "top 85%", once: true } : undefined,
            });
          },
        });
        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [by, delay, onScroll] },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
