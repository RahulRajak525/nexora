"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, type ReactNode } from "react";
import { mediaQuery } from "@/config/breakpoints";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const SceneCanvas = dynamic(() => import("./scene-canvas"), { ssr: false });

export interface SceneStageProps {
  /** R3F scene contents, rendered inside the Canvas. */
  children: ReactNode;
  /** Static stand-in shown during SSR, loading, and when 3D is skipped. */
  fallback?: ReactNode;
  className?: string;
  /** Accessible description of what the 3D scene shows. */
  label: string;
}

/**
 * Gatekeeper for every 3D experience:
 * - mounts the Canvas only once the stage nears the viewport
 * - renders on demand (no animation loop) for reduced motion, and not at all off screen
 * - keeps the fallback underneath so there is never an empty box
 */
export function SceneStage({ children, fallback, className, label }: SceneStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  // Mounted once, then the render loop runs only while the stage is on screen.
  const onScreen = useInView(ref, { margin: "100px 0px" });
  const reducedMotion = useMediaQuery(mediaQuery.reducedMotion);

  return (
    <div ref={ref} role="img" aria-label={label} className={cn("relative overflow-hidden", className)}>
      {fallback && <div className="absolute inset-0">{fallback}</div>}
      {inView && (
        <div className="absolute inset-0 animate-fade-in">
          <SceneCanvas frameloop={!onScreen ? "never" : reducedMotion ? "demand" : "always"}>{children}</SceneCanvas>
        </div>
      )}
    </div>
  );
}
