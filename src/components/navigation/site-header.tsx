import {
  getCategories,
  getProductCounts,
  getProductSummaries,
  getSearchIndex,
} from "@/services/catalog";
import { getNavigation } from "@/services/navigation";
import { HeaderClient } from "./header-client";
import type { HeaderData } from "./types";

/**
 * Server half of the header: resolves navigation, menu content and the
 * search index once (cached), then hands plain data to the client header.
 */
export async function SiteHeader() {
  const navigation = await getNavigation();
  const productsMenu = navigation.primary.find((i) => i.megaMenu?.kind === "products")?.megaMenu;
  const featuredSlugs = productsMenu?.kind === "products" ? productsMenu.featuredProductSlugs : [];

  const [categories, counts, featuredProducts, searchIndex] = await Promise.all([
    getCategories(),
    getProductCounts(),
    getProductSummaries(featuredSlugs),
    getSearchIndex(),
  ]);

  const data: HeaderData = {
    primary: navigation.primary,
    cta: navigation.cta,
    searchSuggestions: navigation.searchSuggestions,
    categories: categories.map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      description: c.description,
      icon: c.icon,
      productCount: counts.byCategory[c.id] ?? 0,
    })),
    featuredProducts,
    productCount: searchIndex.length,
    searchIndex,
  };

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-70 -translate-y-24 rounded-full bg-fg px-4 py-2 text-small font-medium text-surface transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <HeaderClient data={data} />
      {/* Reserves the header's height so content starts below it. */}
      <div aria-hidden className="h-(--header-h)" />
    </>
  );
}
