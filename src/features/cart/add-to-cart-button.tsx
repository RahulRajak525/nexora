"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, type ButtonSize } from "@/components/ui/button";
import { uiActions } from "@/lib/store/ui-store";
import { cn } from "@/lib/utils";
import type { ProductSummary, ProductVariant } from "@/types";
import { cartActions } from "./cart-store";

export interface AddToCartButtonProps {
  product: ProductSummary;
  /** Selected variant, when the product has options. */
  variant?: ProductVariant;
  quantity?: number;
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Open the bag drawer after adding. */
  openCartOnAdd?: boolean;
  /** Short labels ("Add", "Added") for product cards. */
  compact?: boolean;
  /** Block adding for reasons other than stock, e.g. the bag already holds the limit. */
  disabled?: boolean;
  /** Called after the line is added, e.g. to reset a quantity picker. */
  onAdded?: () => void;
  className?: string;
}

const ADDED_MS = 1800;

/**
 * Adds a product to the bag and confirms in place: the bag icon morphs
 * to a check, the button turns green, and screen readers hear the result.
 */
export function AddToCartButton({
  product,
  variant,
  quantity = 1,
  size = "md",
  fullWidth,
  openCartOnAdd,
  compact,
  disabled,
  onAdded,
  className,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);
  const stock = variant?.stock ?? product.stock;
  const soldOut = stock.status === "out_of_stock";
  const label = soldOut
    ? "Sold out"
    : added
      ? compact
        ? "Added"
        : "Added to bag"
      : stock.status === "preorder"
        ? "Pre-order"
        : compact
          ? "Add"
          : "Add to bag";

  // Card buttons say only "Add"; screen readers still hear which product.
  const compactName = soldOut
    ? `${product.name} is sold out`
    : added
      ? `${product.name} added to bag`
      : stock.status === "preorder"
        ? `Pre-order ${product.name}`
        : `Add ${product.name} to bag`;

  useEffect(() => {
    if (!added) return;
    const t = window.setTimeout(() => setAdded(false), ADDED_MS);
    return () => window.clearTimeout(t);
  }, [added]);

  const add = () => {
    cartActions.add(
      {
        productId: product.id,
        variantId: variant?.id,
        slug: product.slug,
        name: product.name,
        variantName: variant?.name,
        image: variant?.images?.[0] ?? product.images[0],
        price: variant?.price ?? product.price,
      },
      quantity,
    );
    const units = quantity > 1 ? `${quantity} × ` : "";
    uiActions.announce(`${units}${product.name}${variant ? `, ${variant.name},` : ""} added to your bag`);
    setAdded(true);
    onAdded?.();
    if (openCartOnAdd) uiActions.open("cart");
  };

  return (
    <Button
      variant="primary"
      size={size}
      fullWidth={fullWidth}
      disabled={soldOut || disabled}
      onClick={add}
      aria-label={compact ? compactName : undefined}
      className={cn(added && "bg-success text-porcelain-0 hover:bg-success", className)}
      leadingIcon={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={added ? "added" : "idle"}
            className="inline-flex size-full"
            initial={{ scale: 0.4, opacity: 0, rotate: added ? -30 : 0 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {added ? <Check className="size-full" strokeWidth={2.2} /> : <ShoppingBag className="size-full" />}
          </motion.span>
        </AnimatePresence>
      }
    >
      {label}
    </Button>
  );
}
