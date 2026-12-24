import type { Money } from "./common";

export interface DeliveryOption {
  id: "standard" | "express";
  name: string;
  /** Business days after dispatch, as [fastest, slowest]. */
  businessDays: [number, number];
  price: Money;
  /** Order subtotal at or above which this option is free. */
  freeOver?: Money;
}

export interface DeliveryInfo {
  options: DeliveryOption[];
  /** Orders placed before this hour (local time) leave the same day. */
  cutoffHour: number;
  returnDays: number;
  warrantyYears: number;
}

export interface DeliveryEstimate {
  option: DeliveryOption;
  earliest: Date;
  latest: Date;
}
