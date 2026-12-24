"use client";

import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ComponentProps,
  PointerEvent,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { spawnRipple } from "@/lib/utils/ripple";
import { AnimatedArrow } from "./animated-arrow";

/**
 * primary    Filled ink. The default strong action.
 * accent     Filled ion blue. One per view, for the most important action.
 * secondary  Outlined. Pairs with primary or accent.
 * ghost      No container until hover. Toolbars and dense UI.
 * text       Minimal text with a drawn underline. Inline and tertiary actions.
 * cta        Rounded pill with sheen and an arrow chip. Marketing calls to action.
 */
export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost" | "text" | "cta";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "rounded" | "pill";

const base =
  "group/button relative isolate inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-sans font-medium select-none " +
  "transition-[background-color,color,border-color,box-shadow,transform,translate,scale,rotate,opacity] duration-(--duration-base) ease-(--ease-out-quart) " +
  "disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:opacity-45 " +
  "data-loading:pointer-events-none data-loading:cursor-progress motion-reduce:transform-none";

/** Lift on hover, settle on press. Reserved for filled buttons. */
const lift =
  "hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.98] active:shadow-xs";

const variants: Record<ButtonVariant, string> = {
  primary: cn("bg-fg text-surface hover:bg-fg/90", lift),
  accent: cn("bg-accent text-accent-fg hover:bg-accent-hover hover:shadow-glow", lift),
  secondary:
    "border border-border-strong text-fg hover:border-fg/45 hover:bg-fg/[0.04] active:scale-[0.98]",
  ghost: "text-fg hover:bg-fg/[0.06] active:scale-[0.98]",
  text: "h-auto! overflow-visible rounded-none! px-0! pb-0.5 text-fg underline-grow",
  cta: cn("sheen bg-accent text-accent-fg hover:shadow-glow", lift),
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-sm px-4 text-small",
  md: "h-11 rounded-md px-5 text-[0.9375rem]",
  lg: "h-13 rounded-md px-6.5 text-body",
};

/** The CTA pill hugs its arrow chip, so its right padding is smaller. */
const ctaSizes: Record<ButtonSize, string> = {
  sm: "h-10 pl-4.5 pr-1.5 text-small",
  md: "h-12 pl-5.5 pr-2 text-[0.9375rem]",
  lg: "h-14 pl-7 pr-2 text-body",
};

const ctaChip: Record<ButtonSize, string> = {
  sm: "size-7",
  md: "size-8",
  lg: "size-10",
};

const RIPPLE_VARIANTS: ButtonVariant[] = ["primary", "accent", "secondary", "ghost", "cta"];

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
}

/** Button classes for elements that are not <Button>, e.g. a <label>. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  shape = "rounded",
  fullWidth,
  className,
}: ButtonStyleOptions = {}) {
  const isCta = variant === "cta";
  return cn(
    base,
    variants[variant],
    isCta ? ctaSizes[size] : sizes[size],
    (isCta || shape === "pill") && "rounded-full",
    fullWidth && "w-full",
    className,
  );
}

interface ContentOptions {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Animated arrow after the label. Always shown for the cta variant. */
  arrow?: boolean | "right" | "up-right";
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Disable the press ripple. */
  noRipple?: boolean;
}

type OwnProps = ButtonStyleOptions & ContentOptions & { children?: ReactNode };

type AsButton = OwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof OwnProps> & { href?: undefined };
type AsLink = OwnProps &
  Omit<ComponentProps<typeof Link>, keyof OwnProps | "href"> & { href: string };
type AsAnchor = OwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof OwnProps | "href"> & { href: string };

export type ButtonProps = AsButton | AsLink | AsAnchor;

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

function Content({
  variant,
  size = "md",
  leadingIcon,
  trailingIcon,
  arrow,
  loading,
  children,
}: OwnProps) {
  const arrowDirection = arrow === "up-right" ? "up-right" : "right";
  const lead = loading ? <LoaderCircle className="animate-spin" /> : leadingIcon;

  return (
    <>
      {lead && (
        <span aria-hidden className="-ml-0.5 inline-flex size-[1.15em] items-center [&_svg]:size-full">
          {lead}
        </span>
      )}
      <span className={cn(variant === "cta" && "mr-1")}>{children}</span>
      {trailingIcon && (
        <span aria-hidden className="-mr-0.5 inline-flex size-[1.15em] items-center [&_svg]:size-full">
          {trailingIcon}
        </span>
      )}
      {variant === "cta" ? (
        <span
          aria-hidden
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-accent-fg/18 transition-colors duration-(--duration-base) group-hover/button:bg-accent-fg/28",
            ctaChip[size],
          )}
        >
          <AnimatedArrow direction={arrowDirection} />
        </span>
      ) : (
        arrow && <AnimatedArrow direction={arrowDirection} className="-mr-0.5" />
      )}
    </>
  );
}

/**
 * Renders a Next.js <Link> for internal hrefs, a plain <a> for external,
 * mailto and tel links, and a <button> otherwise.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    shape,
    fullWidth,
    className,
    leadingIcon,
    trailingIcon,
    arrow,
    loading,
    noRipple,
    children,
    ...rest
  } = props;

  const classes = buttonStyles({ variant, size, shape, fullWidth, className });
  const content = (
    <Content
      variant={variant}
      size={size}
      leadingIcon={leadingIcon}
      trailingIcon={trailingIcon}
      arrow={arrow}
      loading={loading}
    >
      {children}
    </Content>
  );
  const ripples = !noRipple && RIPPLE_VARIANTS.includes(variant);
  const withRipple =
    <E extends HTMLElement>(handler?: (e: PointerEvent<E>) => void) =>
    (e: PointerEvent<E>) => {
      if (ripples && e.button === 0) spawnRipple(e, e.currentTarget);
      handler?.(e);
    };

  if (rest.href !== undefined) {
    const { href, onPointerDown, ...anchorRest } = rest as AsAnchor;
    if (isExternal(href)) {
      return (
        <a {...anchorRest} href={href} className={classes} onPointerDown={withRipple(onPointerDown)}>
          {content}
        </a>
      );
    }
    const linkRest = anchorRest as Omit<AsLink, keyof OwnProps | "href">;
    return (
      <Link {...linkRest} href={href} className={classes} onPointerDown={withRipple(onPointerDown)}>
        {content}
      </Link>
    );
  }

  const { type = "button", onPointerDown, onClick, ...buttonRest } = rest as AsButton;
  return (
    <button
      {...buttonRest}
      type={type}
      // Loading keeps full strength and focus, but ignores repeat activation.
      onClick={(e) => (loading ? e.preventDefault() : onClick?.(e))}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      className={classes}
      onPointerDown={withRipple(onPointerDown)}
    >
      {content}
    </button>
  );
}
