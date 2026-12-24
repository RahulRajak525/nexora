import type { IconKey } from "./common";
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

/** Tile in the featured categories mosaic. */
export interface FeaturedCategoryTile {
  categorySlug: string;
  /** hero: 2 × 2, wide: 2 × 1, square: 1 × 1 on large screens. */
  layout: "hero" | "wide" | "square";
  /** Product render to show; wide tiles need a wide product. */
  imageSlug: string;
  tagline: string;
}

export interface PromoContent {
  badge: string;
  headline: string;
  description: string;
  productSlug: string;
  /** Smaller supporting product in the composition. */
  companionSlug?: string;
  cta: NavLink;
  secondaryLink: NavLink;
}

export interface CollectionItem {
  productSlug: string;
  caption: string;
}

export interface CollectionContent {
  kicker: string;
  title: string;
  intro: string;
  items: CollectionItem[];
  cta: NavLink;
}

export interface ValueProp {
  icon: IconKey;
  title: string;
  description: string;
  /** Concrete promise shown under the description. */
  proof: string;
}

export interface BrandChapter {
  kicker?: string;
  heading: string;
  body: string[];
  /** Scene render id from the studio. */
  scene: "brand-desk" | "brand-sound";
  stats?: { value: string; label: string }[];
}

export interface SectionIntro {
  title: string;
  description: string;
}

export interface NewsletterContent extends SectionIntro {
  consent: string;
}

/** Every homepage section below the hero, in one CMS-shaped document. */
export interface HomeContent {
  featuredCategories: SectionIntro & { tiles: FeaturedCategoryTile[] };
  trending: SectionIntro;
  promo: PromoContent;
  collection: CollectionContent;
  values: SectionIntro & { items: ValueProp[] };
  brandStory: BrandChapter[];
  testimonials: SectionIntro;
  newsletter: NewsletterContent;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  productSlug: string;
  rating: number;
  /** Always "demo" in Phase 1; shown in the UI. */
  source: "demo" | "verified";
}

/** Support and policy pages. */
export interface InfoPage {
  slug: string;
  section: "support" | "legal";
  title: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
}
