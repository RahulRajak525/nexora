import { cn } from "@/lib/utils";

export interface SwatchProps {
  name: string;
  hex: string;
  role: string;
  /** CSS variable to paint, so swatches always reflect the real token. */
  token: string;
  dark?: boolean;
}

export function Swatch({ name, hex, role, token, dark }: SwatchProps) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={cn(
          "aspect-[4/3] rounded-lg border border-border",
          dark && "border-transparent",
        )}
        style={{ background: `var(${token})` }}
      />
      <figcaption className="flex flex-col">
        <span className="text-small font-medium text-fg">{name}</span>
        <span className="text-caption text-fg-subtle tabular-nums">{hex.startsWith("#") ? hex.toUpperCase() : hex}</span>
        <span className="text-caption text-fg-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
