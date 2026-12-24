import { siteConfig } from "@/config/site";
import type { DeliveryInfo } from "@/types";

/** Placeholder delivery terms. Phase 2 reads live rates from the shipping provider. */
export const deliveryInfo: DeliveryInfo = {
  options: [
    {
      id: "standard",
      name: "Standard delivery",
      businessDays: [2, 4],
      price: { amount: 699, currency: "USD" },
      freeOver: { amount: siteConfig.freeShippingThreshold, currency: "USD" },
    },
    { id: "express", name: "Express delivery", businessDays: [1, 1], price: { amount: 1499, currency: "USD" } },
  ],
  cutoffHour: 14,
  returnDays: 30,
  warrantyYears: 2,
};
