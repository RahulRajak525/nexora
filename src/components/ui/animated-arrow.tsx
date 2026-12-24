import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedArrowProps {
  direction?: "right" | "up-right";
  className?: string;
}

/**
 * Two stacked arrows: on parent hover the first exits and the second
 * enters, so the arrow reads as moving forward. Parent needs `group/button`.
 */
export function AnimatedArrow({ direction = "right", className }: AnimatedArrowProps) {
  const Icon = direction === "right" ? ArrowRight : ArrowUpRight;
  const exit =
    direction === "right"
      ? "group-hover/button:translate-x-[140%]"
      : "group-hover/button:translate-x-[140%] group-hover/button:-translate-y-[140%]";
  const enter =
    direction === "right"
      ? "-translate-x-[140%] group-hover/button:translate-x-0"
      : "-translate-x-[140%] translate-y-[140%] group-hover/button:translate-x-0 group-hover/button:translate-y-0";

  return (
    <span aria-hidden className={cn("relative inline-flex size-[1.1em] shrink-0 overflow-hidden", className)}>
      <Icon
        strokeWidth={1.8}
        className={cn("absolute inset-0 size-full transition-transform duration-500 ease-(--ease-out-expo)", exit)}
      />
      <Icon
        strokeWidth={1.8}
        className={cn("absolute inset-0 size-full transition-transform duration-500 ease-(--ease-out-expo)", enter)}
      />
    </span>
  );
}
