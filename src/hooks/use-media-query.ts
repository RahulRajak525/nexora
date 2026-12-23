"use client";

import { useSyncExternalStore } from "react";
import { mediaQuery, type Breakpoint } from "@/config/breakpoints";

/**
 * Subscribe to a CSS media query. Returns `serverValue` during SSR
 * and hydration, then the live value.
 */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export function useBreakpoint(bp: Breakpoint) {
  return useMediaQuery(mediaQuery.up(bp));
}
