import { siteConfig } from "@/config/site";
import { createStore } from "@/lib/store/create-store";
import type { CartLine, CartLineInput, Money } from "@/types";

/**
 * Phase 1 bag: lives in the browser (localStorage).
 * Phase 2: keep these action names and sync them to a cart API.
 */

export const MAX_LINE_QUANTITY = 10;

interface CartState {
  lines: CartLine[];
}

const isCartState = (value: unknown): value is CartState =>
  typeof value === "object" &&
  value !== null &&
  Array.isArray((value as CartState).lines) &&
  (value as CartState).lines.every((l) => typeof l.id === "string" && typeof l.quantity === "number");

export const cartStore = createStore<CartState>(
  { lines: [] },
  { persistKey: "nexora:cart:v2", validate: isCartState },
);

export const lineIdFor = (productId: string, variantId?: string) =>
  variantId ? `${productId}:${variantId}` : productId;

const clamp = (n: number) => Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.round(n)));

export const cartActions = {
  add(input: CartLineInput, quantity = 1) {
    const id = lineIdFor(input.productId, input.variantId);
    cartStore.set((s) => {
      const existing = s.lines.find((l) => l.id === id);
      if (existing) {
        return {
          lines: s.lines.map((l) =>
            l.id === id ? { ...l, quantity: clamp(l.quantity + quantity) } : l,
          ),
        };
      }
      return { lines: [...s.lines, { ...input, id, quantity: clamp(quantity) }] };
    });
  },
  setQuantity(id: string, quantity: number) {
    cartStore.set((s) => ({
      lines: s.lines.map((l) => (l.id === id ? { ...l, quantity: clamp(quantity) } : l)),
    }));
  },
  remove(id: string) {
    cartStore.set((s) => ({ lines: s.lines.filter((l) => l.id !== id) }));
  },
  /** Put a removed line back where it was (undo). Merges if it was re-added meanwhile. */
  restore(line: CartLine, index: number) {
    cartStore.set((s) => {
      const existing = s.lines.find((l) => l.id === line.id);
      if (existing) {
        return { lines: s.lines.map((l) => (l.id === line.id ? { ...l, quantity: clamp(l.quantity + line.quantity) } : l)) };
      }
      const lines = [...s.lines];
      lines.splice(Math.min(index, lines.length), 0, line);
      return { lines };
    });
  },
  clear() {
    cartStore.set({ lines: [] });
  },
};

export function cartCount(lines: CartLine[]) {
  return lines.reduce((n, l) => n + l.quantity, 0);
}

export function cartSubtotal(lines: CartLine[]): Money {
  return {
    amount: lines.reduce((sum, l) => sum + l.price.amount * l.quantity, 0),
    currency: lines[0]?.price.currency ?? siteConfig.currency,
  };
}
