"use client";

import { motion } from "framer-motion";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Sheet } from "@/components/overlay/sheet";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { duration, ease } from "@/lib/animation/tokens";
import { useStore } from "@/lib/store/use-store";
import { uiActions, uiStore } from "@/lib/store/ui-store";
import { cn, formatMoney } from "@/lib/utils";
import type { IconKey, SearchItem } from "@/types";
import { highlightParts, matchNamed, searchItems } from "./search";

const MAX_RESULTS = 6;

export interface SearchCategoryLink {
  name: string;
  slug: string;
  icon: IconKey;
}

interface SearchOverlayProps {
  index: SearchItem[];
  suggestions: string[];
  categories: SearchCategoryLink[];
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlightParts(text, query).map((p, i) =>
        p.match ? (
          <mark key={i} className="rounded-xs bg-accent-soft px-0.5 text-accent-text">
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}

export function SearchOverlay({ index, suggestions, categories }: SearchOverlayProps) {
  const open = useStore(uiStore, (s) => s.overlay === "search");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);

  const all = useMemo(() => searchItems(index, query), [index, query]);
  const categoryHits = useMemo(() => matchNamed(categories, query), [categories, query]);
  const results = all.slice(0, MAX_RESULTS);
  const trimmed = query.trim();
  /** Results plus the "see all" row. */
  const optionCount = trimmed ? results.length + 1 : 0;
  const seeAllHref = `/products?q=${encodeURIComponent(trimmed)}`;

  const close = () => {
    uiActions.close();
    setQuery("");
    setActive(-1);
  };

  const suggest = (term: string) => {
    setQuery(term);
    setActive(-1);
    inputRef.current?.focus();
  };

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && optionCount) {
      e.preventDefault();
      setActive((a) => (a + 1) % optionCount);
    } else if (e.key === "ArrowUp" && optionCount) {
      e.preventDefault();
      setActive((a) => (a <= 0 ? optionCount - 1 : a - 1));
    } else if (e.key === "Enter" && trimmed) {
      e.preventDefault();
      const hit = results[active];
      go(hit ? `/products/${hit.item.slug}` : seeAllHref);
    }
  };

  const optionId = (i: number) => `${listId}-option-${i}`;

  return (
    <Sheet open={open} onClose={close} label="Search products" side="top" initialFocus={inputRef}>
      <div className="mx-auto flex w-full max-w-narrow flex-col px-gutter pt-4 pb-8 sm:pt-6">
        <div className="flex items-center gap-3 border-b border-border-strong pb-3 focus-within:border-accent">
          <Search aria-hidden className="size-6 shrink-0 text-fg-muted" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search products, categories, brands"
            aria-label="Search products"
            role="combobox"
            aria-expanded={optionCount > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? optionId(active) : undefined}
            autoComplete="off"
            spellCheck={false}
            className="h-12 min-w-0 flex-1 bg-transparent font-display text-title-lg font-medium tracking-tight outline-none placeholder:text-fg-subtle [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="rounded-full px-2.5 py-1 text-small text-fg-muted hover:bg-fg/[0.06] hover:text-fg"
            >
              Clear
            </button>
          )}
          <IconButton aria-label="Close search" icon={<X />} onClick={close} />
        </div>

        <div className="pt-6" aria-live="polite">
          {!trimmed ? (
            <Discover suggestions={suggestions} categories={categories} onSuggest={suggest} onNavigate={close} />
          ) : results.length === 0 ? (
            <div className="flex flex-col gap-8 py-2">
              <div className="flex flex-col gap-2">
                <p className="font-display text-title-md font-semibold">No products match “{trimmed}”</p>
                <p className="text-small text-fg-muted">
                  Check the spelling, try a product type such as “headphones” or a brand, or start from one of these.
                </p>
              </div>
              {categoryHits.length > 0 && (
                <CategoryHits categories={categoryHits} onNavigate={close} />
              )}
              <Discover suggestions={suggestions} categories={categories} onSuggest={suggest} onNavigate={close} />
              <Link
                href="/products"
                onClick={close}
                className="group/button inline-flex w-fit items-center gap-2 text-small font-medium underline-grow"
              >
                Browse all products
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover/button:translate-x-1" />
              </Link>
            </div>
          ) : (
            <>
              {categoryHits.length > 0 && <CategoryHits categories={categoryHits} onNavigate={close} className="mb-5" />}
              <ul id={listId} role="listbox" aria-label="Search results" className="flex flex-col gap-1">
                {results.map(({ item }, i) => (
                  <motion.li
                    key={item.id}
                    id={optionId(i)}
                    role="option"
                    aria-selected={active === i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: duration.base, ease: ease.outExpo, delay: i * 0.03 }}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(`/products/${item.slug}`)}
                    className={cn(
                      "flex cursor-pointer items-center gap-4 rounded-lg p-2.5 transition-colors",
                      active === i && "bg-fg/[0.05]",
                    )}
                  >
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-md bg-surface-sunken">
                      <Image src={item.image.src} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium">
                        <Highlighted text={item.name} query={trimmed} />
                      </span>
                      <span className="truncate text-small text-fg-muted">
                        {item.category} · {item.brand}
                      </span>
                    </span>
                    <span className="text-small font-semibold tabular-nums">{formatMoney(item.price)}</span>
                    <CornerDownLeft
                      aria-hidden
                      className={cn("hidden size-4 text-fg-subtle sm:block", active !== i && "invisible")}
                    />
                  </motion.li>
                ))}
                <li
                  id={optionId(results.length)}
                  role="option"
                  aria-selected={active === results.length}
                  onMouseEnter={() => setActive(results.length)}
                  onClick={() => go(seeAllHref)}
                  className={cn(
                    "group/button mt-2 flex cursor-pointer items-center justify-between rounded-lg border-t border-border px-2.5 pt-4 pb-2.5 text-small font-medium transition-colors",
                    active === results.length && "text-accent-text",
                  )}
                >
                  See all {all.length} {all.length === 1 ? "result" : "results"} for “{trimmed}”
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover/button:translate-x-1" />
                </li>
              </ul>
            </>
          )}
        </div>
      </div>
    </Sheet>
  );
}

function Discover({
  suggestions,
  categories,
  onSuggest,
  onNavigate,
}: {
  suggestions: string[];
  categories: SearchCategoryLink[];
  onSuggest: (term: string) => void;
  onNavigate: () => void;
}) {
  return (
    <div className="flex flex-col gap-7">
      <section className="flex flex-col gap-3">
        <h2 className="text-small font-medium text-fg-muted">Popular searches</h2>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSuggest(s)}
              className="h-9 rounded-full border border-border-strong px-4 text-small transition-colors duration-(--duration-base) hover:border-fg/45 hover:bg-fg/[0.04] active:scale-[0.97]"
            >
              {s}
            </button>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-small font-medium text-fg-muted">Browse categories</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?category=${c.slug}`}
              onClick={onNavigate}
              className="flex items-center gap-2.5 rounded-md px-3 py-2.5 text-small font-medium transition-colors hover:bg-fg/[0.05]"
            >
              <Icon name={c.icon} className="size-4.5 text-accent-text" />
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryHits({
  categories,
  onNavigate,
  className,
}: {
  categories: SearchCategoryLink[];
  onNavigate: () => void;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col gap-2.5", className)}>
      <h2 className="text-small font-medium text-fg-muted">Categories</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/products?category=${c.slug}`}
            onClick={onNavigate}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-accent-soft px-4 text-small font-medium text-accent-text transition-[background-color,transform,translate,scale] duration-(--duration-base) hover:bg-accent/15 active:scale-[0.97]"
          >
            <Icon name={c.icon} className="size-4" />
            Shop {c.name.toLowerCase()}
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}
