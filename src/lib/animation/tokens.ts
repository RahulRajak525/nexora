/**
 * Motion tokens shared by Framer Motion, GSAP and CSS.
 * CSS equivalents live in src/styles/theme.css (--ease-*, --duration-*).
 */

/** Seconds. */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.4,
  slow: 0.7,
  slower: 1.1,
} as const;

/** Cubic-bezier tuples for Framer Motion. */
export const ease = {
  /** Default for entrances: fast start, long settle. */
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  /** For movement between two on-screen states. */
  inOutQuart: [0.76, 0, 0.24, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** GSAP ease names matching the curves above. */
export const gsapEase = {
  outExpo: "expo.out",
  outQuart: "quart.out",
  inOutQuart: "quart.inOut",
} as const;

/** Spring presets for interactive feedback (press, drag, toggle). */
export const spring = {
  snappy: { type: "spring", stiffness: 420, damping: 34, mass: 0.8 },
  gentle: { type: "spring", stiffness: 180, damping: 26, mass: 1 },
} as const;

/** Distances in px. Small on purpose: motion should be felt, not watched. */
export const distance = {
  sm: 12,
  md: 24,
  lg: 48,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const;
