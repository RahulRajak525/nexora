import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/utils/format";
import type { CartLine } from "@/types";
import { cartCount, cartSubtotal } from "./cart-store";

/**
 * Phase 1 checkout: a prefilled email to the sales team.
 * Phase 2 replaces this with a real checkout; the bag UI stays the same.
 */
export function orderRequestHref(lines: CartLine[]) {
  const count = cartCount(lines);
  const subject = `Order request: ${count} ${count === 1 ? "item" : "items"}`;
  const items = lines.map((l) => {
    const name = l.variantName ? `${l.name} (${l.variantName})` : l.name;
    return `- ${name} x ${l.quantity}: ${formatMoney({ ...l.price, amount: l.price.amount * l.quantity })}`;
  });
  const body = [
    "Hello NEXORA team,",
    "",
    "I would like to order:",
    ...items,
    "",
    `Subtotal: ${formatMoney(cartSubtotal(lines))}`,
    "",
    "Name:",
    "Phone:",
    "Delivery address:",
  ].join("\n");

  return `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
