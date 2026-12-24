import type { ProductRating, ProductReview, ReviewSort, ReviewSummary, StarCount } from "@/types";

export const STARS: StarCount[] = [5, 4, 3, 2, 1];

/**
 * Spread a rating count across star values so the mean matches the average.
 * Used for demo ratings, which store only average and count. Phase 2 reads
 * the real distribution from the reviews API instead.
 */
export function estimateDistribution(average: number, count: number): Record<StarCount, number> {
  // Weights fall off geometrically from 5 stars; find the falloff that hits the mean.
  const meanFor = (k: number) => {
    let sum = 0;
    let weighted = 0;
    for (const s of STARS) {
      const w = Math.exp(-k * (5 - s));
      sum += w;
      weighted += w * s;
    }
    return weighted / sum;
  };
  let lo = -5;
  let hi = 12;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    // A steeper falloff concentrates ratings on 5 stars and raises the mean.
    if (meanFor(mid) > average) hi = mid;
    else lo = mid;
  }
  const k = (lo + hi) / 2;
  const weights = STARS.map((s) => Math.exp(-k * (5 - s)));
  const total = weights.reduce((a, b) => a + b, 0);
  const counts = weights.map((w) => Math.floor((w / total) * count));
  counts[0] += count - counts.reduce((a, b) => a + b, 0);
  return { 5: counts[0], 4: counts[1], 3: counts[2], 2: counts[3], 1: counts[4] };
}

export function summarizeRating(rating: ProductRating): ReviewSummary {
  return {
    average: rating.average,
    count: rating.count,
    distribution: estimateDistribution(rating.average, rating.count),
    source: rating.source,
  };
}

const sorters: Record<ReviewSort, (a: ProductReview, b: ProductReview) => number> = {
  recent: (a, b) => b.createdAt.localeCompare(a.createdAt),
  helpful: (a, b) => b.helpfulCount - a.helpfulCount,
  highest: (a, b) => b.rating - a.rating || b.createdAt.localeCompare(a.createdAt),
  lowest: (a, b) => a.rating - b.rating || b.createdAt.localeCompare(a.createdAt),
};

export function sortReviews(reviews: ProductReview[], sort: ReviewSort, stars?: StarCount | null) {
  return reviews.filter((r) => !stars || r.rating === stars).sort(sorters[sort]);
}

export const reviewSortLabels: Record<ReviewSort, string> = {
  recent: "Most recent",
  helpful: "Most helpful",
  highest: "Highest rated",
  lowest: "Lowest rated",
};
