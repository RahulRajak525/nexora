import type { CurrencyCode } from "@/types";

/**
 * Brand and storefront settings. The brand name is temporary,
 * so every surface reads it from here instead of hardcoding it.
 */
export const siteConfig = {
  name: "NEXORA",
  legalName: "Nexora Electronics",
  tagline: "Technology, precisely made.",
  description:
    "Headphones, phones, laptops and smart devices, chosen for how well they are built and how long they last.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-US",
  currency: "USD" as CurrencyCode,
  supportEmail: "support@nexora.example",
  /** Static so pages prerender; update each January. */
  copyrightYear: 2026,
  /** Free-shipping threshold in minor units. */
  freeShippingThreshold: 9900,
} as const;

export type SiteConfig = typeof siteConfig;
