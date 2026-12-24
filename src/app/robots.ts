import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Personal and internal pages. Filtered listings stay crawlable; canonicals point at /products.
      disallow: ["/wishlist", "/design-system", "/studio"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
