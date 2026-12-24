import { Section, SectionHeader } from "@/components/layout";
import { getCategoryNames, getNewArrivals, getProducts, toSummary } from "@/services/catalog";
import { getHomeContent } from "@/services/content";
import { TrendingTabs } from "./trending-tabs";

export async function TrendingProducts() {
  const [{ trending }, names, hot, best, fresh] = await Promise.all([
    getHomeContent(),
    getCategoryNames(),
    getProducts({ badge: "trending", limit: 5 }),
    getProducts({ badge: "bestseller", limit: 5 }),
    getNewArrivals(5),
  ]);

  return (
    <Section tone="muted" aria-labelledby="trending-title" spacing="md">
      <TrendingTabs
        categoryNames={names}
        header={<SectionHeader title={<span id="trending-title">{trending.title}</span>} description={trending.description} />}
        tabs={[
          { id: "trending", label: "Trending", products: hot.items.map(toSummary) },
          { id: "bestsellers", label: "Best sellers", products: best.items.map(toSummary) },
          { id: "new", label: "New arrivals", products: fresh },
        ]}
      />
    </Section>
  );
}
