import { cacheTag } from "next/cache";
import type { ProductQuery } from "@/types";
import type { CatalogRepository } from "./catalog.repository";
import { mockCatalogRepository } from "./mock-catalog.repository";

/**
 * Public catalog API for the UI. Components import from here only,
 * never from src/data directly.
 *
 * Phase 2: point `repository` at the API implementation. Cache tags
 * are already in place so admin edits can call revalidateTag("products").
 */
const repository: CatalogRepository = mockCatalogRepository;

export const catalogTags = {
  products: "products",
  product: (slug: string) => `product:${slug}`,
  categories: "categories",
} as const;

export async function getProducts(query: ProductQuery = {}) {
  "use cache";
  cacheTag(catalogTags.products);
  return repository.listProducts(query);
}

export async function getProductBySlug(slug: string) {
  "use cache";
  cacheTag(catalogTags.products, catalogTags.product(slug));
  return repository.getProductBySlug(slug);
}

export async function getFeaturedProducts(limit = 4) {
  "use cache";
  cacheTag(catalogTags.products);
  const { items } = await repository.listProducts({ featured: true, limit });
  return items;
}

export async function getCategories() {
  "use cache";
  cacheTag(catalogTags.categories);
  return repository.listCategories();
}

export async function getCategoryBySlug(slug: string) {
  "use cache";
  cacheTag(catalogTags.categories);
  return repository.getCategoryBySlug(slug);
}

export type { CatalogRepository } from "./catalog.repository";
