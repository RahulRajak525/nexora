import { createStore } from "@/lib/store/create-store";
import type { ProductSummary } from "@/types";

/** Phase 1 wishlist in localStorage. Phase 2 syncs it to the account. */
interface WishlistState {
  items: ProductSummary[];
}

const isWishlistState = (value: unknown): value is WishlistState =>
  typeof value === "object" && value !== null && Array.isArray((value as WishlistState).items);

export const wishlistStore = createStore<WishlistState>(
  { items: [] },
  { persistKey: "nexora:wishlist:v2", validate: isWishlistState },
);

export const wishlistActions = {
  /** Returns true when the product is now saved. */
  toggle(product: ProductSummary) {
    let saved = false;
    wishlistStore.set((s) => {
      const exists = s.items.some((i) => i.id === product.id);
      saved = !exists;
      return { items: exists ? s.items.filter((i) => i.id !== product.id) : [product, ...s.items] };
    });
    return saved;
  },
  remove(id: string) {
    wishlistStore.set((s) => ({ items: s.items.filter((i) => i.id !== id) }));
  },
};
