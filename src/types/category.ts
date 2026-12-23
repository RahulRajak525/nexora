import type { ID, IconKey, ImageAsset, SeoMeta } from "./common";

export interface Category {
  id: ID;
  slug: string;
  name: string;
  description: string;
  icon: IconKey;
  image?: ImageAsset;
  /** null for top-level categories. Enables nesting in Phase 2. */
  parentId: ID | null;
  sortOrder: number;
  seo?: SeoMeta;
}
