import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/ui/price";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import { cn, discountPercent } from "@/lib/utils";
import type { ProductSummary } from "@/types";
import { pickBadges, ProductBadge } from "./product-badge";
import { Rating } from "./rating";

export interface ProductCardProps {
  product: ProductSummary;
  /** Context line above the name, usually the category. */
  eyebrow?: string;
  /** Load the image eagerly, for cards in the first visible row. */
  priority?: boolean;
  /** Responsive image sizes; defaults match ProductGrid columns. */
  sizes?: string;
  /** feature: a larger spotlight card whose image fills the available height. */
  variant?: "default" | "feature";
  className?: string;
}

const DEFAULT_SIZES = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 480px) 46vw, 92vw";

function Swatches({ colors, name }: { colors: string[]; name: string }) {
  if (colors.length < 2) return null;
  const shown = colors.slice(0, 4);
  return (
    <span className="flex items-center gap-1" aria-label={`${name} comes in ${colors.length} colours`} role="img">
      {shown.map((c) => (
        <span key={c} className="size-2.5 rounded-full ring-1 ring-fg/20 ring-offset-1 ring-offset-surface-raised" style={{ background: c }} />
      ))}
      {colors.length > shown.length && <span className="text-caption text-fg-subtle">+{colors.length - shown.length}</span>}
    </span>
  );
}

/**
 * Product-first card. The image takes most of the card; on hover it zooms
 * gently and cross-fades to a second angle. The whole card is one link,
 * with the wishlist and add-to-bag controls layered above it.
 */
export function ProductCard({ product, eyebrow, priority, sizes = DEFAULT_SIZES, variant = "default", className }: ProductCardProps) {
  const feature = variant === "feature";
  const href = `/products/${product.slug}`;
  const [front, alternate] = product.images;
  const discount = discountPercent(product.price, product.compareAtPrice);
  const badges = pickBadges(product.badges, discount);
  const stock = product.stock;
  const stockNote =
    stock.status === "low_stock" && stock.quantity
      ? `Only ${stock.quantity} left`
      : stock.status === "preorder"
        ? "Pre-order now, ships soon"
        : stock.status === "out_of_stock"
          ? "Sold out"
          : null;

  const imageClass = "object-cover transition-[opacity,transform,translate,scale,rotate] duration-700 ease-(--ease-out-expo)";

  return (
    <article
      className={cn(
        "group/card relative flex h-full flex-col rounded-xl bg-surface-raised p-2 shadow-xs ring-1 ring-border",
        "transition-[transform,translate,scale,rotate,box-shadow] duration-500 ease-(--ease-out-expo)",
        "hover:-translate-y-1 hover:shadow-lg hover:ring-accent/25 focus-within:ring-accent/40 motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-square overflow-hidden rounded-lg bg-[#eceef1]",
          feature && "lg:flex lg:aspect-auto lg:min-h-0 lg:flex-1 lg:items-center lg:justify-center lg:bg-studio lg:[container-type:size]",
        )}
      >
        {/* Spotlight cards keep the whole render visible in a tall frame. */}
        <div className={cn("absolute inset-0", feature && "lg:mask-soft lg:fit-square lg:relative lg:inset-auto")}>
        <Image
          src={front.src}
          alt={front.alt}
          fill
          priority={priority}
          sizes={sizes}
          placeholder={front.blurDataURL ? "blur" : "empty"}
          blurDataURL={front.blurDataURL}
          className={cn(imageClass, "group-hover/card:scale-[1.045]", alternate && "group-hover/card:opacity-0")}
        />
        {alternate && (
          <Image
            src={alternate.src}
            alt=""
            fill
            sizes={sizes}
            className={cn(imageClass, "scale-[1.02] opacity-0 group-hover/card:scale-[1.045] group-hover/card:opacity-100")}
          />
        )}
        </div>
        {badges.length > 0 && (
          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
            {badges.map((b) => (
              <ProductBadge key={b.type} {...b} />
            ))}
          </div>
        )}
        <WishlistButton product={product} size="sm" className="absolute top-2.5 right-2.5 z-10" />
      </div>

      <div className={cn("flex flex-col gap-2 px-3 pt-4 pb-3", feature ? "lg:px-5 lg:pt-5 lg:pb-4" : "flex-1")}>
        <div className="flex min-h-4 items-center justify-between gap-3">
          {eyebrow && <p className="text-caption text-fg-subtle">{eyebrow}</p>}
          <Swatches colors={product.swatches ?? []} name={product.name} />
        </div>
        <h3 className={cn("font-display leading-tight font-semibold", feature ? "text-title-lg" : "text-title-md")}>
          {/* Stretched link: the whole card opens the product. */}
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-small text-fg-muted">{product.tagline}</p>
        <Rating rating={product.rating} className="mt-0.5" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex flex-col gap-0.5">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            {stockNote && <p className={cn("text-caption", stock.status === "low_stock" ? "text-warning" : "text-fg-subtle")}>{stockNote}</p>}
          </div>
          <AddToCartButton product={product} size="sm" compact className="relative z-10" />
        </div>
      </div>
    </article>
  );
}
