import Image from "next/image";
import Link from "next/link";
import { AnimatedArrow } from "@/components/ui/animated-arrow";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export interface CategoryCardProps {
  category: Category;
  productCount: number;
  sizes?: string;
  className?: string;
}

/** Category tile: a product render above a short label row. */
export function CategoryCard({ category, productCount, sizes = "(min-width: 1024px) 23vw, (min-width: 768px) 31vw, (min-width: 480px) 46vw, 78vw", className }: CategoryCardProps) {
  const image = category.image;
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className={cn(
        "group/button flex h-full flex-col rounded-xl bg-surface-raised p-2 ring-1 ring-border",
        "transition-[transform,translate,scale,rotate,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-lg hover:ring-accent/25 motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <span className="relative block aspect-square overflow-hidden rounded-lg bg-[#eceef1]">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover/button:scale-[1.05]"
          />
        )}
      </span>
      <span className="flex items-center justify-between gap-3 px-3 pt-4 pb-2">
        <span className="flex flex-col">
          <span className="font-display text-title-sm font-semibold">{category.name}</span>
          <span className="text-caption text-fg-subtle">
            {productCount} {productCount === 1 ? "product" : "products"}
          </span>
        </span>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-fg/[0.06] text-fg transition-colors duration-(--duration-base) group-hover/button:bg-fg group-hover/button:text-surface">
          <AnimatedArrow />
        </span>
      </span>
    </Link>
  );
}
