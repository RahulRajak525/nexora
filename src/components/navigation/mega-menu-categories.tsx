"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";
import { formatMoney } from "@/lib/utils";
import type { CategoriesMegaMenu } from "@/types";
import type { HeaderCategory } from "./types";

interface Props {
  menu: CategoriesMegaMenu;
  categories: HeaderCategory[];
  onNavigate: () => void;
}

export function MegaMenuCategories({ menu, categories, onNavigate }: Props) {
  return (
    <div className="flex flex-col">
      <ul className="grid grid-cols-4 gap-1.5 p-5">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/products?category=${c.slug}`}
              onClick={onNavigate}
              className="group/item flex h-full flex-col gap-4 rounded-lg p-4 transition-colors duration-(--duration-fast) hover:bg-fg/[0.045] focus-visible:bg-fg/[0.045]"
            >
              <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent-text transition-[background-color,color,transform,translate,scale,rotate] duration-(--duration-base) ease-(--ease-out-expo) group-hover/item:scale-105 group-hover/item:bg-accent group-hover/item:text-accent-fg">
                <Icon name={c.icon} className="size-5" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-small font-semibold">{c.name}</span>
                  <span className="text-caption text-fg-subtle tabular-nums">
                    {c.productCount > 0 ? c.productCount : "Soon"}
                  </span>
                </span>
                <span className="line-clamp-2 text-caption text-fg-muted">{c.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border px-7 py-4">
        <span className="text-caption text-fg-muted">Free shipping on orders over{" "}
          {formatMoney({ amount: siteConfig.freeShippingThreshold, currency: siteConfig.currency })}</span>
        <Button variant="text" size="sm" href={menu.footerLink.href} onClick={onNavigate} arrow>
          {menu.footerLink.label}
        </Button>
      </div>
    </div>
  );
}
