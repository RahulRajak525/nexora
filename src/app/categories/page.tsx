import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/layout";
import { CategoryCard } from "@/components/product";
import { getCategories, getProductCounts } from "@/services/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Categories",
  description: "Shop NEXORA by category: smartphones, laptops, headphones, televisions and more.",
  path: "/categories",
});

export default async function CategoriesPage() {
  const [categories, counts] = await Promise.all([getCategories(), getProductCounts()]);

  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          titleAs="h1"
          titleSize="display-lg"
          title="Categories"
          description="Every category we carry, from phones and laptops to televisions and smart home devices."
        />
        <ul className="grid grid-cols-1 gap-x-5 gap-y-7 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((c) => (
            <li key={c.id}>
              <CategoryCard category={c} productCount={counts.byCategory[c.id] ?? 0} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
