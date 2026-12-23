import type { ReactNode } from "react";
import { Heading, type HeadingSize } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /**
   * Optional context line above the title, in sentence case.
   * Use only when it adds information (a category, a launch date),
   * not as decoration on every section.
   */
  kicker?: ReactNode;
  /** Buttons or links. Sit to the right of the title on large screens. */
  actions?: ReactNode;
  align?: "start" | "center";
  titleAs?: "h1" | "h2" | "h3";
  titleSize?: HeadingSize;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  kicker,
  actions,
  align = "start",
  titleAs = "h2",
  titleSize = "display-md",
  className,
}: SectionHeaderProps) {
  const centered = align === "center";

  return (
    <header
      className={cn(
        "flex flex-col gap-stack-sm",
        centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className={cn("flex max-w-narrow flex-col gap-4", centered && "items-center")}>
        {kicker && (
          <Text as="div" size="small" tone="accent" weight="medium">
            {kicker}
          </Text>
        )}
        <Heading as={titleAs} size={titleSize}>
          {title}
        </Heading>
        {description && (
          <Text size="lead" tone="muted" className="max-w-[38rem]">
            {description}
          </Text>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </header>
  );
}
