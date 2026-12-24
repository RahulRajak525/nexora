import type { NavLink } from "./navigation";

/** Where a floating hero label sits around the product stage. */
export type HeroLabelPlacement = "top-left" | "bottom-left" | "top-right" | "bottom-right";

export interface HeroLabel {
  id: string;
  title: string;
  detail: string;
  placement: HeroLabelPlacement;
  /**
   * Which side of the product the label describes. Front labels show
   * first; back labels appear when scrolling turns the product around.
   */
  side: "front" | "back";
  /** Hide on small screens to keep the stage uncluttered. */
  desktopOnly?: boolean;
}

export interface HeroContent {
  /** Short announcement above the headline. */
  announcement?: NavLink & { badge: string };
  headline: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  /** Product shown in 3D and in the product card label. */
  productSlug: string;
  labels: HeroLabel[];
  scrollHint: string;
}
