import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Five stars filled to `value` (0–5), including partial stars. Decorative: pair it with text. */
export function Stars({ value, className, size = "md" }: { value: number; className?: string; size?: "sm" | "md" | "lg" }) {
  const icon = size === "sm" ? "size-3.5" : size === "lg" ? "size-5" : "size-4";
  return (
    <span aria-hidden className={cn("relative inline-flex shrink-0", className)}>
      <span className="flex gap-0.5 text-fg/15">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className={cn(icon, "fill-current")} strokeWidth={0} />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden text-(--nx-amber-500)"
        style={{ width: `${(Math.max(0, Math.min(5, value)) / 5) * 100}%` }}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className={cn(icon, "shrink-0 fill-current")} strokeWidth={0} />
        ))}
      </span>
    </span>
  );
}
