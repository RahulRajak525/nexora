"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Mail, Search, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Sheet } from "@/components/overlay/sheet";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { siteConfig } from "@/config/site";
import { useCartCount } from "@/features/cart/use-cart";
import { useWishlistCount } from "@/features/wishlist/use-wishlist";
import { duration, ease, stagger } from "@/lib/animation/tokens";
import { useStore } from "@/lib/store/use-store";
import { uiActions, uiStore } from "@/lib/store/ui-store";
import { cn } from "@/lib/utils";
import type { MegaMenu } from "@/types";
import { ActiveLink } from "./active-link";
import type { HeaderData } from "./types";

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: stagger.base, delayChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
};

const rowClasses =
  "flex w-full items-center justify-between py-3.5 font-display text-title-lg font-semibold tracking-tight transition-colors aria-[current=page]:text-accent-text";

export function MobileNav({ data }: { data: HeaderData }) {
  const open = useStore(uiStore, (s) => s.overlay === "menu");
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const [expanded, setExpanded] = useState<MegaMenu["kind"] | null>(null);
  const baseId = useId();
  const close = () => {
    uiActions.close();
    setExpanded(null);
  };

  return (
    <Sheet open={open} onClose={close} label="Menu" side="right" id="mobile-menu">
      <div className="flex h-(--header-h) shrink-0 items-center justify-between border-b border-border px-gutter">
        <Logo href="/" />
        <IconButton aria-label="Close menu" icon={<X />} onClick={close} />
      </div>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-gutter py-5">
        <button
          type="button"
          onClick={() => uiActions.open("search")}
          className="flex h-12 items-center gap-3 rounded-md border border-border-strong px-4 text-left text-fg-muted transition-colors hover:border-fg/40"
        >
          <Search aria-hidden className="size-5" strokeWidth={1.6} />
          Search products
        </button>

        <nav aria-label="Main">
          <motion.ul variants={list} initial="hidden" animate="visible" className="flex flex-col divide-y divide-border">
            {data.primary.map((nav) => {
              const menu = nav.megaMenu;
              if (!menu) {
                return (
                  <motion.li key={nav.href} variants={item}>
                    <ActiveLink href={nav.href} match={nav.match ?? nav.href} onClick={close} className={rowClasses}>
                      {nav.label}
                    </ActiveLink>
                  </motion.li>
                );
              }
              const isOpen = expanded === menu.kind;
              const panelId = `${baseId}-${menu.kind}`;
              return (
                <motion.li key={nav.href} variants={item}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setExpanded(isOpen ? null : menu.kind)}
                    className={rowClasses}
                  >
                    {nav.label}
                    <ChevronDown
                      aria-hidden
                      className={cn("size-5 text-fg-muted transition-transform duration-(--duration-base)", isOpen && "rotate-180")}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1, transition: { duration: duration.base, ease: ease.outExpo } }}
                        exit={{ height: 0, opacity: 0, transition: { duration: duration.fast } }}
                        className="overflow-hidden"
                      >
                        {menu.kind === "products" ? (
                          <ul className="flex flex-col pb-4">
                            {menu.collections.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={close}
                                  className="flex items-center gap-3 rounded-md px-2 py-2.5 text-body font-medium hover:bg-fg/[0.05]"
                                >
                                  {link.icon && <Icon name={link.icon} className="size-4.5 text-accent-text" />}
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <ul className="grid grid-cols-2 gap-1 pb-4">
                            {data.categories.map((c) => (
                              <li key={c.id}>
                                <Link
                                  href={`/products?category=${c.slug}`}
                                  onClick={close}
                                  className="flex items-center gap-2.5 rounded-md px-2 py-2.5 text-small font-medium hover:bg-fg/[0.05]"
                                >
                                  <Icon name={c.icon} className="size-4.5 text-accent-text" />
                                  {c.name}
                                </Link>
                              </li>
                            ))}
                            <li className="col-span-2 px-2 pt-2">
                              <Button variant="text" size="sm" href={menu.footerLink.href} onClick={close} arrow>
                                {menu.footerLink.label}
                              </Button>
                            </li>
                          </ul>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </motion.ul>
        </nav>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="secondary"
            href="/wishlist"
            onClick={close}
            leadingIcon={<Heart />}
            aria-label={`Wishlist, ${wishlistCount} saved`}
          >
            Wishlist
            {wishlistCount > 0 && <span className="text-fg-subtle tabular-nums">{wishlistCount}</span>}
          </Button>
          <Button
            variant="secondary"
            onClick={() => uiActions.open("cart")}
            leadingIcon={<ShoppingBag />}
            aria-label={`Bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            Bag
            {cartCount > 0 && <span className="text-fg-subtle tabular-nums">{cartCount}</span>}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-border bg-surface-raised px-gutter pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <Button variant="cta" size="lg" href={data.cta.href} onClick={close} fullWidth>
          {data.cta.label}
        </Button>
        <a
          href={`mailto:${siteConfig.supportEmail}`}
          className="flex items-center justify-center gap-2 text-small text-fg-muted transition-colors hover:text-fg"
        >
          <Mail aria-hidden className="size-4" strokeWidth={1.6} />
          {siteConfig.supportEmail}
        </a>
      </div>
    </Sheet>
  );
}
