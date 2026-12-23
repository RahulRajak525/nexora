import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost" | "link";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium select-none " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-quart) " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<ButtonVariant, string> = {
  /* Ink on light tones, porcelain on dark tones. Follows data-tone. */
  primary: "bg-fg text-surface hover:bg-fg/85",
  /* The electric action. Reserve for the single most important CTA per view. */
  accent: "bg-accent text-accent-fg hover:bg-accent-hover hover:shadow-glow",
  secondary: "border border-border-strong text-fg hover:border-fg/40 hover:bg-fg/5",
  ghost: "text-fg hover:bg-fg/[0.06]",
  link: "h-auto! rounded-none px-0! text-accent-text underline decoration-1 underline-offset-[0.3em] decoration-current/30 hover:decoration-current active:scale-100",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-11 px-5.5 text-body",
  lg: "h-14 px-7 text-title-sm tracking-normal",
};

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/** Button classes for elements that are not <Button>, e.g. a <label>. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: ButtonStyleOptions = {}) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

interface ButtonContentProps {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children?: ReactNode;
}

type ButtonOwnProps = ButtonStyleOptions & ButtonContentProps;

export type ButtonProps =
  | (ButtonOwnProps &
      Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & {
        href?: undefined;
      })
  | (ButtonOwnProps &
      Omit<ComponentProps<typeof Link>, keyof ButtonOwnProps | "href"> & {
        href: string;
      });

function Content({ leadingIcon, trailingIcon, children }: ButtonContentProps) {
  return (
    <>
      {leadingIcon && (
        <span aria-hidden className="-ml-0.5 inline-flex size-[1.15em] items-center">
          {leadingIcon}
        </span>
      )}
      {children}
      {trailingIcon && (
        <span
          aria-hidden
          className="-mr-0.5 inline-flex size-[1.15em] items-center transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover/button:translate-x-0.5"
        >
          {trailingIcon}
        </span>
      )}
    </>
  );
}

/**
 * Renders a Next.js <Link> when `href` is set, otherwise a <button>.
 * Variants read semantic tokens, so the same button adapts to any section tone.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, fullWidth, className, leadingIcon, trailingIcon, children, ...rest } =
      props;
    return (
      <Link {...rest} className={buttonStyles({ variant, size, fullWidth, className })}>
        <Content leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
          {children}
        </Content>
      </Link>
    );
  }

  const {
    variant,
    size,
    fullWidth,
    className,
    leadingIcon,
    trailingIcon,
    children,
    type = "button",
    ...rest
  } = props;
  return (
    <button {...rest} type={type} className={buttonStyles({ variant, size, fullWidth, className })}>
      <Content leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {children}
      </Content>
    </button>
  );
}
