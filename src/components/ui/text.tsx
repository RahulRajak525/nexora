import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type TextSize = "lead" | "body" | "small" | "caption";
export type TextTone = "default" | "muted" | "subtle" | "accent";

const sizes: Record<TextSize, string> = {
  lead: "text-lead",
  body: "text-body",
  small: "text-small",
  caption: "text-caption",
};

const tones: Record<TextTone, string> = {
  default: "text-fg",
  muted: "text-fg-muted",
  subtle: "text-fg-subtle",
  accent: "text-accent-text",
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div" | "li" | "dd" | "dt" | "figcaption";
  size?: TextSize;
  tone?: TextTone;
  weight?: "regular" | "medium" | "semibold";
  /** Cap line length for readability (about 65 characters). */
  measure?: boolean;
}

export function Text({
  as: Tag = "p",
  size = "body",
  tone = "default",
  weight = "regular",
  measure,
  className,
  ...rest
}: TextProps) {
  return (
    <Tag
      {...rest}
      className={cn(
        sizes[size],
        tones[tone],
        weight === "medium" && "font-medium",
        weight === "semibold" && "font-semibold",
        measure && "max-w-prose",
        className,
      )}
    />
  );
}
