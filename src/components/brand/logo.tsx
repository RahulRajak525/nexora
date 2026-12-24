import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Wrap in a link to the homepage. */
  href?: string | null;
}

/**
 * Temporary wordmark. The mark is a ring with a spectrum rim, echoing
 * the edge-light device. Replace the SVG when the final identity lands.
 */
export function Logo({ className, href = "/" }: LogoProps) {
  const mark = (
    <span className={cn("inline-flex items-center gap-2.5 text-fg", className)}>
      <svg viewBox="0 0 32 32" aria-hidden className="size-7 shrink-0">
        <defs>
          <linearGradient id="nx-logo-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--nx-ion-500)" />
            <stop offset="1" stopColor="var(--nx-flux-500)" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="13" fill="none" stroke="url(#nx-logo-rim)" strokeWidth="2.5" />
        <circle cx="16" cy="16" r="4.5" fill="currentColor" />
      </svg>
      <span className="font-display text-[1.0625rem] font-semibold tracking-[0.22em]">
        {siteConfig.name}
      </span>
    </span>
  );

  if (!href) return mark;
  return (
    <Link href={href} aria-label={`${siteConfig.name} home`} className="inline-flex min-h-11 items-center rounded-sm">
      {mark}
    </Link>
  );
}
