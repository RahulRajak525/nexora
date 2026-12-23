import type { IconKey, ImageAsset } from "./common";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: IconKey;
  /** Short status text such as "New". */
  badge?: string;
  external?: boolean;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export interface NavFeature {
  title: string;
  description: string;
  href: string;
  image?: ImageAsset;
}

/** Top-level item. Groups and a feature turn it into a mega menu. */
export interface PrimaryNavItem extends NavLink {
  groups?: NavGroup[];
  feature?: NavFeature;
}

export type SocialPlatform = "instagram" | "x" | "youtube" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
  label: string;
}

export interface SiteNavigation {
  primary: PrimaryNavItem[];
  utility: NavLink[];
  footer: NavGroup[];
  legal: NavLink[];
  social: SocialLink[];
}
