"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { AnimatedArrow } from "@/components/ui/animated-arrow";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mediaQuery } from "@/config/breakpoints";
import { useMediaQuery } from "@/hooks/use-media-query";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import type { HeroContent, ProductSummary } from "@/types";
import { HeroMotion } from "./hero-motion";
import { HeroStage } from "./hero-stage";
import { Ambient } from "@/components/motion/ambient";

interface HeroShellProps {
  content: HeroContent;
  product: ProductSummary | null;
}

/** Entrance timing in ms. One orchestrated sequence, CSS-driven so it starts at first paint. */
const T = { announce: 80, word: 200, wordStep: 90, copy: 650, primary: 820, secondary: 920, cue: 1500 };

export function HeroShell({ content, product }: HeroShellProps) {
  const section = useRef<HTMLElement>(null);
  const [motion] = useState(() => new HeroMotion());
  const reducedMotion = useMediaQuery(mediaQuery.reducedMotion);
  const finePointer = useMediaQuery("(pointer: fine)");

  // Pointer parallax: ease the pointer into CSS variables (labels, glow) and the scene.
  useEffect(() => {
    const el = section.current;
    if (!el || reducedMotion || !finePointer) return;
    const eased = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      eased.x += (motion.pointer.x - eased.x) * 0.08;
      eased.y += (motion.pointer.y - eased.y) * 0.08;
      el.style.setProperty("--hx", eased.x.toFixed(4));
      el.style.setProperty("--hy", eased.y.toFixed(4));
      const moving = Math.abs(motion.pointer.x - eased.x) + Math.abs(motion.pointer.y - eased.y) > 0.001;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const viewH = Math.min(window.innerHeight, r.height);
      motion.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, (e.clientY / viewH) * 2 - 1);
      kick();
    };
    const onLeave = () => {
      motion.setPointer(0, 0);
      kick();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      motion.setPointer(0, 0);
    };
  }, [motion, reducedMotion, finePointer]);

  // Scroll story: on desktop the hero pins while the phone turns to show its camera.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: `${mediaQuery.up("lg")} and ${mediaQuery.motionOk}`,
          mobile: `${mediaQuery.down("lg")} and ${mediaQuery.motionOk}`,
          reduced: mediaQuery.reducedMotion,
        },
        (ctx) => {
          const { desktop, reduced } = ctx.conditions as Record<string, boolean>;
          if (reduced) {
            // No scroll-driven motion: show every label in place.
            gsap.set("[data-hero-label=back]", { autoAlpha: 1 });
            return;
          }
          motion.setScrollYaw(desktop ? Math.PI : 0.9);
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: desktop ? "bottom bottom" : "bottom top",
              scrub: 0.8,
              onUpdate: (self) => motion.setScroll(self.progress),
            },
          });
          tl.to("[data-hero-cue]", { autoAlpha: 0, duration: 0.08 }, 0);
          tl.to("[data-hero-copy]", { y: desktop ? -40 : -24, duration: 1 }, 0);
          tl.to("[data-hero-bg-glow]", { yPercent: -14, duration: 1 }, 0);
          if (desktop) {
            tl.to("[data-hero-label=front]", { autoAlpha: 0, y: -16, stagger: 0.03, duration: 0.12 }, 0.2);
            tl.fromTo("[data-hero-label=back]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.6);
          }
          return () => motion.setScroll(0);
        },
      );
      return () => mm.revert();
    },
    { scope: section, dependencies: [motion] },
  );

  const scrollThrough = () => {
    const el = section.current;
    if (!el) return;
    const end = el.offsetTop + el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: Math.max(end, el.offsetTop + window.innerHeight * 0.8), behavior: "smooth" });
  };

  const words = content.headline.split(" ");

  return (
    <section
      ref={section}
      aria-labelledby="hero-title"
      data-tone="dark"
      data-header-tone="dark"
      className="relative -mt-(--header-h) bg-carbon-950 lg:motion-safe:h-[185svh]"
    >
      <div className="relative flex min-h-svh flex-col overflow-hidden lg:sticky lg:top-0 lg:h-svh lg:min-h-[46rem]">
        {/* Atmosphere: deep blue gradient, two soft light sources, a horizon line. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_72%_38%,#141c48_0%,#0e1014_58%,#0a0b0f_100%)]" />
          <div
            data-hero-bg-glow
            className="absolute -top-[10%] right-[-12%] size-[78vmax] rounded-full bg-[radial-gradient(closest-side,rgb(59_85_255/0.28),transparent)]"
            style={{ translate: "calc(var(--hx, 0) * 18px) calc(var(--hy, 0) * 12px)" }}
          />
          <div className="absolute bottom-[-35%] left-[-18%] size-[62vmax] rounded-full bg-[radial-gradient(closest-side,rgb(124_77_255/0.16),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(140%_100%_at_50%_0%,transparent_55%,rgb(0_0_0/0.5)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ion-400/35 to-transparent" />
        </div>

        <Container className="relative z-10 grid flex-1 items-center gap-4 pt-[calc(var(--header-h)+2rem)] pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-10 lg:pt-(--header-h) lg:pb-0">
          <div data-hero-copy className="flex flex-col items-start gap-6 lg:gap-8">
            {content.announcement && (
              <Link
                href={content.announcement.href}
                className="group/button inline-flex animate-rise-up items-center gap-3 rounded-full border border-border bg-surface-raised/40 py-1 pr-3.5 pl-1 text-small font-medium backdrop-blur transition-colors hover:border-border-strong"
                style={{ animationDelay: `${T.announce}ms` }}
              >
                <Badge variant="accent">{content.announcement.badge}</Badge>
                {content.announcement.label}
                <AnimatedArrow className="text-fg-muted" />
              </Link>
            )}

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.75rem,1.1rem+5.4vw,6.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
            >
              {words.map((word, i) => (
                <span key={i}>
                  <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
                    <span className="inline-block animate-word-in" style={{ animationDelay: `${T.word + i * T.wordStep}ms` }}>
                      {word}
                    </span>
                  </span>
                  {i < words.length - 1 && " "}
                </span>
              ))}
            </h1>

            <p className="max-w-[30rem] animate-rise-up text-lead text-fg-muted" style={{ animationDelay: `${T.copy}ms` }}>
              {content.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="animate-rise-up" style={{ animationDelay: `${T.primary}ms` }}>
                <Button variant="cta" size="lg" href={content.primaryCta.href}>
                  {content.primaryCta.label}
                </Button>
              </span>
              <span className="animate-rise-up" style={{ animationDelay: `${T.secondary}ms` }}>
                <Button variant="secondary" shape="pill" size="lg" href={content.secondaryCta.href} arrow>
                  {content.secondaryCta.label}
                </Button>
              </span>
            </div>
          </div>

          <div className="relative h-[min(58svh,30rem)] w-full sm:h-[min(62svh,38rem)] lg:h-[min(80svh,50rem)]">
            <HeroStage motion={motion} labels={content.labels} product={product} reducedMotion={reducedMotion} />
          </div>
        </Container>

        <div
          data-hero-cue
          className="absolute inset-x-0 bottom-7 z-10 mx-auto hidden w-fit animate-rise-up lg:motion-safe:block"
          style={{ animationDelay: `${T.cue}ms` }}
        >
          <button
            type="button"
            onClick={scrollThrough}
            className="flex flex-col items-center gap-3 rounded-full px-3 py-2 text-caption text-fg-muted transition-colors hover:text-fg"
          >
            {content.scrollHint}
            <Ambient as="span" aria-hidden className="relative h-10 w-px overflow-hidden bg-fg/15">
              <span className="absolute inset-0 animate-scroll-cue bg-fg" />
            </Ambient>
          </button>
        </div>
      </div>
    </section>
  );
}
