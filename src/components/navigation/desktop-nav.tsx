"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
import { spring } from "@/lib/animation/tokens";
import { panelVariants } from "@/lib/animation/variants";
import { cn } from "@/lib/utils";
import type { MegaMenu, PrimaryNavItem } from "@/types";
import { ActiveLink, WhenActive } from "./active-link";
import { MegaMenuCategories } from "./mega-menu-categories";
import { MegaMenuProducts } from "./mega-menu-products";
import type { HeaderData } from "./types";

type MenuKind = MegaMenu["kind"];

const OPEN_DELAY = 80;
const CLOSE_DELAY = 180;

const itemClasses =
  "relative isolate inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-small font-medium text-fg-muted transition-colors duration-(--duration-base) hover:text-fg aria-[current=page]:text-fg aria-expanded:text-fg";

function HoverPill() {
  return (
    <motion.span
      layoutId="nav-hover-pill"
      aria-hidden
      className="absolute inset-0 -z-10 rounded-full bg-fg/[0.06]"
      transition={spring.snappy}
    />
  );
}

function ActiveBar() {
  return (
    <motion.span
      layoutId="nav-active-bar"
      aria-hidden
      className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-accent"
      transition={spring.gentle}
    />
  );
}

interface DesktopNavProps {
  data: HeaderData;
  openMenu: MenuKind | null;
  setOpenMenu: (kind: MenuKind | null) => void;
}

export function DesktopNav({ data, openMenu, setOpenMenu }: DesktopNavProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const openedBy = useRef<"hover" | "click" | null>(null);
  const triggers = useRef<Partial<Record<MenuKind, HTMLButtonElement | null>>>({});

  const clearTimer = () => window.clearTimeout(timer.current);
  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    openedBy.current = null;
    setOpenMenu(null);
  }, [setOpenMenu]);

  // Escape closes and returns focus to the trigger.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      triggers.current[openMenu]?.focus();
      close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu, close]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onEnter = (kind: MenuKind) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    if (openMenu === kind) return;
    // Switch instantly between menus; open with a short intent delay otherwise.
    timer.current = window.setTimeout(
      () => {
        openedBy.current = "hover";
        setOpenMenu(kind);
      },
      openMenu ? 0 : OPEN_DELAY,
    );
  };

  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    timer.current = window.setTimeout(() => {
      if (openedBy.current === "hover") close();
    }, CLOSE_DELAY);
  };

  const onTriggerClick = (kind: MenuKind) => {
    clearTimer();
    if (openMenu === kind && openedBy.current === "click") return close();
    openedBy.current = "click";
    setOpenMenu(kind);
  };

  const onTriggerKey = (kind: MenuKind) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    openedBy.current = "click";
    setOpenMenu(kind);
    requestAnimationFrame(() =>
      document.getElementById(`mega-${kind}`)?.querySelector<HTMLElement>("a, button")?.focus(),
    );
  };

  const onBlur = (kind: MenuKind) => (e: FocusEvent<HTMLLIElement>) => {
    if (openMenu === kind && !e.currentTarget.contains(e.relatedTarget as Node | null)) close();
  };

  const renderPanel = (item: PrimaryNavItem) => {
    const menu = item.megaMenu!;
    return (
      <AnimatePresence>
        {openMenu === menu.kind && (
          <motion.div
            id={`mega-${menu.kind}`}
            role="region"
            aria-label={`${item.label} menu`}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-x-0 top-full z-10 pt-2"
          >
            <div className="overflow-hidden rounded-xl border border-border bg-surface-raised shadow-xl">
              {menu.kind === "products" ? (
                <MegaMenuProducts
                  menu={menu}
                  featured={data.featuredProducts}
                  productCount={data.productCount}
                  onNavigate={close}
                />
              ) : (
                <MegaMenuCategories menu={menu} categories={data.categories} onNavigate={close} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  };

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <LayoutGroup id="desktop-nav">
        <ul className="flex items-center gap-0.5" onPointerLeave={() => setHovered(null)}>
          {data.primary.map((item, i) => {
            const menu = item.megaMenu;
            const showPill = hovered === i || (menu && openMenu === menu.kind);
            const delay = { animationDelay: `${120 + i * 50}ms` };

            if (!menu) {
              return (
                <li key={item.href} onPointerEnter={() => setHovered(i)}>
                  <ActiveLink
                    href={item.href}
                    match={item.match ?? item.href}
                    className={cn(itemClasses, "animate-rise-in")}
                    style={delay}
                  >
                    {(active) => (
                      <>
                        {showPill && <HoverPill />}
                        {item.label}
                        {active && <ActiveBar />}
                      </>
                    )}
                  </ActiveLink>
                </li>
              );
            }

            const open = openMenu === menu.kind;
            return (
              <li
                key={item.href}
                onPointerEnter={(e) => {
                  setHovered(i);
                  onEnter(menu.kind)(e);
                }}
                onPointerLeave={onLeave}
                onBlur={onBlur(menu.kind)}
              >
                <button
                  ref={(el) => {
                    triggers.current[menu.kind] = el;
                  }}
                  type="button"
                  aria-expanded={open}
                  aria-controls={`mega-${menu.kind}`}
                  onClick={() => onTriggerClick(menu.kind)}
                  onKeyDown={onTriggerKey(menu.kind)}
                  className={cn(itemClasses, "animate-rise-in")}
                  style={delay}
                >
                  {showPill && <HoverPill />}
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    strokeWidth={1.8}
                    className={cn(
                      "size-3.5 transition-transform duration-(--duration-base) ease-(--ease-out-expo)",
                      open && "rotate-180",
                    )}
                  />
                  <WhenActive match={item.match ?? item.href}>{(active) => active && <ActiveBar />}</WhenActive>
                </button>
                {renderPanel(item)}
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
