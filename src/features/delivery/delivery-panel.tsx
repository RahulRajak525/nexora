"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, RotateCcw, ShieldCheck, Truck, Zap } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { duration, ease } from "@/lib/animation/tokens";
import { cn, formatMoney } from "@/lib/utils";
import type { DeliveryEstimate, DeliveryInfo, Money } from "@/types";
import { deliveryPrice, estimateDelivery, formatDeliveryDate, validateZip } from "./delivery-logic";

interface DeliveryPanelProps {
  info: DeliveryInfo;
  /** Price of the selected item, to say whether it ships free on its own. */
  itemPrice: Money;
}

/**
 * Delivery, returns and warranty summary with a ZIP code date check.
 * Placeholder logic: dates are estimated in the browser, nothing is sent.
 */
export function DeliveryPanel({ info, itemPrice }: DeliveryPanelProps) {
  const inputId = useId();
  const errorId = useId();
  const [zip, setZip] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ zip: string; estimates: DeliveryEstimate[] } | null>(null);
  const standard = info.options.find((o) => o.id === "standard");
  const express = info.options.find((o) => o.id === "express");
  const shipsFree = standard?.freeOver && itemPrice.amount >= standard.freeOver.amount;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const message = validateZip(zip);
    setError(message);
    if (message) return;
    setResult({ zip: zip.trim(), estimates: estimateDelivery(info, zip, new Date()) });
  };

  const rows = [
    standard && {
      icon: Truck,
      title: shipsFree ? "Free standard delivery" : `Standard delivery, ${formatMoney(standard.price)}`,
      detail: shipsFree
        ? `${standard.businessDays[0]} to ${standard.businessDays[1]} business days`
        : `Free on orders over ${formatMoney(standard.freeOver ?? standard.price)}`,
    },
    express && { icon: Zap, title: `Express delivery, ${formatMoney(express.price)}`, detail: "Next business day on orders placed before 2 pm" },
    { icon: RotateCcw, title: `${info.returnDays}-day returns`, detail: "Free return label, refund on receipt", href: "/support/returns" },
    { icon: ShieldCheck, title: `${info.warrantyYears}-year warranty`, detail: "Repair or replace, including parts", href: "/support/warranty" },
  ].filter((r): r is NonNullable<typeof r> => !!r);

  return (
    <section aria-labelledby={`${inputId}-title`} className="flex flex-col gap-5 rounded-xl border border-border p-5">
      <h2 id={`${inputId}-title`} className="sr-only">
        Delivery and returns
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {rows.map(({ icon: RowIcon, title, detail, ...rest }) => (
          <li key={title} className="flex gap-3">
            <RowIcon aria-hidden className="mt-0.5 size-4.5 shrink-0 text-accent-text" strokeWidth={1.8} />
            <div className="flex flex-col text-small">
              {"href" in rest && rest.href ? (
                <Link href={rest.href} className="w-fit font-medium underline-grow">
                  {title}
                </Link>
              ) : (
                <span className="font-medium">{title}</span>
              )}
              <span className="text-fg-muted">{detail}</span>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} noValidate className="flex flex-col gap-2 border-t border-border pt-5">
        <label htmlFor={inputId} className="text-small font-medium">
          Check delivery dates
        </label>
        <div className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <MapPin aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle" />
            <input
              id={inputId}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="ZIP code"
              maxLength={10}
              value={zip}
              onChange={(e) => {
                setZip(e.target.value);
                if (error) setError(null);
              }}
              aria-invalid={!!error}
              aria-describedby={error ? errorId : undefined}
              className={cn(
                "h-11 w-full rounded-md border bg-surface pr-3 pl-10 text-small outline-none transition-[border-color,box-shadow] duration-(--duration-base)",
                "focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)]",
                error ? "border-danger" : "border-border-strong",
              )}
            />
          </div>
          <Button type="submit" variant="secondary" size="md">
            Check
          </Button>
        </div>
        {error && (
          <p id={errorId} className="text-caption text-danger">
            {error}
          </p>
        )}
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {result && !error && (
              <motion.div
                key={result.zip}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.outExpo } }}
                exit={{ opacity: 0, transition: { duration: duration.fast } }}
                className="mt-2 flex flex-col gap-2 rounded-md bg-surface-sunken p-3.5"
              >
                <p className="text-caption text-fg-muted">
                  Estimated delivery to <span className="font-medium text-fg">{result.zip}</span>
                </p>
                <ul className="flex flex-col gap-1.5">
                  {result.estimates.map(({ option, earliest, latest }) => {
                    const price = deliveryPrice(option, itemPrice);
                    const same = earliest.toDateString() === latest.toDateString();
                    return (
                      <li key={option.id} className="flex items-baseline justify-between gap-3 text-small">
                        <span>
                          <span className="font-medium">{option.name}</span>{" "}
                          <span className="text-fg-muted">
                            {same ? formatDeliveryDate(earliest) : `${formatDeliveryDate(earliest)} to ${formatDeliveryDate(latest)}`}
                          </span>
                        </span>
                        <span className="shrink-0 tabular-nums">{price.amount === 0 ? "Free" : formatMoney(price)}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="text-caption text-fg-subtle">
                  Demo estimate. We confirm delivery dates by email with your order.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
    </section>
  );
}
