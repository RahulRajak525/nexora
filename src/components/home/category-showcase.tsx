import { Section, SectionHeader } from "@/components/layout";
import { CategoryCard, CategoryCarousel } from "@/components/product";
import { getCategories, getProductCounts } from "@/services/catalog";

export async function CategoryShowcase() {
  const [categories, counts] = await Promise.all([getCategories(), getProductCounts()]);
  // Bottom padding trimmed: the next light section brings its own top space.
  return (
    <Section aria-labelledby="categories-title" spacing="md" className="pb-2">
      <CategoryCarousel
        label="Product categories"
        header={
          <SectionHeader
            title={<span id="categories-title">Shop by category</span>}
            description="Eight categories, each with a short list of products we have tested and trust."
          />
        }
      >
        {categories.map((c) => (
          <CategoryCard key={c.id} category={c} productCount={counts.byCategory[c.id] ?? 0} />
        ))}
      </CategoryCarousel>
    </Section>
  );
}
