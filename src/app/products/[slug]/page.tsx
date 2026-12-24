import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section, SectionHeader } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { ProductGrid } from "@/components/product";
import { Stars } from "@/components/product/stars";
import { Badge, Button, Heading, Text, productBadgeMap } from "@/components/ui";
import { siteConfig } from "@/config/site";
import {
  ProductDelivery,
  ProductMedia,
  ProductProvider,
  ProductPurchase,
  StickyPurchaseBar,
} from "@/features/product";
import { ProductReviews } from "@/features/reviews/product-reviews";
import { summarizeRating } from "@/features/reviews/review-logic";
import { pageMetadata } from "@/lib/metadata";
import { formatCount } from "@/lib/utils";
import {
  getAllProductSlugs,
  getBrands,
  getCategories,
  getProductBySlug,
  getRelatedProducts,
  toSummary,
} from "@/services/catalog";
import { getDeliveryInfo } from "@/services/content";
import { getProductReviews } from "@/services/reviews";
import type { Product } from "@/types";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Shorten to a word boundary for meta descriptions. */
const clip = (text: string, max: number) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return pageMetadata({
    title: product.name,
    description: clip(`${product.tagline} ${product.description}`, 200),
    path: `/products/${product.slug}`,
    image: product.images[0],
  });
}

/** Product structured data. Demo ratings are left out on purpose: they are not real reviews. */
function productJsonLd(product: Product, brandName?: string) {
  const availability: Record<Product["stock"]["status"], string> = {
    in_stock: "https://schema.org/InStock",
    low_stock: "https://schema.org/LimitedAvailability",
    out_of_stock: "https://schema.org/OutOfStock",
    preorder: "https://schema.org/PreOrder",
  };
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.sku,
    image: product.images.map((i) => new URL(i.src, siteConfig.url).toString()),
    ...(brandName ? { brand: { "@type": "Brand", name: brandName } } : {}),
    offers: {
      "@type": "Offer",
      price: (product.price.amount / 100).toFixed(2),
      priceCurrency: product.price.currency,
      availability: availability[product.stock.status],
      url: new URL(`/products/${product.slug}`, siteConfig.url).toString(),
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [categories, brands, reviews, related, delivery] = await Promise.all([
    getCategories(),
    getBrands(),
    getProductReviews(product.id),
    getRelatedProducts(product.id, 4),
    getDeliveryInfo(),
  ]);
  const category = categories.find((c) => c.id === product.categoryId);
  const brand = brands.find((b) => b.id === product.brandId);
  const categoryNames = Object.fromEntries(categories.map((c) => [c.id, c.name]));
  const specGroups = [...new Set(product.specs.map((s) => s.group))];
  const summary = summarizeRating(product.rating);
  const demo = product.rating.source === "demo";

  return (
    <ProductProvider product={toSummary(product)} variants={product.variants} images={product.images}>
      <div className="max-lg:pb-20">
        <Section spacing="sm" className="pt-6">
          <Breadcrumbs
            className="mb-6 lg:mb-8"
            items={[
              { label: "Products", href: "/products" },
              ...(category ? [{ label: category.name, href: `/products?category=${category.slug}` }] : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
            <ProductMedia className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" />

            <div className="flex min-w-0 flex-col gap-7">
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
                <a href="#reviews" className="group/rating flex w-fit items-center gap-2 text-small">
                  <Stars value={product.rating.average} />
                  <span className="font-medium tabular-nums">{product.rating.average.toFixed(1)}</span>
                  <span className="text-fg-muted underline-grow group-hover/rating:text-fg">
                    {formatCount(product.rating.count)} {demo ? "demo ratings" : "ratings"}
                  </span>
                </a>
              </div>

              <ProductPurchase />
              <ProductDelivery info={delivery} />
            </div>
          </div>
        </Section>

        <Section tone="muted" spacing="md" aria-labelledby="overview-title">
          <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <Heading id="overview-title" size="title-lg">
                About {product.name}
              </Heading>
              <Text tone="muted" className="max-w-prose">
                {product.description}
              </Text>
              <ul className="flex flex-col gap-3 pt-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-small font-medium">
                    <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent-text">
                      <Check aria-hidden className="size-3.5" strokeWidth={2.4} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <Heading as="h2" size="title-md" id="specs-title">
                Specifications
              </Heading>
              <dl aria-labelledby="specs-title" className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
                {specGroups.map((group) => (
                  <div key={group} className="flex flex-col py-2">
                    <dt className="pb-2 text-caption font-semibold tracking-wide text-fg-subtle uppercase">{group}</dt>
                    {product.specs
                      .filter((s) => s.group === group)
                      .map((s) => (
                        <dd key={s.label} className="flex justify-between gap-4 border-t border-border py-2.5 text-small">
                          <span className="text-fg-muted">{s.label}</span>
                          <span className="text-right font-medium">{s.value}</span>
                        </dd>
                      ))}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section id="reviews" spacing="md" className="scroll-mt-[var(--header-h)]" aria-labelledby="reviews-title">
          <div className="flex flex-col gap-stack-md">
            <SectionHeader
              titleSize="display-md"
              title={<span id="reviews-title">Reviews</span>}
              kicker={demo ? <Badge variant="outline">Demo content</Badge> : undefined}
            />
            <ProductReviews summary={summary} reviews={reviews} productName={product.name} />
          </div>
        </Section>

        {related.length > 0 && (
          <Section tone="muted" spacing="md" aria-labelledby="related-title">
            <div className="flex flex-col gap-stack-md">
              <SectionHeader
                titleSize="display-md"
                title={<span id="related-title">You may also like</span>}
                description={category ? `More ${category.name.toLowerCase()} and products that pair well with ${product.name}.` : undefined}
                actions={
                  category && (
                    <Button href={`/products?category=${category.slug}`} variant="text" arrow="right">
                      All {category.name.toLowerCase()}
                    </Button>
                  )
                }
              />
              <ProductGrid products={related} categoryNames={categoryNames} />
            </div>
          </Section>
        )}
      </div>
      <StickyPurchaseBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product, brand?.name)).replace(/</g, "\\u003c") }}
      />
    </ProductProvider>
  );
}
