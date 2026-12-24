"use client";

import { ProductGallery } from "@/components/product/product-gallery";
import { useProduct } from "./product-provider";

/** Gallery for the selected variant: choosing another colour swaps the images. */
export function ProductMedia({ className }: { className?: string }) {
  const { product, purchase, imageIndex, setImageIndex } = useProduct();
  return (
    <ProductGallery
      images={purchase.images}
      index={imageIndex}
      onIndexChange={setImageIndex}
      productName={product.name}
      className={className}
    />
  );
}
