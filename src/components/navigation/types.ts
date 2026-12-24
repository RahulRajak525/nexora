import type { IconKey, PrimaryNavItem, ProductSummary, SearchItem, SiteNavigation } from "@/types";

export interface HeaderCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: IconKey;
  productCount: number;
}

/** Everything the client header needs, resolved on the server. */
export interface HeaderData {
  primary: PrimaryNavItem[];
  cta: SiteNavigation["cta"];
  searchSuggestions: string[];
  categories: HeaderCategory[];
  featuredProducts: ProductSummary[];
  productCount: number;
  searchIndex: SearchItem[];
}
