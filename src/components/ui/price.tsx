import { cn, discountPercent, formatMoney } from "@/lib/utils";
import type { Money } from "@/types";

export interface PriceProps {
  price: Money;
  compareAtPrice?: Money;
  size?: "sm" | "md" | "lg";
  /** Show "Save 12%" next to discounted prices. */
  showSavings?: boolean;
  className?: string;
}

const sizes = {
  sm: "text-small",
  md: "text-title-sm",
  lg: "text-title-lg font-display",
} as const;

export function Price({ price, compareAtPrice, size = "md", showSavings, className }: PriceProps) {
  const savings = discountPercent(price, compareAtPrice);
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2 tabular-nums", className)}>
      <span className={cn("font-semibold text-fg", sizes[size])}>
        {savings !== null && <span className="sr-only">Sale price </span>}
        {formatMoney(price)}
      </span>
      {savings !== null && compareAtPrice && (
        <>
          <s className="text-small text-fg-subtle">
            <span className="sr-only">Original price </span>
            {formatMoney(compareAtPrice)}
          </s>
          {showSavings && (
            <span className="text-caption font-medium text-danger">Save {savings}%</span>
          )}
        </>
      )}
    </span>
  );
}
