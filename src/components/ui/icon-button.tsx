import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconButtonVariant = "solid" | "outline" | "ghost";
type IconButtonSize = "sm" | "md" | "lg";

const variants: Record<IconButtonVariant, string> = {
  solid: "bg-fg text-surface hover:bg-fg/85",
  outline: "border border-border-strong text-fg hover:bg-fg/5",
  ghost: "text-fg hover:bg-fg/[0.06]",
};

const sizes: Record<IconButtonSize, string> = {
  sm: "size-9 [&_svg]:size-4",
  md: "size-11 [&_svg]:size-[1.125rem]",
  lg: "size-14 [&_svg]:size-5",
};

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required: icon-only controls need an accessible name. */
  "aria-label": string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

export function IconButton({
  icon,
  variant = "ghost",
  size = "md",
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-(--duration-base) ease-(--ease-out-quart) active:scale-[0.94] disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span aria-hidden className="contents">
        {icon}
      </span>
    </button>
  );
}
