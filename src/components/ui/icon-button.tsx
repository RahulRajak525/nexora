"use client";

import Link from "next/link";
import {
  useRef,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";
import { spawnRipple } from "@/lib/utils/ripple";

type IconButtonVariant = "solid" | "outline" | "ghost" | "soft";
type IconButtonSize = "sm" | "md" | "lg";

const variants: Record<IconButtonVariant, string> = {
  solid: "bg-fg text-surface hover:bg-fg/88 hover:shadow-md",
  outline: "border border-border-strong text-fg hover:border-fg/45 hover:bg-fg/[0.04]",
  ghost: "text-fg hover:bg-fg/[0.07]",
  soft: "bg-surface-raised/85 text-fg shadow-xs backdrop-blur hover:bg-surface-raised hover:shadow-sm",
};

const sizes: Record<IconButtonSize, string> = {
  sm: "size-9 [&_svg]:size-4",
  md: "size-11 [&_svg]:size-[1.15rem]",
  lg: "size-13 [&_svg]:size-5",
};

interface IconButtonBaseProps {
  /** Required: icon-only controls need an accessible name. */
  "aria-label": string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  /** Count badge, e.g. bag items. Hidden at 0. Pops when the value changes. */
  count?: number;
  /** Toggle state for buttons like "Save to wishlist". Sets aria-pressed. */
  pressed?: boolean;
  className?: string;
}

export type IconButtonProps = IconButtonBaseProps &
  (
    | (Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "className"> & { href?: undefined })
    | { href: string; onClick?: () => void; id?: string; title?: string }
  );

const classesFor = (variant: IconButtonVariant, size: IconButtonSize, pressed?: boolean, className?: string) =>
  cn(
    "relative inline-flex shrink-0 items-center justify-center rounded-full",
    "transition-[background-color,color,border-color,box-shadow,transform,translate,scale,rotate] duration-(--duration-base) ease-(--ease-out-quart)",
    "active:scale-[0.92] disabled:pointer-events-none disabled:opacity-45 motion-reduce:transform-none",
    variants[variant],
    sizes[size],
    pressed && "text-accent-text",
    className,
  );

function Inner({ icon, count, pressed, rippleHost }: { icon: ReactNode; count?: number; pressed?: boolean; rippleHost: RefObject<HTMLSpanElement | null> }) {
  return (
    <>
      <span ref={rippleHost} aria-hidden className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-full" />
      <span
        aria-hidden
        className={cn(
          "relative inline-flex transition-transform duration-(--duration-base) ease-(--ease-out-expo)",
          pressed && "[&_svg]:fill-current",
        )}
      >
        {icon}
      </span>
      {!!count && count > 0 && (
        <span
          key={count}
          aria-hidden
          className="absolute -top-0.5 -right-0.5 grid h-[1.15rem] min-w-[1.15rem] animate-pop place-items-center rounded-full bg-accent px-1 text-[0.6875rem] leading-none font-semibold text-accent-fg tabular-nums ring-2 ring-surface"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </>
  );
}

export function IconButton(props: IconButtonProps) {
  const { icon, variant = "ghost", size = "md", count, pressed, className, ...rest } = props;
  const rippleHost = useRef<HTMLSpanElement>(null);
  const classes = classesFor(variant, size, pressed, className);
  const ripple = (e: PointerEvent) => {
    if (e.button === 0 && rippleHost.current) spawnRipple(e, rippleHost.current);
  };

  if (rest.href !== undefined) {
    const { href, ...linkRest } = rest;
    return (
      <Link {...linkRest} href={href} className={classes} onPointerDown={ripple}>
        <Inner icon={icon} count={count} rippleHost={rippleHost} />
      </Link>
    );
  }

  const { type = "button", onPointerDown, ...buttonRest } = rest;
  return (
    <button
      {...buttonRest}
      type={type}
      aria-pressed={pressed}
      className={classes}
      onPointerDown={(e) => {
        ripple(e);
        onPointerDown?.(e);
      }}
    >
      <Inner icon={icon} count={count} pressed={pressed} rippleHost={rippleHost} />
    </button>
  );
}
