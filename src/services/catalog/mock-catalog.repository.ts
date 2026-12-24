import { brands, categories, products } from "@/data/mock";
import type { Brand, Category, Paginated, Product, ProductQuery, ProductSort } from "@/types";
import type { CatalogRepository } from "./catalog.repository";

const DEFAULT_LIMIT = 24;

const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price.amount - b.price.amount,
  "price-desc": (a, b) => b.price.amount - a.price.amount,
  rating: (a, b) => b.rating.average - a.rating.average,
};

/** Text a product can be found by. Shared with the search index. */
export function productHaystack(product: Product): string {
  const category = categories.find((c) => c.id === product.categoryId)?.name ?? "";
  const brand = brands.find((b) => b.id === product.brandId)?.name ?? "";
  return [product.name, product.tagline, category, brand, ...product.tags, ...product.highlights]
    .join(" ")
    .toLowerCase()
    .replace(/-/g, " ");
}

function matchesSearch(product: Product, term: string): boolean {
  const words = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = productHaystack(product);
  return words.every((w) => haystack.includes(w));
}

/**
 * How well `other` complements `product`: same category first, then shared
 * tags, the same brand and a similar price. Phase 2 can swap in a
 * recommendations service behind the same repository method.
 */
export function relatedScore(product: Product, other: Product): number {
  const sameCategory = product.categoryId === other.categoryId ? 10 : 0;
  const sharedTags = other.tags.filter((t) => product.tags.includes(t)).length * 3;
  const sameBrand = product.brandId === other.brandId ? 2 : 0;
  const priceRatio = Math.min(product.price.amount, other.price.amount) / Math.max(product.price.amount, other.price.amount);
  return sameCategory + sharedTags + sameBrand + priceRatio * 2;
}

export const mockCatalogRepository: CatalogRepository = {
  async listProducts(query: ProductQuery = {}): Promise<Paginated<Product>> {
    const { categorySlug, brandSlug, badge, featured, tags, search, sort = "featured" } = query;
    const limit = query.limit ?? DEFAULT_LIMIT;
    const offset = query.offset ?? 0;

    const categoryId = categorySlug
      ? categories.find((c) => c.slug === categorySlug)?.id
      : undefined;
    const brandId = brandSlug ? brands.find((b) => b.slug === brandSlug)?.id : undefined;

    const filtered = products
      .filter((p) => (categorySlug ? p.categoryId === categoryId : true))
      .filter((p) => (brandSlug ? p.brandId === brandId : true))
      .filter((p) => (badge ? p.badges.includes(badge) : true))
      .filter((p) => (featured === undefined ? true : p.isFeatured === featured))
      .filter((p) => (tags?.length ? tags.some((t) => p.tags.includes(t)) : true))
      .filter((p) => (search ? matchesSearch(p, search) : true))
      .sort(sorters[sort]);

    return {
      items: filtered.slice(offset, offset + limit),
      total: filtered.length,
      limit,
      offset,
    };
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    return products.find((p) => p.slug === slug) ?? null;
  },

  async listRelatedProducts(productId: string, limit: number): Promise<Product[]> {
    const product = products.find((p) => p.id === productId);
    if (!product) return [];
    return products
      .filter((p) => p.id !== productId && p.stock.status !== "out_of_stock")
      .map((p) => ({ p, score: relatedScore(product, p) }))
      .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name))
      .slice(0, limit)
      .map(({ p }) => p);
  },

  async listCategories(): Promise<Category[]> {
    return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return categories.find((c) => c.slug === slug) ?? null;
  },

  async listBrands(): Promise<Brand[]> {
    return [...brands].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getBrandBySlug(slug: string): Promise<Brand | null> {
    return brands.find((b) => b.slug === slug) ?? null;
  },
};
