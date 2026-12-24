"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ProductCard } from "@/components/product/product-card";
import { duration, ease, spring } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";
import type { ProductSummary } from "@/types";

export interface TrendingTab {
  id: string;
  label: string;
  products: ProductSummary[];
}

interface TrendingTabsProps {
  header: ReactNode;
  tabs: TrendingTab[];
  categoryNames: Record<string, string>;
}

/**
 * Tabbed product lists. The first product in each list is a spotlight
 * card spanning two rows; switching tabs cross-fades the grid.
 */
export function TrendingTabs({ header, tabs, categoryNames }: TrendingTabsProps) {
  const [active, setActive] = useState(tabs[0]?.id);
  const base = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  const onKey = (e: KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-stack-md">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        {header}
        <div role="tablist" aria-label="Product lists" className="inline-flex self-start rounded-full bg-fg/[0.06] p-1 lg:self-end">
          {tabs.map((t, i) => {
            const selected = t.id === current.id;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                role="tab"
                id={`${base}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${base}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "relative isolate h-10 rounded-full px-4 text-small font-medium transition-colors duration-(--duration-base) sm:px-5",
                  selected ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                {selected && (
                  <motion.span layoutId={`${base}-pill`} transition={spring.snappy} className="absolute inset-0 -z-10 rounded-full bg-surface-raised shadow-sm" />
                )}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          role="tabpanel"
          id={`${base}-panel`}
          aria-labelledby={`${base}-tab-${current.id}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.outExpo } }}
          exit={{ opacity: 0, y: -8, transition: { duration: duration.fast } }}
        >
          <ul className="grid grid-cols-1 gap-x-5 gap-y-7 xs:grid-cols-2 lg:grid-cols-4">
            {current.products.map((p, i) => (
              <li key={p.id} className={cn(i === 0 && "xs:col-span-2 lg:row-span-2")}>
                <ProductCard
                  product={p}
                  eyebrow={categoryNames[p.categoryId]}
                  variant={i === 0 ? "feature" : "default"}
                  sizes={i === 0 ? "(min-width: 1024px) 48vw, 92vw" : "(min-width: 1024px) 24vw, (min-width: 480px) 46vw, 92vw"}
                />
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
