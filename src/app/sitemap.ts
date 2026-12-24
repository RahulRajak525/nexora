import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/metadata";
import { getProducts } from "@/services/catalog";
import { getInfoPages } from "@/services/content";

/**
 * Public, indexable pages. Personal and internal routes (wishlist,
 * design system, studio) are left out. Phase 2 adds products from the API
 * automatically, since this reads the same services as the pages.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Filtered listings (/products?category=) are not listed: they share the /products canonical.
  const [{ items: products }, support, legal] = await Promise.all([
    getProducts({ limit: 1000 }),
    getInfoPages("support"),
    getInfoPages("legal"),
  ]);
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly", lastModified?: string) => ({
    url: absoluteUrl(path),
    priority,
    changeFrequency,
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    page("/", 1, "daily"),
    page("/products", 0.9, "daily"),
    page("/categories", 0.7, "weekly"),
    page("/brands", 0.6, "monthly"),
    page("/about", 0.5, "yearly"),
    page("/support", 0.5, "monthly"),
    page("/legal", 0.2, "yearly"),
    ...products.map((p) => page(`/products/${p.slug}`, 0.8, "weekly", p.updatedAt)),
    ...support.map((s) => page(`/support/${s.slug}`, 0.4, "monthly")),
    ...legal.map((l) => page(`/legal/${l.slug}`, 0.2, "yearly")),
  ];
}
