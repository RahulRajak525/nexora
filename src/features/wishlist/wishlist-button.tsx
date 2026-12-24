"use client";

import { Heart } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import { uiActions } from "@/lib/store/ui-store";
import type { ProductSummary } from "@/types";
import { useIsWishlisted } from "./use-wishlist";
import { wishlistActions } from "./wishlist-store";

interface WishlistButtonProps {
  product: ProductSummary;
  size?: "sm" | "md" | "lg";
  variant?: "soft" | "outline" | "ghost";
  className?: string;
}

export function WishlistButton({ product, size = "md", variant = "soft", className }: WishlistButtonProps) {
  const saved = useIsWishlisted(product.id);
  return (
    <IconButton
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      pressed={saved}
      size={size}
      variant={variant}
      className={className}
      icon={<Heart className={saved ? "animate-pop" : undefined} />}
      onClick={() => {
        const nowSaved = wishlistActions.toggle(product);
        uiActions.announce(nowSaved ? `${product.name} saved to your wishlist` : `${product.name} removed from your wishlist`);
      }}
    />
  );
}
