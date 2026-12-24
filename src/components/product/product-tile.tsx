import Image from "next/image";
import Link from "next/link";
import { Badge, productBadgeMap, stockBadgeMap } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import type { ProductSummary } from "@/types";

interface ProductTileProps {
  product: ProductSummary;
  /** Small context line above the name, e.g. the category. */
  eyebrow?: string;
  priority?: boolean;
}

/**
 * Functional listing tile. The full product card design comes in a later
 * stage; this keeps listings, wishlist and add-to-bag working now.
 */
export function ProductTile({ product, eyebrow, priority }: ProductTileProps) {
  const href = `/products/${product.slug}`;
  const image = product.images[0];
  const showStock = product.stock.status !== "in_stock";

  return (
    <article className="group/tile flex flex-col overflow-hidden rounded-lg border border-border bg-surface-raised transition-shadow duration-500 ease-(--ease-out-expo) hover:shadow-md">
      <div className="relative aspect-square bg-surface-sunken">
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0 overflow-hidden">
          <Image
            src={image.src}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover/tile:scale-[1.03]"
          />
        </Link>
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((b) => (
            <Badge key={b} variant={productBadgeMap[b].variant}>
              {productBadgeMap[b].label}
            </Badge>
          ))}
          {showStock && (
            <Badge variant={stockBadgeMap[product.stock.status].variant} dot>
              {stockBadgeMap[product.stock.status].label}
            </Badge>
          )}
        </div>
        <WishlistButton product={product} size="sm" className="absolute top-3 right-3" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-1">
          {eyebrow && <p className="text-caption text-fg-subtle">{eyebrow}</p>}
          <h3 className="font-display text-title-md font-semibold">
            <Link href={href} className="underline-grow">
              {product.name}
            </Link>
          </h3>
          <p className="line-clamp-2 text-small text-fg-muted">{product.tagline}</p>
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} showSavings />
          <AddToCartButton product={product} size="sm" fullWidth />
        </div>
      </div>
    </article>
  );
}
