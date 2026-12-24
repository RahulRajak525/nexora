"use client";

import { useStore } from "@/lib/store/use-store";
import { wishlistStore } from "./wishlist-store";

export const useWishlistItems = () => useStore(wishlistStore, (s) => s.items);
export const useWishlistCount = () => useStore(wishlistStore, (s) => s.items.length);
export const useIsWishlisted = (id: string) =>
  useStore(wishlistStore, (s) => s.items.some((i) => i.id === id));
