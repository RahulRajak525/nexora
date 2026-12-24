import type { ID, SeoMeta } from "./common";

export interface Brand {
  id: ID;
  slug: string;
  name: string;
  description: string;
  /** Country of origin, shown on brand listings. */
  country: string;
  sortOrder: number;
  seo?: SeoMeta;
}
