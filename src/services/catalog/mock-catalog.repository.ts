import { categories, products } from "@/data/mock";
import type { Category, Paginated, Product, ProductQuery, ProductSort } from "@/types";
import type { CatalogRepository } from "./catalog.repository";

const DEFAULT_LIMIT = 24;

const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.isFeatured) - Number(a.isFeatured),
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price.amount - b.price.amount,
  "price-desc": (a, b) => b.price.amount - a.price.amount,
  rating: (a, b) => b.rating.average - a.rating.average,
};

function matchesSearch(product: Product, term: string): boolean {
  const needle = term.trim().toLowerCase();
  if (!needle) return true;
  return [product.name, product.tagline, product.brand, ...product.tags]
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

export const mockCatalogRepository: CatalogRepository = {
  async listProducts(query: ProductQuery = {}): Promise<Paginated<Product>> {
    const { categorySlug, featured, tags, search, sort = "featured" } = query;
    const limit = query.limit ?? DEFAULT_LIMIT;
    const offset = query.offset ?? 0;

    const categoryId = categorySlug
      ? categories.find((c) => c.slug === categorySlug)?.id
      : undefined;

    const filtered = products
      .filter((p) => (categorySlug ? p.categoryId === categoryId : true))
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

  async listCategories(): Promise<Category[]> {
    return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    return categories.find((c) => c.slug === slug) ?? null;
  },
};
