import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { AnimatedArrow } from "@/components/ui";
import { getBrands, getProductCounts } from "@/services/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Brands",
  description: "The brands NEXORA works with, from our own line to specialist makers.",
  path: "/brands",
});

export default async function BrandsPage() {
  const [brands, counts] = await Promise.all([getBrands(), getProductCounts()]);

  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          titleAs="h1"
          titleSize="display-lg"
          title="Brands"
          description="Our own line and a small group of specialist makers we test and trust."
        />
        <ul className="flex flex-col border-t border-border">
          {brands.map((b) => {
            const count = counts.byBrand[b.id] ?? 0;
            return (
              <li key={b.id} className="border-b border-border">
                <Link
                  href={`/products?brand=${b.slug}`}
                  className="group/button grid items-center gap-2 py-7 transition-colors md:grid-cols-[1fr_2fr_auto] md:gap-8"
                >
                  <span className="font-display text-title-lg font-semibold">{b.name}</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-fg-muted">{b.description}</span>
                    <span className="text-caption text-fg-subtle">
                      {b.country} · {count} {count === 1 ? "product" : "products"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-small font-medium text-accent-text">
                    Shop {b.name}
                    <AnimatedArrow />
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
