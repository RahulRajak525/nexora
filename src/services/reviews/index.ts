import { cacheTag } from "next/cache";
import { reviews } from "@/data/mock";
import type { ProductReview } from "@/types";

/**
 * Product reviews. Phase 1 serves demo reviews from mock data.
 * Phase 2: fetch from the reviews API; the return shape stays the same.
 */
export async function getProductReviews(productId: string): Promise<ProductReview[]> {
  "use cache";
  cacheTag("reviews", `reviews:${productId}`);
  return reviews.filter((r) => r.productId === productId);
}
