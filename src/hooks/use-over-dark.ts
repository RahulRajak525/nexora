"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Whether a `[data-header-tone="dark"]` element sits under the header's
 * probe line. Returns null until measured, so SSR markup stays neutral.
 */
export function useOverDark(probeY = 36) {
  const [overDark, setOverDark] = useState<boolean | null>(null);

  const measure = useCallback(() => {
    let hit = false;
    for (const el of document.querySelectorAll<HTMLElement>('[data-header-tone="dark"]')) {
      const r = el.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        hit = true;
        break;
      }
    }
    setOverDark(hit);
  }, [probeY]);

  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [measure]);

  return { overDark, remeasure: measure };
}
