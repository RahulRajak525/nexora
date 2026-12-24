"use client";

import { Heart } from "lucide-react";
import { ProductTile } from "@/components/product/product-tile";
import { Button } from "@/components/ui/button";
import { useWishlistItems } from "@/features/wishlist/use-wishlist";
import { useMounted } from "@/hooks/use-mounted";

export function WishlistView() {
  const mounted = useMounted();
  const items = useWishlistItems();

  if (!mounted) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-fg/[0.05]" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5 py-6">
        <span className="grid size-14 place-items-center rounded-full bg-accent-soft text-accent-text">
          <Heart aria-hidden className="size-6" strokeWidth={1.6} />
        </span>
        <div className="flex flex-col gap-1.5">
          <p className="font-display text-title-lg font-semibold">Nothing saved yet</p>
          <p className="max-w-prose text-fg-muted">
            Tap the heart on any product to keep it here. Your list stays on this device.
          </p>
        </div>
        <Button variant="cta" href="/products">
          Explore products
        </Button>
      </div>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => (
        <li key={p.id}>
          <ProductTile product={p} />
        </li>
      ))}
    </ul>
  );
}
