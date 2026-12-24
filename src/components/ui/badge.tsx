import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { ProductBadge, StockStatus } from "@/types";

export type BadgeVariant =
  | "neutral"
  | "outline"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "signal"
  | "spectrum";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-fg/[0.07] text-fg",
  outline: "border border-border-strong text-fg-muted",
  accent: "bg-accent-soft text-accent-text",
  success: "bg-success/12 text-success",
  warning: "bg-warning/14 text-warning",
  danger: "bg-danger/12 text-danger",
  signal: "bg-signal/12 text-signal-text",
  /* Signature fill. Use for "limited" and launch moments only. */
  spectrum: "bg-spectrum text-porcelain-0",
};

const sizes = {
  sm: "h-6 px-2.5 text-caption",
  md: "h-7 px-3 text-small",
} as const;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: keyof typeof sizes;
  /** Leading status dot. "pulse" animates it for live states. */
  dot?: boolean | "pulse";
}

export function Badge({
  variant = "neutral",
  size = "sm",
  dot,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden
          className={cn(
            "size-1.5 rounded-full bg-current",
            dot === "pulse" && "animate-pulse-signal",
          )}
        />
      )}
      {children}
    </span>
  );
}

/* Domain mappings keep product UI consistent wherever badges appear. */

export const productBadgeMap: Record<ProductBadge, { label: string; variant: BadgeVariant }> = {
  new: { label: "New", variant: "accent" },
  bestseller: { label: "Best seller", variant: "neutral" },
  trending: { label: "Trending", variant: "signal" },
  sale: { label: "Sale", variant: "danger" },
  limited: { label: "Limited edition", variant: "spectrum" },
  exclusive: { label: "Online exclusive", variant: "outline" },
};

export const stockBadgeMap: Record<StockStatus, { label: string; variant: BadgeVariant }> = {
  in_stock: { label: "In stock", variant: "success" },
  low_stock: { label: "Only a few left", variant: "warning" },
  out_of_stock: { label: "Sold out", variant: "outline" },
  preorder: { label: "Pre-order", variant: "accent" },
};
