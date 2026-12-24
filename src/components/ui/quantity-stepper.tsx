"use client";

import { Minus, Plus } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { IconButton } from "./icon-button";

export interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max: number;
  /** Accessible name, e.g. "Quantity of Aura Pro". */
  label: string;
  size?: "sm" | "md";
  /** Let shoppers type a number. Off for compact rows like the bag. */
  editable?: boolean;
  className?: string;
}

/**
 * Minus / value / plus control. The value is a native number field when
 * editable (typing, arrow keys), otherwise a live readout.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  label,
  size = "md",
  editable = true,
  className,
}: QuantityStepperProps) {
  // Free text while typing; committed and clamped on blur or Enter.
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(Math.max(min, Math.round(n)), Math.max(min, max));
  const commit = () => {
    if (draft === null) return;
    const n = Number.parseInt(draft, 10);
    onChange(Number.isFinite(n) ? clamp(n) : value);
    setDraft(null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") commit();
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(clamp(value + (e.key === "ArrowUp" ? 1 : -1)));
      setDraft(null);
    }
  };
  const btn = size === "sm" ? "sm" : "md";

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full border border-border-strong bg-surface",
        size === "md" && "h-13 px-1",
        className,
      )}
    >
      <IconButton
        size={btn}
        aria-label="Decrease quantity"
        icon={<Minus />}
        disabled={value <= min}
        onClick={() => onChange(clamp(value - 1))}
      />
      {editable ? (
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          aria-label="Quantity"
          value={draft ?? String(value)}
          onChange={(e) => setDraft(e.target.value.replace(/\D/g, "").slice(0, 2))}
          onBlur={commit}
          onKeyDown={onKeyDown}
          className={cn(
            "bg-transparent text-center font-medium tabular-nums outline-none",
            size === "sm" ? "w-7 text-small" : "w-9 text-body",
          )}
        />
      ) : (
        <output aria-live="polite" className={cn("text-center font-medium tabular-nums", size === "sm" ? "w-6 text-small" : "w-9")}>
          <span className="sr-only">Quantity </span>
          {value}
        </output>
      )}
      <IconButton
        size={btn}
        aria-label="Increase quantity"
        icon={<Plus />}
        disabled={value >= max}
        onClick={() => onChange(clamp(value + 1))}
      />
    </div>
  );
}
