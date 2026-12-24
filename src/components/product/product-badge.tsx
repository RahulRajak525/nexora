import { Badge, productBadgeMap } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ProductBadge as ProductBadgeType } from "@/types";

export type ProductBadgeProps =
  | { type: ProductBadgeType; className?: string }
  | { type: "discount"; percent: number; className?: string };

/**
 * One badge vocabulary for every product surface. Discounts show the
 * real percentage instead of a generic "Sale" label.
 */
export function ProductBadge(props: ProductBadgeProps) {
  if (props.type === "discount") {
    return (
      <Badge variant="danger" className={cn("tabular-nums", props.className)}>
        <span className="sr-only">Discount </span>−{props.percent}%
      </Badge>
    );
  }
  const { label, variant } = productBadgeMap[props.type];
  return (
    <Badge variant={variant} className={props.className}>
      {label}
    </Badge>
  );
}

/** Up to two badges: the discount first, then the most important label. */
export function pickBadges(badges: ProductBadgeType[], discount: number | null): ProductBadgeProps[] {
  const order: ProductBadgeType[] = ["limited", "new", "bestseller", "exclusive"];
  const label = order.find((b) => badges.includes(b));
  const picked: ProductBadgeProps[] = [];
  if (discount) picked.push({ type: "discount", percent: discount });
  if (label) picked.push({ type: label });
  return picked.slice(0, 2);
}
