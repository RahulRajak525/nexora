import type { ID, ISODateString, ImageAsset, Money, SeoMeta } from "./common";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock" | "preorder";

export interface StockInfo {
  status: StockStatus;
  /** Optional until inventory management exists in Phase 2. */
  quantity?: number;
}

export type ProductBadge = "new" | "bestseller" | "trending" | "sale" | "limited" | "exclusive";

export interface ProductRating {
  average: number;
  count: number;
  /**
   * "demo" marks sample ratings used in Phase 1. The UI labels them so
   * nobody mistakes them for real customer reviews.
   */
  source: "demo" | "verified";
}

export interface ProductSpec {
  /** Spec group, e.g. "Display", "Battery". Used to section spec tables. */
  group: string;
  label: string;
  value: string;
}

export interface ProductVariantOption {
  /** Option axis, e.g. "Color", "Storage". */
  name: string;
  value: string;
  /** CSS color for swatch-type options. */
  swatch?: string;
}

export interface ProductVariant {
  id: ID;
  sku: string;
  name: string;
  options: ProductVariantOption[];
  price: Money;
  compareAtPrice?: Money;
  stock: StockInfo;
  /** Gallery for this variant, e.g. another colour. Falls back to the product images. */
  images?: ImageAsset[];
}

export interface Product {
  id: ID;
  slug: string;
  sku: string;
  name: string;
  /** One-line positioning statement for cards and heroes. */
  tagline: string;
  description: string;
  brandId: ID;
  categoryId: ID;
  /** Lowest purchasable price across variants. */
  price: Money;
  compareAtPrice?: Money;
  images: ImageAsset[];
  badges: ProductBadge[];
  rating: ProductRating;
  stock: StockInfo;
  variants: ProductVariant[];
  /** Short benefit statements for cards and comparison. */
  highlights: string[];
  specs: ProductSpec[];
  tags: string[];
  isFeatured: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  seo?: SeoMeta;
}

/** Lightweight projection for listings, so cards never need full specs. */
export type ProductSummary = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "tagline"
  | "categoryId"
  | "price"
  | "compareAtPrice"
  | "images"
  | "badges"
  | "rating"
  | "stock"
> & {
  /** Colour swatches from the variants, for small dots on cards. */
  swatches?: string[];
};

export type ProductSort = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export interface ProductQuery {
  categorySlug?: string;
  brandSlug?: string;
  badge?: ProductBadge;
  featured?: boolean;
  tags?: string[];
  search?: string;
  sort?: ProductSort;
  limit?: number;
  offset?: number;
}
