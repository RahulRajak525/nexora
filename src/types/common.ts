/** Shared primitives used across domain models. */

export type ID = string;

/** ISO-8601 timestamp, kept as a string so data stays serializable. */
export type ISODateString = string;

export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR";

/**
 * Monetary value in minor units (cents, paise) to avoid float errors.
 * Matches what payment providers and most commerce databases store.
 */
export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface SeoMeta {
  title?: string;
  description?: string;
}

/** Shape every list endpoint returns, now and in Phase 2. */
export interface Paginated<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

/**
 * Icons are referenced by key in data, never by component.
 * Data stays JSON-safe (ready for a CMS or database), and the UI
 * resolves keys through the registry in components/ui/icon.tsx.
 */
export type IconKey =
  | "audio"
  | "smartphone"
  | "laptop"
  | "wearable"
  | "smart-home"
  | "gaming"
  | "camera"
  | "accessories"
  | "monitor"
  | "search"
  | "account"
  | "wishlist"
  | "cart"
  | "shipping"
  | "warranty"
  | "returns"
  | "support"
  | "new"
  | "deals"
  | "grid"
  | "star"
  | "brand"
  | "info"
  | "tv"
  | "speaker"
  | "quality"
  | "secure"
  | "trending";
