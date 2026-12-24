"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Sheet } from "@/components/overlay/sheet";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { duration, ease } from "@/lib/animation/tokens";
import { siteConfig } from "@/config/site";
import { useStore } from "@/lib/store/use-store";
import { uiActions, uiStore } from "@/lib/store/ui-store";
import { cn, formatMoney } from "@/lib/utils";
import type { CartLine } from "@/types";
import { cartActions, MAX_LINE_QUANTITY } from "./cart-store";
import { orderRequestHref } from "./order-request";
import { useCartCount, useCartLines, useCartSubtotal } from "./use-cart";

const UNDO_MS = 6000;

export function CartDrawer() {
  const open = useStore(uiStore, (s) => s.overlay === "cart");
  const lines = useCartLines();
  const [removed, setRemoved] = useState<{ line: CartLine; index: number } | null>(null);

  useEffect(() => {
    if (!removed) return;
    const t = window.setTimeout(() => setRemoved(null), UNDO_MS);
    return () => window.clearTimeout(t);
  }, [removed]);

  const remove = (line: CartLine) => {
    setRemoved({ line, index: lines.findIndex((l) => l.id === line.id) });
    cartActions.remove(line.id);
    uiActions.announce(`${line.name} removed from your bag. Undo is available.`);
  };
  const undo = () => {
    if (!removed) return;
    cartActions.restore(removed.line, removed.index);
    uiActions.announce(`${removed.line.name} is back in your bag`);
    setRemoved(null);
  };
  const close = () => {
    setRemoved(null);
    uiActions.close();
  };
  const count = useCartCount();
  const subtotal = useCartSubtotal();
  const remaining = Math.max(0, siteConfig.freeShippingThreshold - subtotal.amount);
  const progress = Math.min(1, subtotal.amount / siteConfig.freeShippingThreshold);

  return (
    <Sheet open={open} onClose={close} label="Your bag" side="right" id="cart-drawer">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <h2 className="font-display text-title-md font-semibold">
          Your bag
          {count > 0 && <span className="ml-2 text-fg-subtle tabular-nums">{count}</span>}
        </h2>
        <IconButton aria-label="Close bag" icon={<X />} onClick={close} />
      </header>

      <AnimatePresence initial={false}>
        {removed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto", transition: { duration: duration.base, ease: ease.outExpo } }}
            exit={{ opacity: 0, height: 0, transition: { duration: duration.fast } }}
            className="overflow-hidden border-b border-border bg-surface-sunken"
          >
            <div className="flex items-center justify-between gap-3 px-6 py-3 text-small">
              <p className="min-w-0 truncate text-fg-muted">
                Removed <span className="font-medium text-fg">{removed.line.name}</span>
              </p>
              <button type="button" onClick={undo} className="shrink-0 font-semibold text-accent-text underline-grow">
                Undo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-accent-text">
            <ShoppingBag className="size-7" strokeWidth={1.5} />
          </span>
          <div className="flex flex-col gap-1.5">
            <p className="font-display text-title-md font-semibold">Your bag is empty</p>
            <p className="text-small text-fg-muted">
              Add a product and it will wait here until you are ready to order.
            </p>
          </div>
          <Button variant="cta" href="/products" onClick={close}>
            Explore products
          </Button>
        </div>
      ) : (
        <>
          <div className="border-b border-border px-6 py-4">
            <p className="text-small text-fg-muted">
              {remaining > 0 ? (
                <>
                  Add <span className="font-medium text-fg">{formatMoney({ ...subtotal, amount: remaining })}</span> more for free shipping.
                </>
              ) : (
                <span className="font-medium text-success">Your order ships free.</span>
              )}
            </p>
            <div
              className="mt-2.5 h-1 overflow-hidden rounded-full bg-fg/[0.08]"
              role="progressbar"
              aria-label="Progress to free shipping"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
            >
              <div
                className="h-full origin-left rounded-full bg-accent transition-transform duration-(--duration-slow) ease-(--ease-out-expo)"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>

          <ul className="flex-1 divide-y divide-border overflow-y-auto overscroll-contain px-6">
            <AnimatePresence initial={false}>
            {lines.map((line) => (
              <motion.li
                key={line.id}
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto", transition: { duration: duration.base, ease: ease.outExpo } }}
                exit={{ opacity: 0, height: 0, transition: { duration: duration.fast, ease: ease.outQuart } }}
                className="overflow-hidden"
              >
              <div className="flex gap-4 py-5">
                <Link
                  href={`/products/${line.slug}`}
                  onClick={close}
                  className="relative size-20 shrink-0 overflow-hidden rounded-md bg-surface-sunken"
                >
                  <Image src={line.image.src} alt={line.image.alt} fill sizes="80px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${line.slug}`}
                        onClick={close}
                        className="block truncate text-small font-semibold underline-grow"
                      >
                        {line.name}
                      </Link>
                      {line.variantName && <p className="text-caption text-fg-muted">{line.variantName}</p>}
                    </div>
                    <Price price={{ ...line.price, amount: line.price.amount * line.quantity }} size="sm" />
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <QuantityStepper
                      size="sm"
                      editable={false}
                      value={line.quantity}
                      max={MAX_LINE_QUANTITY}
                      label={`Quantity of ${line.name}`}
                      onChange={(q) => cartActions.setQuantity(line.id, q)}
                    />
                    <IconButton
                      size="sm"
                      aria-label={`Remove ${line.name} from bag`}
                      icon={<Trash />}
                      className="text-fg-muted hover:text-danger"
                      onClick={() => remove(line)}
                    />
                  </div>
                </div>
              </div>
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>

          <footer className={cn("flex flex-col gap-4 border-t border-border bg-surface-raised px-6 pt-5 pb-6")}>
            <div className="flex items-baseline justify-between">
              <span className="text-small text-fg-muted">Subtotal</span>
              <span className="font-display text-title-md font-semibold tabular-nums">{formatMoney(subtotal)}</span>
            </div>
            <p className="text-caption text-fg-subtle">
              We confirm stock, delivery and tax by email before you pay.
            </p>
            <Button variant="accent" size="lg" fullWidth href={orderRequestHref(lines)} arrow="up-right">
              Send order request
            </Button>
            <Button variant="secondary" size="md" fullWidth onClick={close}>
              Continue shopping
            </Button>
          </footer>
        </>
      )}
    </Sheet>
  );
}
