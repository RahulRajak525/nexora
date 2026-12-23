import type { ReactNode } from "react";
import { Heading, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

/** A titled block within a design system section. */
export function SpecBlock({
  title,
  note,
  children,
  className,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-col gap-1">
        <Heading as="h3" size="title-sm">
          {title}
        </Heading>
        {note && (
          <Text size="small" tone="muted" measure>
            {note}
          </Text>
        )}
      </div>
      {children}
    </div>
  );
}
