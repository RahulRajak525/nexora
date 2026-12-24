"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { IconButton } from "@/components/ui/icon-button";

interface CategoryCarouselProps {
  /** Heading block shown left of the controls. */
  header: ReactNode;
  /** Accessible name for the scrolling region. */
  label: string;
  children: ReactNode;
}

/**
 * Horizontal, snap-scrolling rail. Touch and trackpads scroll natively;
 * the arrow buttons page by most of a viewport and disable at the ends.
 */
export function CategoryCarousel({ header, label, children }: CategoryCarouselProps) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          measure();
        });
    };
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="flex flex-col gap-stack-md">
      <div className="flex items-end justify-between gap-6">
        {header}
        <div className="hidden shrink-0 gap-2 sm:flex">
          <IconButton aria-label="Previous categories" icon={<ChevronLeft />} variant="outline" disabled={edges.start} onClick={() => page(-1)} />
          <IconButton aria-label="Next categories" icon={<ChevronRight />} variant="outline" disabled={edges.end} onClick={() => page(1)} />
        </div>
      </div>
      <ul
        ref={rail}
        aria-label={label}
        className="-mx-gutter flex snap-x snap-mandatory scroll-px-gutter gap-4 overflow-x-auto overscroll-x-contain px-gutter pt-1 pb-6 scrollbar-none"
      >
        {Children.map(children, (child) => (
          <li className="w-[78%] shrink-0 snap-start xs:w-[46%] md:w-[31%] lg:w-[calc((100%-3rem)/4)]">{child}</li>
        ))}
      </ul>
    </div>
  );
}
