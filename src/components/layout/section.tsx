import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "./container";

export type SectionTone = "light" | "muted" | "dark";
export type SectionSpacing = "none" | "sm" | "md" | "lg";

const spacing: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article" | "aside" | "header" | "footer";
  /**
   * Sets data-tone, which redefines every semantic token inside.
   * Children need no tone-specific classes. "dark" also sets
   * data-header-tone, so the header re-themes while over it.
   */
  tone?: SectionTone;
  spacing?: SectionSpacing;
  /** Wrap children in a Container. Pass null to render children unwrapped. */
  container?: ContainerSize | null;
  containerClassName?: string;
}

export function Section({
  as: Tag = "section",
  tone = "light",
  spacing: space = "md",
  container = "site",
  containerClassName,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      // Dark sections also tell the floating header to switch to its dark theme.
      data-header-tone={tone === "dark" ? "dark" : undefined}
      {...rest}
      data-tone={tone}
      className={cn("relative", spacing[space], className)}
    >
      {container ? (
        <Container size={container} className={containerClassName}>
          {children}
        </Container>
      ) : (
        children
      )}
    </Tag>
  );
}
