"use client";

import { VariantPicker } from "@/components/product/variant-picker";
import { Badge, stockBadgeMap } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { MAX_LINE_QUANTITY } from "@/features/cart/cart-store";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import { useProduct } from "./product-provider";
import { isColorChoice, optionLabel } from "./selection";

export const PURCHASE_ACTIONS_ID = "purchase-actions";

/** Price, stock, options, quantity and the purchase actions on a product page. */
export function ProductPurchase() {
  const { product, variants, variant, selectVariant, quantity, setQuantity, inBag, purchase } = useProduct();
  const { stock } = purchase;
  const lowStock = stock.status === "low_stock" && stock.quantity ? `Only ${stock.quantity} left` : null;
  const soldOut = stock.status === "out_of_stock";
  const atLimit = !soldOut && purchase.maxQuantity === 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Price price={purchase.price} compareAtPrice={purchase.compareAtPrice} size="lg" showSavings />
        <Badge variant={stockBadgeMap[stock.status].variant} dot={stock.status === "low_stock" ? "pulse" : true}>
          {lowStock ?? stockBadgeMap[stock.status].label}
        </Badge>
      </div>

      {variants.length > 1 && (
        <VariantPicker
          variants={variants}
          selectedId={variant?.id}
          onSelect={selectVariant}
          label={optionLabel(variants)}
          swatches={isColorChoice(variants)}
          basePrice={product.price}
        />
      )}

      <div className="flex flex-col gap-3">
        <div id={PURCHASE_ACTIONS_ID} className="flex flex-wrap gap-3">
          {!soldOut && (
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              max={Math.max(1, purchase.maxQuantity)}
              label={`Quantity of ${product.name}`}
            />
          )}
          <AddToCartButton
            product={product}
            variant={variant}
            quantity={quantity}
            size="lg"
            openCartOnAdd
            disabled={atLimit}
            onAdded={() => setQuantity(1)}
            className="min-w-48 flex-1"
          />
          <WishlistButton product={product} size="lg" variant="outline" />
        </div>
        <p className="min-h-5 text-caption text-fg-muted" aria-live="polite">
          {atLimit
            ? `Your bag holds the maximum of ${MAX_LINE_QUANTITY} for this option.`
            : inBag > 0
              ? `${inBag} already in your bag.`
              : stock.status === "preorder"
                ? "Pre-order now. We confirm the ship date by email before you pay."
                : soldOut
                  ? "This option is sold out. Save it to your wishlist or choose another option."
                  : null}
        </p>
      </div>
    </div>
  );
}
