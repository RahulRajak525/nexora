import type { Brand, Category, Paginated, Product, ProductQuery } from "@/types";

/**
 * The contract every catalog source must satisfy.
 *
 * Phase 1: MockCatalogRepository reads from src/data/mock.
 * Phase 2: an API or database repository implements the same
 * interface, and only src/services/catalog/index.ts changes.
 */
export interface CatalogRepository {
  listProducts(query?: ProductQuery): Promise<Paginated<Product>>;
  getProductBySlug(slug: string): Promise<Product | null>;
  /** Products to suggest alongside one product, best match first. */
  listRelatedProducts(productId: string, limit: number): Promise<Product[]>;
  listCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  listBrands(): Promise<Brand[]>;
  getBrandBySlug(slug: string): Promise<Brand | null>;
}
