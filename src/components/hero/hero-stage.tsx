"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedArrow } from "@/components/ui/animated-arrow";
import { cn, formatMoney } from "@/lib/utils";
import type { HeroLabel, ProductSummary } from "@/types";
import type { HeroMotion } from "./hero-motion";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });

const FALLBACK = { src: "/images/hero/pulse-7.webp", width: 1276, height: 2564 };

type Mode = "pending" | "3d" | "image";

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Hardware WebGL only. Software renderers (SwiftShader, llvmpipe, blocklisted
 * GPUs) compile physical materials too slowly, so they get the rendered image.
 */
function hasHardwareWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2") ?? document.createElement("canvas").getContext("webgl");
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

const placements: Record<HeroLabel["placement"], string> = {
  "top-left": "left-0 top-[12%] lg:-left-6",
  "bottom-left": "left-0 bottom-[22%] lg:-left-10",
  "top-right": "right-0 top-[18%] lg:-right-4",
  "bottom-right": "right-0 bottom-[6%] lg:right-0",
};

/** Depth in px for pointer parallax; further labels move more. */
const depth: Record<HeroLabel["placement"], number> = {
  "top-left": 14,
  "bottom-left": 20,
  "top-right": 16,
  "bottom-right": 10,
};

function Floating({
  placement,
  side,
  desktopOnly,
  index,
  children,
}: {
  placement: HeroLabel["placement"];
  side: HeroLabel["side"] | "always";
  desktopOnly?: boolean;
  index: number;
  children: ReactNode;
}) {
  const d = depth[placement];
  return (
    // Layer 1: scroll timeline (GSAP). Layer 2: pointer parallax. Layer 3: reveal. Layer 4: float.
    <div
      data-hero-label={side}
      className={cn(
        "absolute z-10",
        placements[placement],
        // Spec labels need room beside the phone; small phones keep only the product card.
        side !== "always" && (desktopOnly ? "hidden lg:block" : "hidden sm:block"),
        side === "back" && "invisible opacity-0",
      )}
    >
      <div style={{ transform: `translate3d(calc(var(--hx, 0) * ${d}px), calc(var(--hy, 0) * ${d * 0.7}px), 0)` }}>
        <div
          className="translate-y-3 opacity-0 transition-[opacity,transform,translate,scale,rotate] duration-1000 ease-(--ease-out-expo) group-data-ready/stage:translate-y-0 group-data-ready/stage:opacity-100"
          style={{ transitionDelay: `${500 + index * 140}ms` }}
        >
          <div className="motion-safe:animate-float-y" style={{ animationDelay: `${index * -1.7}s` }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

const chip =
  "flex items-start gap-3 rounded-md border border-border bg-surface-raised/45 px-4 py-3 shadow-lg backdrop-blur-md";

interface HeroStageProps {
  motion: HeroMotion;
  labels: HeroLabel[];
  product: ProductSummary | null;
  reducedMotion: boolean;
}

export function HeroStage({ motion, labels, product, reducedMotion }: HeroStageProps) {
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number } | null>(null);
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  // Choose 3D or the rendered image, then load three.js when the browser is idle.
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    // Low-end devices get the rendered image: the 3D scene is a flourish, not content.
    const lowEnd = (nav.deviceMemory !== undefined && nav.deviceMemory < 4) || (nav.hardwareConcurrency ?? 8) < 4;
    const next: Mode = nav.connection?.saveData || lowEnd || !hasHardwareWebGL() ? "image" : "3d";
    const start = () => setMode(next);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 250);
    return () => clearTimeout(id);
  }, []);

  // If 3D is still not on screen after 8 s (slow device or network), show the image.
  useEffect(() => {
    if (mode !== "3d" || ready) return;
    const t = setTimeout(() => setMode("image"), 8000);
    return () => clearTimeout(t);
  }, [mode, ready]);

  // Stop rendering when the hero scrolls out of view.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallBack = () => {
    setReady(false);
    setMode("image");
  };

  const endDrag = () => {
    drag.current = null;
    motion.setDragTarget(0);
  };

  const front = labels.filter((l) => l.side === "front");
  const back = labels.filter((l) => l.side === "back");

  return (
    <div
      ref={stage}
      data-ready={ready || undefined}
      // Offscreen: the floating labels and rings pause with the canvas.
      data-ambient={visible ? undefined : "paused"}
      className={cn("group/stage relative h-full w-full touch-pan-y select-none", mode === "3d" && "cursor-grab active:cursor-grabbing")}
      onPointerDown={(e) => {
        if (mode !== "3d" || (e.target as Element).closest("a, button")) return;
        drag.current = { id: e.pointerId, x: e.clientX };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current || drag.current.id !== e.pointerId) return;
        const dx = e.clientX - drag.current.x;
        drag.current.x = e.clientX;
        motion.setDragTarget(motion.dragTarget + dx * 0.012);
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Abstract geometry: orbit rings echoing the logo. */}
      <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-[96%] -translate-x-1/2 -translate-y-1/2 overflow-visible">
        <circle cx="50" cy="50" r="48" fill="none" stroke="rgb(243 244 246 / 0.07)" strokeWidth="0.15" />
        <g className="origin-center motion-safe:animate-spin-slow">
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgb(143 162 255 / 0.22)" strokeWidth="0.15" strokeDasharray="0.6 1.8" />
          <circle cx="88" cy="50" r="0.7" fill="rgb(143 162 255 / 0.8)" />
        </g>
        <circle cx="50" cy="50" r="28" fill="none" stroke="rgb(243 244 246 / 0.05)" strokeWidth="0.15" />
      </svg>
      <div aria-hidden data-hero-glow className="bloom pointer-events-none absolute inset-[8%] rounded-full opacity-90 blur-2xl" />

      <div role="img" aria-label="Pulse 7 smartphone in titanium. Drag to turn it." className="absolute inset-0">
        {mode === "3d" && (
          <SceneBoundary onError={fallBack}>
            <div
              className={cn(
                // Feather the bottom edge so the floor glow never ends in a hard line.
                "absolute inset-0 transition-opacity duration-1000 [mask-image:linear-gradient(to_bottom,black_86%,transparent)]",
                ready ? "opacity-100" : "opacity-0",
              )}
            >
              <HeroCanvas
                motion={motion}
                reducedMotion={reducedMotion}
                paused={!visible}
                onReady={() => setReady(true)}
                onError={fallBack}
              />
            </div>
          </SceneBoundary>
        )}

        {mode === "image" && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: "translate3d(calc(var(--hx, 0) * -12px), calc(var(--hy, 0) * -8px), 0) rotate(calc(var(--hx, 0) * 1.5deg))" }}
          >
            <div className="h-[86%] motion-safe:animate-float-y">
              <Image
                src={FALLBACK.src}
                width={FALLBACK.width}
                height={FALLBACK.height}
                alt=""
                priority
                sizes="(min-width: 1024px) 24vw, 45vw"
                onLoad={() => setReady(true)}
                className={cn(
                  "h-full w-auto object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.55)] transition-[opacity,transform,translate,scale,rotate] duration-[1400ms] ease-(--ease-out-expo)",
                  ready ? "scale-100 rotate-0 opacity-100" : "scale-90 -rotate-6 opacity-0",
                )}
              />
            </div>
          </div>
        )}

        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FALLBACK.src} alt="" className="absolute top-1/2 left-1/2 h-[86%] -translate-x-1/2 -translate-y-1/2" />
        </noscript>
      </div>

      {[...front, ...back].map((label, i) => (
        <Floating key={label.id} placement={label.placement} side={label.side} desktopOnly={label.desktopOnly} index={i}>
          <div className={chip}>
            <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-text shadow-[0_0_10px_2px_rgb(143_162_255/0.6)]" />
            <span className="flex flex-col">
              <span className="text-small font-semibold whitespace-nowrap">{label.title}</span>
              <span className="text-caption whitespace-nowrap text-fg-muted">{label.detail}</span>
            </span>
          </div>
        </Floating>
      ))}

      {product && (
        <Floating placement="bottom-right" side="always" index={labels.length}>
          <Link
            href={`/products/${product.slug}`}
            className={cn(chip, "group/button items-center gap-4 pr-3 transition-colors hover:bg-surface-raised/70")}
          >
            <span className="flex flex-col">
              <span className="text-small font-semibold">{product.name}</span>
              <span className="text-caption text-fg-muted">From {formatMoney(product.price)}</span>
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-accent text-accent-fg">
              <AnimatedArrow />
              <span className="sr-only">View {product.name}</span>
            </span>
          </Link>
        </Floating>
      )}
    </div>
  );
}
