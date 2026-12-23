/**
 * Breakpoints in px for JavaScript (GSAP matchMedia, R3F quality tiers).
 * Must mirror the --breakpoint-* values in src/styles/theme.css.
 */
export const breakpoints = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1440,
  "3xl": 1920,
} as const;

export type Breakpoint = keyof typeof breakpoints;

export const mediaQuery = {
  up: (bp: Breakpoint) => `(min-width: ${breakpoints[bp]}px)`,
  down: (bp: Breakpoint) => `(max-width: ${breakpoints[bp] - 0.02}px)`,
  reducedMotion: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
} as const;
