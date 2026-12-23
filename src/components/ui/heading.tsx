import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type HeadingSize =
  | "display-2xl"
  | "display-xl"
  | "display-lg"
  | "display-md"
  | "title-lg"
  | "title-md"
  | "title-sm";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
/** Non-heading elements for display-styled text outside the document outline. */
type HeadingElement = HeadingLevel | "p" | "div" | "span";

const sizes: Record<HeadingSize, string> = {
  "display-2xl": "text-display-2xl font-semibold",
  "display-xl": "text-display-xl font-semibold",
  "display-lg": "text-display-lg font-semibold",
  "display-md": "text-display-md font-semibold",
  "title-lg": "text-title-lg font-semibold",
  "title-md": "text-title-md font-semibold",
  "title-sm": "text-title-sm font-semibold font-sans",
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic element. Independent of visual size. */
  as?: HeadingElement;
  size?: HeadingSize;
  tone?: "default" | "muted";
}

/**
 * Visual size and document level are separate on purpose:
 * an h2 can look like a display headline without breaking the outline.
 */
export function Heading({
  as: Tag = "h2",
  size = "display-md",
  tone = "default",
  className,
  ...rest
}: HeadingProps) {
  return (
    <Tag
      {...rest}
      className={cn(
        "font-display text-balance",
        sizes[size],
        tone === "muted" ? "text-fg-muted" : "text-fg",
        className,
      )}
    />
  );
}
