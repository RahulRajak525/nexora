import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "prose" | "narrow" | "site" | "wide" | "full";

const sizes: Record<ContainerSize, string> = {
  prose: "max-w-prose",
  narrow: "max-w-narrow",
  site: "max-w-site",
  wide: "max-w-wide",
  full: "max-w-none",
};

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  /** Drop the horizontal gutter, e.g. for edge-to-edge carousels on mobile. */
  bleed?: boolean;
}

export function Container({ size = "site", bleed, className, ...rest }: ContainerProps) {
  return (
    <div
      {...rest}
      className={cn("mx-auto w-full", !bleed && "px-gutter", sizes[size], className)}
    />
  );
}
