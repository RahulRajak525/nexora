import { siteConfig } from "@/config/site";
import type { Money } from "@/types";

const MINOR_UNITS: Record<Money["currency"], number> = {
  USD: 100,
  EUR: 100,
  GBP: 100,
  INR: 100,
};

const formatters = new Map<string, Intl.NumberFormat>();

function getFormatter(currency: Money["currency"], locale: string) {
  const key = `${locale}:${currency}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    formatters.set(key, formatter);
  }
  return formatter;
}

/** Format a Money value stored in minor units, e.g. 34900 USD to "$349". */
export function formatMoney(money: Money, locale: string = siteConfig.locale) {
  return getFormatter(money.currency, locale).format(
    money.amount / MINOR_UNITS[money.currency],
  );
}

/** Whole-number percentage saved between two prices, or null. */
export function discountPercent(price: Money, compareAt?: Money) {
  if (!compareAt || compareAt.amount <= price.amount) return null;
  return Math.round((1 - price.amount / compareAt.amount) * 100);
}

export function formatCount(value: number, locale: string = siteConfig.locale) {
  return new Intl.NumberFormat(locale, { notation: "compact" }).format(value);
}
