import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { Tilt } from "@/components/motion/tilt";
import { AnimatedArrow, Button } from "@/components/ui";
import { productImage } from "@/data/mock";
import { cn } from "@/lib/utils";
import { getCategories, getProductCounts } from "@/services/catalog";
import { getHomeContent } from "@/services/content";
import type { FeaturedCategoryTile } from "@/types";

const cell: Record<FeaturedCategoryTile["layout"], string> = {
  hero: "sm:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2",
  square: "",
};

const frame: Record<FeaturedCategoryTile["layout"], string> = {
  hero: "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto",
  wide: "aspect-[4/5] sm:aspect-[2/1] lg:aspect-auto",
  square: "aspect-[4/5] lg:aspect-auto",
};

/**
 * Bento of large, image-led category tiles. On hover a tile tilts toward
 * the pointer, a soft glare follows it, the product zooms and the arrow
 * opens into a "Shop" label.
 */
export async function FeaturedCategories() {
  const [{ featuredCategories: content }, categories, counts] = await Promise.all([
    getHomeContent(),
    getCategories(),
    getProductCounts(),
  ]);

  return (
    <Section aria-labelledby="featured-categories-title" spacing="md">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          title={<span id="featured-categories-title">{content.title}</span>}
          description={content.description}
          actions={
            <Button variant="text" href="/categories" arrow>
              All {categories.length} categories
            </Button>
          }
        />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-4 xl:auto-rows-[19rem]">
          {content.tiles.map((tile, i) => {
            const category = categories.find((c) => c.slug === tile.categorySlug);
            if (!category) return null;
            const image = productImage(tile.imageSlug, 0, `${category.name}: ${tile.tagline}`);
            const count = counts.byCategory[category.id] ?? 0;
            const wide = tile.layout === "wide";
            return (
              <li key={tile.categorySlug} className={cell[tile.layout]}>
                <Tilt className={cn("h-full", frame[tile.layout])} max={tile.layout === "hero" ? 3 : 5}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className={cn(
                      "group/tile group/button relative isolate flex h-full overflow-hidden rounded-2xl bg-studio ring-1 ring-border transition-shadow duration-500 hover:shadow-xl",
                      wide ? "flex-col sm:flex-row-reverse" : "flex-col",
                    )}
                  >
                    {/* Product: a square frame that fits the space, edges feathered into the tile. */}
                    <span className="relative flex min-h-0 flex-1 items-center justify-center [container-type:size]">
                      <span className="mask-soft fit-square relative">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          priority={i < 2}
                          placeholder={image.blurDataURL ? "blur" : "empty"}
                          blurDataURL={image.blurDataURL}
                          sizes={tile.layout === "square" ? "(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw" : "(min-width: 1024px) 40vw, 92vw"}
                          className="object-cover transition-transform duration-[1200ms] ease-(--ease-out-expo) group-hover/tile:scale-[1.07]"
                        />
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
                      style={{ background: "radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 30%), rgb(255 255 255 / 0.5), transparent 45%)" }}
                    />
                    <span className={cn("relative flex items-end justify-between gap-4 p-5 sm:p-6", wide && "sm:w-[42%] sm:flex-col sm:items-start sm:justify-between")}>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-caption text-fg-subtle">
                          {count} {count === 1 ? "product" : "products"}
                        </span>
                        <span
                          className={cn(
                            "font-display font-semibold",
                            tile.layout === "hero" ? "text-display-md" : tile.layout === "wide" ? "text-title-lg" : "text-title-lg lg:text-title-md",
                          )}
                        >
                          {category.name}
                        </span>
                        <span className="text-small text-fg-muted">{tile.tagline}</span>
                      </span>
                      <span className="flex h-11 shrink-0 items-center rounded-full bg-fg px-3.5 text-surface shadow-md">
                        <span className="max-w-0 overflow-hidden text-small font-medium whitespace-nowrap opacity-0 transition-[max-width,opacity,margin] duration-500 ease-(--ease-out-expo) group-hover/tile:mr-2 group-hover/tile:max-w-44 group-hover/tile:opacity-100 group-focus-visible/tile:mr-2 group-focus-visible/tile:max-w-44 group-focus-visible/tile:opacity-100">
                          Shop {category.name.toLowerCase()}
                        </span>
                        <AnimatedArrow />
                      </span>
                    </span>
                  </Link>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
