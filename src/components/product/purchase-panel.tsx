"use client";

import { useState } from "react";
import { Badge, stockBadgeMap } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import { cn } from "@/lib/utils";
import type { ProductSummary, ProductVariant } from "@/types";

interface PurchasePanelProps {
  product: ProductSummary;
  variants: ProductVariant[];
}

/** Variant choice, price, stock and the purchase actions on a product page. */
export function PurchasePanel({ product, variants }: PurchasePanelProps) {
  const [variantId, setVariantId] = useState(variants[0]?.id);
  const variant = variants.find((v) => v.id === variantId);
  const stock = variant?.stock ?? product.stock;
  const optionName = variants[0]?.options.map((o) => o.name).join(" and ");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Price
          price={variant?.price ?? product.price}
          compareAtPrice={variant?.compareAtPrice ?? product.compareAtPrice}
          size="lg"
          showSavings
        />
        <Badge variant={stockBadgeMap[stock.status].variant} dot={stock.status === "low_stock" ? "pulse" : true}>
          {stockBadgeMap[stock.status].label}
        </Badge>
      </div>

      {variants.length > 0 && (
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-small font-medium">
            {optionName}: <span className="text-fg-muted">{variant?.name}</span>
          </legend>
          <div role="radiogroup" aria-label={optionName} className="flex flex-wrap gap-2">
            {variants.map((v) => {
              const selected = v.id === variantId;
              const swatch = v.options.find((o) => o.swatch)?.swatch;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setVariantId(v.id)}
                  className={cn(
                    "inline-flex h-11 items-center gap-2.5 rounded-full border px-4 text-small font-medium transition-[border-color,background-color,box-shadow] duration-(--duration-base)",
                    selected
                      ? "border-fg bg-fg/[0.04] shadow-[inset_0_0_0_1px_var(--fg)]"
                      : "border-border-strong hover:border-fg/45",
                    v.stock.status === "out_of_stock" && "text-fg-subtle line-through",
                  )}
                >
                  {swatch && (
                    <span aria-hidden className="size-4 rounded-full border border-border-strong" style={{ background: swatch }} />
                  )}
                  {v.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="flex gap-3">
        <AddToCartButton product={product} variant={variant} size="lg" fullWidth className="flex-1" />
        <WishlistButton product={product} size="lg" variant="outline" />
      </div>
    </div>
  );
}
