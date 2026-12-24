"use client";

import { useId } from "react";
import { cn, formatMoney } from "@/lib/utils";
import type { Money, ProductVariant } from "@/types";

export interface VariantPickerProps {
  variants: ProductVariant[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
  /** What is being chosen, e.g. "Color" or "Storage". */
  label: string;
  /** Show colour swatches instead of text pills. */
  swatches?: boolean;
  /** Base price, so other options can show their price when it differs. */
  basePrice?: Money;
}

/**
 * Option picker built on native radio inputs, so arrow keys, focus and
 * screen readers work as expected. Sold-out options stay selectable and say so.
 */
export function VariantPicker({ variants, selectedId, onSelect, label, swatches, basePrice }: VariantPickerProps) {
  const name = useId();
  const selected = variants.find((v) => v.id === selectedId);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-small font-medium">
        {label}: <span className="text-fg-muted">{selected?.name}</span>
        {selected?.stock.status === "out_of_stock" && <span className="ml-1.5 text-danger">(sold out)</span>}
      </legend>
      <div className={cn("flex flex-wrap", swatches ? "gap-3" : "gap-2")}>
        {variants.map((v) => {
          const checked = v.id === selectedId;
          const soldOut = v.stock.status === "out_of_stock";
          const swatch = v.options.find((o) => o.swatch)?.swatch;
          const showPrice = basePrice && v.price.amount !== basePrice.amount;
          const optionLabel = `${v.name}${showPrice ? `, ${formatMoney(v.price)}` : ""}${soldOut ? ", sold out" : ""}`;
          return (
            <label key={v.id} className="relative cursor-pointer" title={swatches ? v.name : undefined}>
              <input
                type="radio"
                name={name}
                value={v.id}
                checked={checked}
                onChange={() => onSelect(v.id)}
                aria-label={optionLabel}
                className="peer sr-only"
              />
              {swatches && swatch ? (
                <span
                  aria-hidden
                  className={cn(
                    "relative grid size-11 place-items-center rounded-full transition-[box-shadow,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-quart)",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent active:scale-95",
                    checked
                      ? "shadow-[0_0_0_2px_var(--surface),0_0_0_4px_var(--fg)]"
                      : "shadow-[0_0_0_1px_var(--border-strong)] hover:shadow-[0_0_0_2px_var(--surface),0_0_0_4px_var(--border-strong)]",
                  )}
                >
                  <span
                    className="size-9 rounded-full shadow-[inset_0_1px_2px_rgb(0_0_0/0.18),inset_0_-1px_1px_rgb(255_255_255/0.3)]"
                    style={{ background: swatch }}
                  />
                  {soldOut && <span className="absolute h-px w-9 rotate-45 bg-fg/60" />}
                </span>
              ) : (
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-small font-medium",
                    "transition-[border-color,background-color,box-shadow] duration-(--duration-base)",
                    "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
                    checked ? "border-fg bg-fg/[0.04] shadow-[inset_0_0_0_1px_var(--fg)]" : "border-border-strong hover:border-fg/45",
                    soldOut && "text-fg-subtle line-through",
                  )}
                >
                  {v.name}
                  {showPrice && <span className="font-normal text-fg-muted tabular-nums">{formatMoney(v.price)}</span>}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
