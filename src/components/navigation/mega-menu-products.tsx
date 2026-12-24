"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Price } from "@/components/ui/price";
import type { ProductSummary, ProductsMegaMenu } from "@/types";

interface Props {
  menu: ProductsMegaMenu;
  featured: ProductSummary[];
  productCount: number;
  onNavigate: () => void;
}

export function MegaMenuProducts({ menu, featured, productCount, onNavigate }: Props) {
  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-[1fr_1.35fr_1fr] gap-8 p-7">
        <section aria-labelledby="mm-collections" className="flex flex-col gap-3">
          <h2 id="mm-collections" className="px-3 text-caption font-medium text-fg-subtle">
            Collections
          </h2>
          <ul className="flex flex-col gap-0.5">
            {menu.collections.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  className="group/item flex items-start gap-3 rounded-md px-3 py-2.5 transition-colors duration-(--duration-fast) hover:bg-fg/[0.045] focus-visible:bg-fg/[0.045]"
                >
                  {link.icon && (
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-sm bg-accent-soft text-accent-text transition-colors duration-(--duration-base) group-hover/item:bg-accent group-hover/item:text-accent-fg">
                      <Icon name={link.icon} className="size-4" />
                    </span>
                  )}
                  <span className="flex flex-col">
                    <span className="text-small font-semibold">{link.label}</span>
                    {link.description && <span className="text-caption text-fg-muted">{link.description}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="mm-featured" className="flex flex-col gap-3">
          <h2 id="mm-featured" className="text-caption font-medium text-fg-subtle">
            Featured
          </h2>
          <ul className="grid grid-cols-2 gap-4">
            {featured.map((p) => (
              <li key={p.id}>
                <Link href={`/products/${p.slug}`} onClick={onNavigate} className="group/card flex flex-col gap-3">
                  <span className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-sunken">
                    <Image
                      src={p.images[0].src}
                      alt={p.images[0].alt}
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover/card:scale-[1.04]"
                    />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-small font-semibold underline-grow self-start">{p.name}</span>
                    <span className="line-clamp-1 text-caption text-fg-muted">{p.tagline}</span>
                  </span>
                  <Price price={p.price} compareAtPrice={p.compareAtPrice} size="sm" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {menu.spotlight && (
          <section
            data-tone="dark"
            aria-label={menu.spotlight.title}
            className="edge-light relative flex flex-col justify-end gap-3 overflow-hidden rounded-xl p-6"
          >
            <div aria-hidden className="bloom absolute inset-0 -z-10" />
            <p className="font-display text-title-lg font-semibold">{menu.spotlight.title}</p>
            <p className="text-small text-fg-muted">{menu.spotlight.description}</p>
            <Button variant="text" href={menu.spotlight.href} onClick={onNavigate} arrow className="self-start">
              {menu.spotlight.cta}
            </Button>
          </section>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-border px-7 py-4">
        <span className="text-caption text-fg-muted">{productCount} products in stock and on pre-order</span>
        <Button variant="text" size="sm" href="/products" onClick={onNavigate} arrow>
          View all products
        </Button>
      </div>
    </div>
  );
}
