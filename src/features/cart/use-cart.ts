"use client";

import { useMemo } from "react";
import { useStore } from "@/lib/store/use-store";
import { cartCount, cartStore, cartSubtotal } from "./cart-store";

export const useCartLines = () => useStore(cartStore, (s) => s.lines);
export const useCartCount = () => useStore(cartStore, (s) => cartCount(s.lines));

export function useCartSubtotal() {
  const lines = useCartLines();
  return useMemo(() => cartSubtotal(lines), [lines]);
}
