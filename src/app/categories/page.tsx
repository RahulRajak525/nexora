import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { Icon } from "@/components/ui";
import { getCategories, getProductCounts } from "@/services/catalog";

export const metadata: Metadata = {
  title: "Categories",
  description: "Shop NEXORA by category: audio, phones, laptops, wearables and more.",
};

export default async function CategoriesPage() {
  const [categories, counts] = await Promise.all([getCategories(), getProductCounts()]);

  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          titleAs="h1"
          titleSize="display-lg"
          title="Categories"
          description="Every category we carry, from headphones to full-frame cameras."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const count = counts.byCategory[c.id] ?? 0;
            return (
              <li key={c.id}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group/item flex h-full flex-col gap-8 rounded-lg border border-border bg-surface-raised p-6 transition-[box-shadow,transform] duration-500 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent-text transition-colors duration-(--duration-base) group-hover/item:bg-accent group-hover/item:text-accent-fg">
                    <Icon name={c.icon} className="size-5.5" />
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-title-md font-semibold">{c.name}</span>
                    <span className="text-small text-fg-muted">{c.description}</span>
                    <span className="mt-2 text-caption text-fg-subtle">
                      {count > 0 ? `${count} ${count === 1 ? "product" : "products"}` : "Arriving soon"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
