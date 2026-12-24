import { getCategoryNames, getFeaturedProducts, getNewArrivals, toSummary } from "@/services/catalog";
import { getHomeHero } from "@/services/content";
import { CategoryShowcase } from "./category-showcase";
import { ProductShowcase } from "./product-showcase";

export { CategoryShowcase };

/** Featured picks, excluding the product already shown in the hero. */
export async function FeaturedProducts() {
  const [hero, featured, names] = await Promise.all([getHomeHero(), getFeaturedProducts(8), getCategoryNames()]);
  const products = featured.filter((p) => p.slug !== hero.productSlug).slice(0, 4).map(toSummary);
  return (
    <ProductShowcase
      id="featured"
      title="Featured"
      description="Our team's current favourites across sound, screens and wearables."
      products={products}
      categoryNames={names}
      link={{ label: "View all products", href: "/products" }}
    />
  );
}

export async function NewArrivals() {
  const [products, names] = await Promise.all([getNewArrivals(4), getCategoryNames()]);
  return (
    <ProductShowcase
      id="new-arrivals"
      tone="muted"
      title="New arrivals"
      description="The latest additions to the catalogue, released in the last few weeks."
      products={products}
      categoryNames={names}
      link={{ label: "See everything new", href: "/products?sort=newest" }}
    />
  );
}
