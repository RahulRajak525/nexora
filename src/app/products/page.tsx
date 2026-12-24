import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Section, SectionHeader } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { ProductGrid } from "@/components/product";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { getBrands, getCategories, getProducts, toSummary } from "@/services/catalog";
import type { ProductBadge, ProductQuery, ProductSort } from "@/types";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: "Browse every NEXORA product by category, brand and price.",
  path: "/products",
});

const SORTS: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const BADGE_TITLES: Partial<Record<ProductBadge, string>> = {
  bestseller: "Bestsellers",
  sale: "On sale",
  new: "New arrivals",
};

type Params = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function hrefWith(current: Params, patch: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...current, ...patch })) {
    const value = first(v);
    if (value) params.set(k, value);
  }
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

const chip =
  "inline-flex h-9 items-center rounded-full border px-4 text-small font-medium transition-colors duration-(--duration-base)";

async function ProductResults({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const sortParam = first(params.sort);
  const sort = SORTS.some((s) => s.value === sortParam) ? (sortParam as ProductSort) : "featured";
  const badgeParam = first(params.badge) as ProductBadge | undefined;
  const query: ProductQuery = {
    categorySlug: first(params.category),
    brandSlug: first(params.brand),
    badge: badgeParam && BADGE_TITLES[badgeParam] ? badgeParam : undefined,
    search: first(params.q),
    sort,
  };

  const [{ items, total }, categories, brands] = await Promise.all([
    getProducts(query),
    getCategories(),
    getBrands(),
  ]);
  const category = categories.find((c) => c.slug === query.categorySlug);
  const brand = brands.find((b) => b.slug === query.brandSlug);
  const title = query.search
    ? `Results for “${query.search}”`
    : (category?.name ?? brand?.name ?? (query.badge ? BADGE_TITLES[query.badge] : undefined) ??
      (sort === "newest" ? "New arrivals" : "All products"));
  const description =
    category?.description ?? brand?.description ?? `${total} ${total === 1 ? "product" : "products"}`;
  const categoryNames = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <Breadcrumbs
          className="-mb-2"
          items={
            category || brand || query.search || query.badge
              ? [{ label: "Products", href: "/products" }, { label: title }]
              : [{ label: "Products" }]
          }
        />
        <SectionHeader titleAs="h1" titleSize="display-lg" title={title} description={description} />

        <div className="flex flex-col gap-4 border-y border-border py-4 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          <nav
            aria-label="Categories"
            className="-mx-gutter min-w-0 overflow-x-auto px-gutter scrollbar-none [mask-image:linear-gradient(to_right,black_88%,transparent)] xl:mx-0 xl:px-0"
          >
            <ul className="flex gap-2">
              <li>
                <Link
                  href={hrefWith(params, { category: undefined })}
                  aria-current={!category ? "page" : undefined}
                  className={cn(chip, !category ? "border-fg bg-fg text-surface" : "border-border-strong hover:border-fg/45")}
                >
                  All
                </Link>
              </li>
              {categories.map((c) => {
                const active = c.slug === category?.slug;
                return (
                  <li key={c.id}>
                    <Link
                      href={hrefWith(params, { category: c.slug })}
                      aria-current={active ? "page" : undefined}
                      className={cn(chip, "whitespace-nowrap", active ? "border-fg bg-fg text-surface" : "border-border-strong hover:border-fg/45")}
                    >
                      {c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <nav aria-label="Sort" className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 text-small">
            <span className="text-fg-subtle">Sort</span>
            {SORTS.map((s) => (
              <Link
                key={s.value}
                href={hrefWith(params, { sort: s.value === "featured" ? undefined : s.value })}
                aria-current={s.value === sort ? "page" : undefined}
                className="pb-0.5 text-fg-muted underline-grow hover:text-fg aria-[current=page]:font-medium aria-[current=page]:text-fg"
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-start gap-4 py-10">
            <p className="font-display text-title-lg font-semibold">No products match these filters</p>
            <p className="text-fg-muted">Try another category or a broader search.</p>
            <Button href="/products" variant="secondary">
              Clear filters
            </Button>
          </div>
        ) : (
          <>
            <h2 className="sr-only">
              {total} {total === 1 ? "product" : "products"}
            </h2>
            <ProductGrid products={items.map(toSummary)} categoryNames={categoryNames} priorityCount={4} />
          </>
        )}
      </div>
    </Section>
  );
}

function ResultsFallback() {
  return (
    <Section spacing="sm" aria-busy="true">
      <div className="flex flex-col gap-stack-md">
        <div className="h-14 w-72 animate-pulse rounded-md bg-fg/[0.06]" />
        <div className="h-16 animate-pulse rounded-md bg-fg/[0.04]" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="aspect-[4/5] animate-pulse rounded-xl bg-fg/[0.05]" />
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <Suspense fallback={<ResultsFallback />}>
      <ProductResults searchParams={searchParams} />
    </Suspense>
  );
}
