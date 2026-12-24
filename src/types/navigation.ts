import type { IconKey } from "./common";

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

export interface NavSpotlight {
  title: string;
  description: string;
  href: string;
  /** Action label, e.g. "Discover Pulse 7". */
  cta: string;
}

/** Products mega menu: curated collections plus featured products. */
export interface ProductsMegaMenu {
  kind: "products";
  collections: NavLink[];
  /** Resolved to live product data by the catalog service. */
  featuredProductSlugs: string[];
  spotlight?: NavSpotlight;
}

/** Categories mega menu: items come from the catalog, not from here. */
export interface CategoriesMegaMenu {
  kind: "categories";
  footerLink: NavLink;
}

export type MegaMenu = ProductsMegaMenu | CategoriesMegaMenu;

export interface PrimaryNavItem {
  label: string;
  href: string;
  /** Path prefix that marks this item active. Defaults to href. */
  match?: string;
  megaMenu?: MegaMenu;
}

export type SocialPlatform = "instagram" | "x" | "youtube" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
  label: string;
}

export interface SiteNavigation {
  primary: PrimaryNavItem[];
  /** Main call to action shown in the header and mobile menu. */
  cta: NavLink;
  /** Shown in the search interface before the shopper types. */
  searchSuggestions: string[];
  footer: NavGroup[];
  legal: NavLink[];
  social: SocialLink[];
}
