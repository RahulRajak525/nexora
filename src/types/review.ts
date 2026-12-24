import type { ID, ISODateString } from "./common";

export type StarCount = 1 | 2 | 3 | 4 | 5;

/** A customer review. Phase 1 reviews are written for the demo and say so. */
export interface ProductReview {
  id: ID;
  productId: ID;
  author: string;
  location?: string;
  rating: StarCount;
  title: string;
  body: string;
  createdAt: ISODateString;
  /** Variant the reviewer bought, e.g. "Sage" or "256 GB". */
  variantName?: string;
  helpfulCount: number;
  /** "demo" reviews are sample content; "verified" ones come from real orders in Phase 2. */
  source: "demo" | "verified";
}

export interface ReviewSummary {
  average: number;
  count: number;
  /** Number of ratings per star value. Sums to `count`. */
  distribution: Record<StarCount, number>;
  source: "demo" | "verified";
}

export type ReviewSort = "recent" | "helpful" | "highest" | "lowest";
