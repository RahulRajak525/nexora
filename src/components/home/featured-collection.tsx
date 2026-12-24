import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { Button, Price, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import { getProductBySlug } from "@/services/catalog";
import { getHomeContent } from "@/services/content";
import type { Product } from "@/types";

interface FigureProps {
  product: Product;
  caption: string;
  frame: string;
  revealFrom: "bottom" | "left" | "right";
  sizes: string;
  className?: string;
}

function Figure({ product, caption, frame, revealFrom, sizes, className }: FigureProps) {
  const image = product.images[0];
  const href = `/products/${product.slug}`;
  return (
    <figure className={cn("group/button flex flex-col gap-5", className)}>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        data-reveal="clip"
        data-reveal-from={revealFrom}
        className={cn("relative block overflow-hidden rounded-2xl bg-studio", frame)}
      >
        <Image
          src={image.src}
          alt=""
          fill
          sizes={sizes}
          placeholder={image.blurDataURL ? "blur" : "empty"}
          blurDataURL={image.blurDataURL}
          className="object-cover transition-transform duration-[1200ms] ease-(--ease-out-expo) group-hover/button:scale-[1.04]"
        />
      </Link>
      <figcaption data-reveal="rise" className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="flex max-w-[26rem] flex-col gap-1">
          <Link href={href} className="self-start font-display text-title-lg font-semibold underline-grow">
            {product.name}
          </Link>
          <Text size="small" tone="muted">
            {caption}
          </Text>
        </div>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} />
      </figcaption>
    </figure>
  );
}

/** Editorial, asymmetrical showcase: three large images that wipe in on scroll. */
export async function FeaturedCollection() {
  const { collection } = await getHomeContent();
  const products = await Promise.all(collection.items.map((i) => getProductBySlug(i.productSlug)));
  const [a, b, c] = collection.items.map((item, i) => ({ item, product: products[i] }));
  if (!a?.product || !b?.product || !c?.product) return null;

  return (
    <Section tone="muted" aria-labelledby="collection-title" spacing="lg">
      <ScrollScene className="grid gap-x-8 gap-y-stack-lg lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pt-10">
          <p data-reveal="rise" className="text-small font-medium text-accent-text">
            {collection.kicker}
          </p>
          <h2 id="collection-title" data-reveal="rise" className="font-display text-display-lg font-semibold text-balance">
            {collection.title}
          </h2>
          <p data-reveal="rise" className="max-w-[34rem] text-lead text-fg-muted">
            {collection.intro}
          </p>
          <div data-reveal="rise">
            <Button variant="secondary" shape="pill" href={collection.cta.href} arrow>
              {collection.cta.label}
            </Button>
          </div>
        </div>
        <Figure
          product={a.product}
          caption={a.item.caption}
          frame="aspect-[4/5]"
          revealFrom="bottom"
          sizes="(min-width: 1024px) 55vw, 92vw"
          className="lg:col-span-7 lg:row-span-2 lg:row-start-1"
        />
        <Figure
          product={b.product}
          caption={b.item.caption}
          frame="aspect-square"
          revealFrom="right"
          sizes="(min-width: 1024px) 32vw, 92vw"
          className="lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:self-end"
        />
        <Figure
          product={c.product}
          caption={c.item.caption}
          frame="aspect-[16/10]"
          revealFrom="left"
          sizes="(min-width: 1024px) 50vw, 92vw"
          className="lg:col-span-6 lg:col-start-3 lg:row-start-3 lg:mt-10"
        />
      </ScrollScene>
    </Section>
  );
}
