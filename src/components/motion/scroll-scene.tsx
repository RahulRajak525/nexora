"use client";

import { useRef, type ReactNode } from "react";
import { mediaQuery } from "@/config/breakpoints";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { duration, gsapEase } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";

interface ScrollSceneProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}

const CLIP_FROM: Record<string, string> = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/**
 * GSAP ScrollTrigger effects for a section, declared on descendants:
 *   data-parallax="0.6"        drift vertically while the section scrolls (scrubbed)
 *   data-reveal="clip"         wipe in once when it enters (data-reveal-from: bottom | left | right | top)
 *   data-reveal="rise"         fade up once when it enters
 * Nothing runs for reduced motion; content is visible without JavaScript.
 */
export function ScrollScene({ children, className, as: Tag = "div" }: ScrollSceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(mediaQuery.motionOk, () => {
        const scope = root.current!;

        scope.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.5;
          gsap.fromTo(
            el,
            { yPercent: speed * 12 },
            { yPercent: -speed * 12, ease: "none", scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 0.6 } },
          );
        });

        scope.querySelectorAll<HTMLElement>("[data-reveal='clip']").forEach((el) => {
          const from = CLIP_FROM[el.dataset.revealFrom ?? "bottom"] ?? CLIP_FROM.bottom;
          const media = el.querySelector("img");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
          tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: duration.slower, ease: gsapEase.inOutQuart });
          if (media) tl.fromTo(media, { scale: 1.15 }, { scale: 1, duration: duration.slower * 1.4, ease: gsapEase.outExpo }, 0);
        });

        scope.querySelectorAll<HTMLElement>("[data-reveal='rise']").forEach((el, i) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 28,
            duration: duration.slow,
            ease: gsapEase.outExpo,
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <Tag ref={root} className={cn(className)}>
      {children}
    </Tag>
  );
}
