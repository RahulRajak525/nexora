import type { ID, ImageAsset, Money } from "./common";

/**
 * A cart line keeps a snapshot of what the shopper saw when adding it.
 * Phase 2 re-prices lines on the server before checkout.
 */
export interface CartLine {
  /** productId, or productId:variantId when a variant is chosen. */
  id: string;
  productId: ID;
  variantId?: ID;
  slug: string;
  name: string;
  variantName?: string;
  image: ImageAsset;
  price: Money;
  quantity: number;
}

export type CartLineInput = Omit<CartLine, "id" | "quantity">;
