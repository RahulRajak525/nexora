import { MAX_LINE_QUANTITY } from "@/features/cart/cart-store";
import type { ImageAsset, Money, ProductSummary, ProductVariant, StockInfo } from "@/types";

/**
 * Pure purchase rules for a product page. No React here, so the same rules
 * can run on the server or against API data in Phase 2.
 */

export interface PurchaseState {
  price: Money;
  compareAtPrice?: Money;
  stock: StockInfo;
  images: ImageAsset[];
  /** Largest quantity that can be added now. 0 when it cannot be bought. */
  maxQuantity: number;
  purchasable: boolean;
}

/** First variant that can be bought, so the page never opens on a sold-out option. */
export function defaultVariant(variants: ProductVariant[]): ProductVariant | undefined {
  return variants.find((v) => v.stock.status !== "out_of_stock") ?? variants[0];
}

/**
 * @param gallery Full product gallery. Summaries carry only the two card images,
 *                so the page passes every render here.
 */
export function purchaseState(
  product: ProductSummary,
  variant: ProductVariant | undefined,
  inBag = 0,
  gallery: ImageAsset[] = product.images,
): PurchaseState {
  const stock = variant?.stock ?? product.stock;
  const purchasable = stock.status !== "out_of_stock";
  const stockLimit = stock.status === "preorder" || stock.quantity === undefined ? MAX_LINE_QUANTITY : stock.quantity;
  const maxQuantity = purchasable ? Math.max(0, Math.min(MAX_LINE_QUANTITY, stockLimit) - inBag) : 0;
  return {
    price: variant?.price ?? product.price,
    compareAtPrice: variant ? variant.compareAtPrice : product.compareAtPrice,
    stock,
    images: variant?.images?.length ? variant.images : gallery,
    maxQuantity,
    purchasable: purchasable && maxQuantity > 0,
  };
}

export const clampQuantity = (quantity: number, max: number) =>
  Math.max(1, Math.min(Math.max(1, max), Math.round(quantity) || 1));

/** "Color", "Storage" or "Memory and Storage": what the variant picker is choosing. */
export function optionLabel(variants: ProductVariant[]) {
  return variants[0]?.options.map((o) => o.name).join(" and ") ?? "";
}

/** True when every variant is a colour, so the picker can show swatches. */
export const isColorChoice = (variants: ProductVariant[]) =>
  variants.length > 0 && variants.every((v) => v.options.some((o) => o.swatch));
