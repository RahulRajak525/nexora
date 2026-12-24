import { Star } from "lucide-react";
import { cn, formatCount } from "@/lib/utils";
import type { ProductRating } from "@/types";

interface RatingProps {
  rating: ProductRating;
  className?: string;
}

/**
 * Star rating with review count. Demo ratings carry a visible "Demo" tag
 * so sample data is never mistaken for real customer reviews.
 */
export function Rating({ rating, className }: RatingProps) {
  const demo = rating.source === "demo";
  const label = `Rated ${rating.average.toFixed(1)} out of 5 from ${rating.count.toLocaleString("en-US")} ${demo ? "demo " : ""}reviews`;
  return (
    <p className={cn("flex items-center gap-1.5 text-caption", className)}>
      <span className="sr-only">{label}</span>
      <Star aria-hidden className="size-3.5 fill-(--nx-amber-500) text-(--nx-amber-500)" />
      <span aria-hidden className="font-medium text-fg tabular-nums">
        {rating.average.toFixed(1)}
      </span>
      <span aria-hidden className="text-fg-subtle tabular-nums">
        ({formatCount(rating.count)})
      </span>
      {demo && (
        <span
          aria-hidden
          title="Sample rating for the demo storefront"
          className="rounded-xs border border-border-strong px-1 text-[0.6875rem] leading-4 text-fg-subtle"
        >
          Demo
        </span>
      )}
    </p>
  );
}
