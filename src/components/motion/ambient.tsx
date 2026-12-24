"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Wrapper for decorative, looping CSS animations (drifting light, slow rings,
 * floating products). Pauses every animation inside while the wrapper is off
 * screen, so idle loops never run where nobody can see them.
 * The pause rule lives in utilities.css ([data-ambient="paused"]).
 */
export function Ambient({ as: Tag = "div", ...props }: ComponentProps<"div"> & { as?: "div" | "span" }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Write the attribute directly: no re-render for a purely visual state.
        if (entry.isIntersecting) el.removeAttribute("data-ambient");
        else el.setAttribute("data-ambient", "paused");
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <Tag ref={ref as never} {...props} />;
}
