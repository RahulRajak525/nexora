"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { CartDrawer } from "@/features/cart/cart-drawer";
import { useCartCount } from "@/features/cart/use-cart";
import { SearchOverlay } from "@/features/search/search-overlay";
import { useWishlistCount } from "@/features/wishlist/use-wishlist";
import { useOverDark } from "@/hooks/use-over-dark";
import { useScrolled } from "@/hooks/use-scrolled";
import { duration } from "@/lib/animation/tokens";
import { useStore } from "@/lib/store/use-store";
import { uiActions, uiStore } from "@/lib/store/ui-store";
import { cn } from "@/lib/utils";
import type { MegaMenu } from "@/types";
import { RouteChangeListener } from "./active-link";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import type { HeaderData } from "./types";

const isTypingTarget = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export function HeaderClient({ data }: { data: HeaderData }) {
  const scrolled = useScrolled(24);
  const { overDark, remeasure } = useOverDark();
  const [openMenu, setOpenMenu] = useState<MegaMenu["kind"] | null>(null);
  const overlay = useStore(uiStore, (s) => s.overlay);
  const announcement = useStore(uiStore, (s) => s.announcement);
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();

  const onRouteChange = useCallback(() => {
    setOpenMenu(null);
    uiActions.close();
    // The new page may start on a dark or light section.
    requestAnimationFrame(remeasure);
  }, [remeasure]);

  // "/" or Ctrl/Cmd+K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const combo = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      const slash = e.key === "/" && !isTypingTarget(e.target);
      if (!combo && !slash) return;
      e.preventDefault();
      setOpenMenu(null);
      uiActions.open("search");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Clicking outside the header closes an open mega menu.
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-site-header]")) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openMenu]);

  const openOverlay = (name: "search" | "cart" | "menu") => {
    setOpenMenu(null);
    uiActions.open(name);
  };

  return (
    <>
      {/* Tone follows the section underneath: dark glass over dark heroes. */}
      <header
        data-site-header
        data-tone={overDark === null ? undefined : overDark ? "dark" : "light"}
        className="fixed inset-x-0 top-0 z-50 bg-transparent"
      >
        <AnimatePresence>
          {openMenu && (
            <motion.div
              aria-hidden
              className="fixed inset-0 -z-10 bg-carbon-950/15 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: duration.base } }}
              exit={{ opacity: 0, transition: { duration: duration.fast } }}
              onClick={() => setOpenMenu(null)}
            />
          )}
        </AnimatePresence>

        <div
          className={cn(
            "relative isolate mx-auto animate-rise-in transition-[width,margin-top] duration-700 ease-(--ease-out-expo)",
            scrolled ? "mt-3" : "mt-0",
          )}
          style={{ width: scrolled ? "min(calc(100% - 1.5rem), 82rem)" : "100%" }}
        >
          {/* Glass layer kept separate so the mega panel can sit on top crisply. */}
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 -z-10 border-border bg-surface/80 backdrop-blur-xl backdrop-saturate-150",
              "transition-[border-radius,box-shadow,background-color,border-color] duration-700 ease-(--ease-out-expo)",
              scrolled ? "rounded-xl border bg-surface/72 shadow-lg" : "rounded-none border-b",
              openMenu && "bg-surface/95",
            )}
          />

          <div
            className={cn(
              "relative mx-auto flex max-w-site items-center gap-2 transition-[height,padding] duration-700 ease-(--ease-out-expo)",
              scrolled ? "h-15 px-3 sm:px-4 lg:pl-5" : "h-(--header-h) px-gutter",
            )}
          >
            <div className="flex flex-1 items-center lg:flex-none">
              <Logo />
            </div>

            <div className="flex flex-1 justify-center">
              <DesktopNav data={data} openMenu={openMenu} setOpenMenu={setOpenMenu} />
            </div>

            <div className="flex flex-1 items-center justify-end gap-0.5 lg:flex-none">
              <IconButton
                aria-label="Search"
                aria-keyshortcuts="/ Control+K"
                aria-haspopup="dialog"
                aria-expanded={overlay === "search"}
                icon={<Search />}
                onClick={() => openOverlay("search")}
              />
              <IconButton
                href="/wishlist"
                aria-label={`Wishlist, ${wishlistCount} saved`}
                icon={<Heart />}
                count={wishlistCount}
                className="hidden sm:inline-flex"
              />
              <IconButton
                aria-label={`Bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                aria-haspopup="dialog"
                aria-expanded={overlay === "cart"}
                aria-controls="cart-drawer"
                icon={<ShoppingBag />}
                count={cartCount}
                onClick={() => openOverlay("cart")}
              />
              <Button variant="cta" size="sm" href={data.cta.href} className="ml-2 hidden xl:inline-flex">
                {data.cta.label}
              </Button>
              <IconButton
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={overlay === "menu"}
                aria-controls="mobile-menu"
                icon={<Menu />}
                onClick={() => openOverlay("menu")}
                className="ml-1 lg:hidden"
              />
            </div>
          </div>
        </div>
      </header>

      <SearchOverlay
        index={data.searchIndex}
        suggestions={data.searchSuggestions}
        categories={data.categories.map(({ name, slug, icon }) => ({ name, slug, icon }))}
      />
      <CartDrawer />
      <MobileNav data={data} />
      <RouteChangeListener onChange={onRouteChange} />

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
