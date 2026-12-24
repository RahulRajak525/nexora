import type { DeliveryEstimate, DeliveryInfo, Money } from "@/types";

/** US ZIP code: five digits, optionally ZIP+4. */
export const ZIP_PATTERN = /^\d{5}(-\d{4})?$/;

export function validateZip(value: string): string | null {
  const zip = value.trim();
  if (!zip) return "Enter a ZIP code.";
  if (!ZIP_PATTERN.test(zip)) return "Enter a 5-digit ZIP code, like 10001.";
  return null;
}

function addBusinessDays(from: Date, days: number) {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) left--;
  }
  return d;
}

/** Dispatch day: today before the cutoff on a weekday, otherwise the next weekday. */
function dispatchDate(now: Date, cutoffHour: number) {
  const d = new Date(now);
  const weekend = d.getDay() === 0 || d.getDay() === 6;
  if (weekend || d.getHours() >= cutoffHour) return addBusinessDays(d, 1);
  return d;
}

/**
 * Demo delivery windows. The ZIP code only nudges far-away regions
 * (Alaska, Hawaii, territories) by two days. Phase 2 asks the carrier.
 */
export function estimateDelivery(info: DeliveryInfo, zip: string, now: Date): DeliveryEstimate[] {
  const remote = /^(99[5-9]|967|968|006|007|008|009)/.test(zip.trim());
  const dispatch = dispatchDate(now, info.cutoffHour);
  return info.options.map((option) => {
    const [min, max] = option.businessDays;
    const extra = remote ? 2 : 0;
    return {
      option,
      earliest: addBusinessDays(dispatch, min + extra),
      latest: addBusinessDays(dispatch, max + extra),
    };
  });
}

export function deliveryPrice(option: DeliveryInfo["options"][number], subtotal: Money): Money {
  if (option.freeOver && subtotal.amount >= option.freeOver.amount) return { ...option.price, amount: 0 };
  return option.price;
}

export const formatDeliveryDate = (d: Date) =>
  d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
