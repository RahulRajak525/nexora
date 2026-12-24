"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Price } from "@/components/ui/price";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { duration, ease } from "@/lib/animation/tokens";
import { useProduct } from "./product-provider";
import { PURCHASE_ACTIONS_ID } from "./product-purchase";

/**
 * Compact add-to-bag bar for phones and tablets, shown once the main
 * purchase buttons scroll out of view above. Desktop keeps the panel sticky.
 */
export function StickyPurchaseBar() {
  const { product, variant, quantity, purchase, setQuantity } = useProduct();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(PURCHASE_ACTIONS_ID);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      // Only after scrolling past the buttons, not before reaching them.
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const image = purchase.images[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0, transition: { duration: duration.base, ease: ease.outExpo } }}
          exit={{ y: "100%", transition: { duration: duration.fast, ease: ease.outQuart } }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/92 pb-[env(safe-area-inset-bottom)] shadow-lg backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-site items-center gap-3 px-gutter py-3">
            <span className="relative hidden size-12 shrink-0 overflow-hidden rounded-md bg-studio xs:block">
              <Image src={image.src} alt="" fill sizes="48px" className="object-cover" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="truncate text-small font-semibold">
                {product.name}
                {variant && <span className="font-normal text-fg-muted"> · {variant.name}</span>}
              </p>
              <Price price={purchase.price} compareAtPrice={purchase.compareAtPrice} size="sm" />
            </div>
            <AddToCartButton
              product={product}
              variant={variant}
              quantity={quantity}
              openCartOnAdd
              compact
              disabled={!purchase.purchasable}
              onAdded={() => setQuantity(1)}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
