import { cacheTag } from "next/cache";
import type { Product, ProductQuery, ProductSummary, SearchItem } from "@/types";
import type { CatalogRepository } from "./catalog.repository";
import { mockCatalogRepository, productHaystack } from "./mock-catalog.repository";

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
  brands: "brands",
} as const;

/** Strip a product down to what cards, menus and the cart need. */
export function toSummary(p: Product): ProductSummary {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    categoryId: p.categoryId,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    images: p.images.slice(0, 2),
    badges: p.badges,
    rating: p.rating,
    stock: p.stock,
    swatches: p.variants.flatMap((v) => v.options.map((o) => o.swatch)).filter((c): c is string => !!c),
  };
}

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

/** Products to show under "You may also like" on a product page. */
export async function getRelatedProducts(productId: string, limit = 4) {
  "use cache";
  cacheTag(catalogTags.products);
  const items = await repository.listRelatedProducts(productId, limit);
  return items.map(toSummary);
}

/** Summaries for a hand-picked list, in the order given. Unknown slugs are skipped. */
export async function getProductSummaries(slugs: string[]) {
  "use cache";
  cacheTag(catalogTags.products);
  const found = await Promise.all(slugs.map((s) => repository.getProductBySlug(s)));
  return found.filter((p): p is Product => p !== null).map(toSummary);
}

export async function getFeaturedProducts(limit = 4) {
  "use cache";
  cacheTag(catalogTags.products);
  const { items } = await repository.listProducts({ featured: true, limit });
  return items;
}

/** Most recently released products. */
export async function getNewArrivals(limit = 4) {
  "use cache";
  cacheTag(catalogTags.products);
  const { items } = await repository.listProducts({ sort: "newest", limit });
  return items.map(toSummary);
}

/** Category id to display name, for card context lines. */
export async function getCategoryNames() {
  "use cache";
  cacheTag(catalogTags.categories);
  const categories = await repository.listCategories();
  return Object.fromEntries(categories.map((c) => [c.id, c.name]));
}

export async function getAllProductSlugs() {
  "use cache";
  cacheTag(catalogTags.products);
  const { items } = await repository.listProducts({ limit: 1000 });
  return items.map((p) => p.slug);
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

export async function getBrands() {
  "use cache";
  cacheTag(catalogTags.brands);
  return repository.listBrands();
}

export async function getBrandBySlug(slug: string) {
  "use cache";
  cacheTag(catalogTags.brands);
  return repository.getBrandBySlug(slug);
}

/** Product counts per category and brand id, for listings and menus. */
export async function getProductCounts() {
  "use cache";
  cacheTag(catalogTags.products);
  const { items } = await repository.listProducts({ limit: 1000 });
  const byCategory: Record<string, number> = {};
  const byBrand: Record<string, number> = {};
  for (const p of items) {
    byCategory[p.categoryId] = (byCategory[p.categoryId] ?? 0) + 1;
    byBrand[p.brandId] = (byBrand[p.brandId] ?? 0) + 1;
  }
  return { byCategory, byBrand };
}

/**
 * Compact index for the client-side search interface.
 * Phase 2: replace with a search API route; the SearchItem shape stays.
 */
export async function getSearchIndex(): Promise<SearchItem[]> {
  "use cache";
  cacheTag(catalogTags.products, catalogTags.categories, catalogTags.brands);
  const [{ items }, categories, brands] = await Promise.all([
    repository.listProducts({ limit: 1000 }),
    repository.listCategories(),
    repository.listBrands(),
  ]);
  return items.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    category: categories.find((c) => c.id === p.categoryId)?.name ?? "",
    brand: brands.find((b) => b.id === p.brandId)?.name ?? "",
    price: p.price,
    image: p.images[0],
    keywords: productHaystack(p),
  }));
}

export type { CatalogRepository } from "./catalog.repository";
