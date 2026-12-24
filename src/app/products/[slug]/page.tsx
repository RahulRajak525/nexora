import { Check, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { Badge, Heading, Text, productBadgeMap } from "@/components/ui";
import { formatCount } from "@/lib/utils";
import {
  getAllProductSlugs,
  getBrands,
  getCategories,
  getProductBySlug,
  toSummary,
} from "@/services/catalog";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.tagline };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [categories, brands] = await Promise.all([getCategories(), getBrands()]);
  const category = categories.find((c) => c.id === product.categoryId);
  const brand = brands.find((b) => b.id === product.brandId);
  const specGroups = [...new Set(product.specs.map((s) => s.group))];

  return (
    <>
      <Section spacing="sm">
        <nav aria-label="Breadcrumb" className="mb-6 text-small text-fg-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/products" className="underline-grow hover:text-fg">
                Products
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`/products?category=${category.slug}`} className="underline-grow hover:text-fg">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-fg">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-stack-lg lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface-sunken">
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {brand && (
                  <Link href={`/products?brand=${brand.slug}`} className="text-small font-medium text-accent-text underline-grow">
                    {brand.name}
                  </Link>
                )}
                {product.badges.map((b) => (
                  <Badge key={b} variant={productBadgeMap[b].variant}>
                    {productBadgeMap[b].label}
                  </Badge>
                ))}
              </div>
              <Heading as="h1" size="display-md">
                {product.name}
              </Heading>
              <Text size="lead" tone="muted">
                {product.tagline}
              </Text>
              <p className="flex items-center gap-1.5 text-small text-fg-muted">
                <Star aria-hidden className="size-4 fill-current text-warning" />
                <span className="font-medium text-fg">{product.rating.average.toFixed(1)}</span>
                from {formatCount(product.rating.count)} reviews
              </p>
            </div>

            <PurchasePanel product={toSummary(product)} variants={product.variants} />

            <ul className="flex flex-col gap-2.5 border-t border-border pt-6">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-small">
                  <Check aria-hidden className="size-4 text-accent-text" strokeWidth={2} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted" spacing="sm">
        <div className="grid gap-stack-md lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3">
            <Heading size="title-lg">About {product.name}</Heading>
            <Text tone="muted">{product.description}</Text>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {specGroups.map((group) => (
              <div key={group} className="flex flex-col py-3">
                <dt className="pb-2 text-small font-semibold">{group}</dt>
                {product.specs
                  .filter((s) => s.group === group)
                  .map((s) => (
                    <dd key={s.label} className="flex justify-between gap-4 border-t border-border py-2.5 text-small">
                      <span className="text-fg-muted">{s.label}</span>
                      <span className="text-right">{s.value}</span>
                    </dd>
                  ))}
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
