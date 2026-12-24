"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useStore } from "@/lib/store/use-store";
import { cartStore, lineIdFor } from "@/features/cart/cart-store";
import type { ImageAsset, ProductSummary, ProductVariant } from "@/types";
import { clampQuantity, defaultVariant, purchaseState, type PurchaseState } from "./selection";

interface ProductContextValue {
  product: ProductSummary;
  variants: ProductVariant[];
  variant: ProductVariant | undefined;
  selectVariant: (id: string) => void;
  quantity: number;
  setQuantity: (quantity: number) => void;
  /** Gallery position, reset when the variant's images change. */
  imageIndex: number;
  setImageIndex: (index: number) => void;
  /** Units of the selected option already in the bag. */
  inBag: number;
  purchase: PurchaseState;
}

const ProductContext = createContext<ProductContextValue | null>(null);

/**
 * Shared state for one product page: the gallery, purchase panel and
 * sticky bar all read the same selected variant and quantity.
 */
export function ProductProvider({
  product,
  variants,
  images,
  children,
}: {
  product: ProductSummary;
  variants: ProductVariant[];
  /** Every product image for the gallery; defaults to the summary's card images. */
  images?: ImageAsset[];
  children: ReactNode;
}) {
  const [variantId, setVariantId] = useState(() => defaultVariant(variants)?.id);
  const [rawQuantity, setRawQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const variant = variants.find((v) => v.id === variantId);
  const lineId = lineIdFor(product.id, variant?.id);
  const inBag = useStore(cartStore, (s) => s.lines.find((l) => l.id === lineId)?.quantity ?? 0);
  const purchase = useMemo(() => purchaseState(product, variant, inBag, images), [product, variant, inBag, images]);
  // Derived, so switching to a variant with less stock never leaves an impossible quantity.
  const quantity = clampQuantity(rawQuantity, purchase.maxQuantity);

  const value = useMemo<ProductContextValue>(
    () => ({
      product,
      variants,
      variant,
      selectVariant: (id) => {
        const next = variants.find((v) => v.id === id);
        if (!next || next.id === variantId) return;
        // A different gallery starts at its first image.
        if (next.images !== variant?.images) setImageIndex(0);
        setVariantId(id);
      },
      quantity,
      setQuantity: (q) => setRawQuantity(clampQuantity(q, purchase.maxQuantity)),
      imageIndex: Math.min(imageIndex, purchase.images.length - 1),
      setImageIndex,
      inBag,
      purchase,
    }),
    [product, variants, variant, variantId, quantity, imageIndex, inBag, purchase],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProduct() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProduct must be used inside <ProductProvider>");
  return ctx;
}
