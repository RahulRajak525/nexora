"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ThumbsUp } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { Stars } from "@/components/product/stars";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { duration, ease } from "@/lib/animation/tokens";
import { cn, formatCount } from "@/lib/utils";
import type { ProductReview, ReviewSort, ReviewSummary, StarCount } from "@/types";
import { STARS, reviewSortLabels, sortReviews } from "./review-logic";

interface ProductReviewsProps {
  summary: ReviewSummary;
  reviews: ProductReview[];
  productName: string;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/**
 * Rating summary with a per-star breakdown (doubles as a filter), sorting
 * and the review list. Demo data is labelled at section and review level.
 */
export function ProductReviews({ summary, reviews, productName }: ProductReviewsProps) {
  const sortId = useId();
  const [sort, setSort] = useState<ReviewSort>("recent");
  const [stars, setStars] = useState<StarCount | null>(null);
  const [helpful, setHelpful] = useState<Set<string>>(() => new Set());
  const visible = useMemo(() => sortReviews([...reviews], sort, stars), [reviews, sort, stars]);
  const demo = summary.source === "demo";
  const max = Math.max(...STARS.map((s) => summary.distribution[s]), 1);

  const toggleHelpful = (id: string) =>
    setHelpful((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
      <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
        <div className="flex items-end gap-4">
          <p className="font-display text-display-md leading-none font-semibold tabular-nums">{summary.average.toFixed(1)}</p>
          <div className="flex flex-col gap-1.5 pb-1">
            <Stars value={summary.average} size="lg" />
            <p className="text-small text-fg-muted">
              {formatCount(summary.count)} {demo ? "demo ratings" : "ratings"}
            </p>
          </div>
        </div>

        <ul aria-label="Filter reviews by rating" className="flex flex-col gap-1">
          {STARS.map((s) => {
            const count = summary.distribution[s];
            const active = stars === s;
            const share = summary.count ? Math.round((count / summary.count) * 100) : 0;
            return (
              <li key={s}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStars(active ? null : s)}
                  aria-label={`${s} star: ${share}% of ratings. ${active ? "Showing only these reviews." : "Show only these reviews."}`}
                  className={cn(
                    "grid w-full grid-cols-[3.25rem_1fr_2.75rem] items-center gap-3 rounded-md px-2 py-1.5 text-small transition-colors",
                    active ? "bg-accent-soft text-accent-text" : "hover:bg-fg/[0.04]",
                  )}
                >
                  <span className="text-left tabular-nums">{s} star</span>
                  <span className="h-2 overflow-hidden rounded-full bg-fg/[0.08]">
                    <span
                      className={cn("block h-full origin-left rounded-full transition-colors", active ? "bg-accent" : "bg-fg/70")}
                      style={{ transform: `scaleX(${count / max})` }}
                    />
                  </span>
                  <span className="text-right text-fg-muted tabular-nums">{share}%</span>
                </button>
              </li>
            );
          })}
        </ul>

        {demo && (
          <div className="flex flex-col gap-2 rounded-lg border border-dashed border-border-strong p-4">
            <Badge variant="outline">Demo content</Badge>
            <p className="text-small text-fg-muted">
              Ratings and reviews for {productName} are sample data for this demo storefront. Real reviews from
              verified orders arrive with accounts in a later release.
            </p>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-small text-fg-muted" aria-live="polite">
            {stars ? (
              <>
                Showing {visible.length} {stars}-star {visible.length === 1 ? "review" : "reviews"}.{" "}
                <button type="button" onClick={() => setStars(null)} className="font-medium text-fg underline-grow">
                  Show all
                </button>
              </>
            ) : (
              `${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`
            )}
          </p>
          <div className="flex items-center gap-2 text-small">
            <label htmlFor={sortId} className="text-fg-subtle">
              Sort by
            </label>
            <span className="relative">
              <select
                id={sortId}
                value={sort}
                onChange={(e) => setSort(e.target.value as ReviewSort)}
                className="h-9 appearance-none rounded-full border border-border-strong bg-surface pr-9 pl-4 font-medium outline-none hover:border-fg/45 focus-visible:border-accent"
              >
                {(Object.keys(reviewSortLabels) as ReviewSort[]).map((k) => (
                  <option key={k} value={k}>
                    {reviewSortLabels[k]}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-muted" />
            </span>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="flex flex-col items-start gap-3 py-8">
            <p className="font-display text-title-md font-semibold">No {stars}-star reviews yet</p>
            <p className="text-small text-fg-muted">
              {formatCount(summary.distribution[stars ?? 5])} shoppers rated it {stars} {stars === 1 ? "star" : "stars"} without
              writing a review.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setStars(null)}>
              Show all reviews
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col">
            <AnimatePresence initial={false} mode="popLayout">
              {visible.map((r) => {
                const marked = helpful.has(r.id);
                return (
                  <motion.li
                    key={r.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.outExpo } }}
                    exit={{ opacity: 0, transition: { duration: duration.fast } }}
                    className="flex flex-col gap-3 border-b border-border py-6 first:pt-1"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <Stars value={r.rating} size="sm" />
                      <span className="sr-only">Rated {r.rating} out of 5.</span>
                      <h3 className="font-semibold">{r.title}</h3>
                      {r.source === "demo" && (
                        <span className="rounded-xs border border-border-strong px-1.5 text-[0.6875rem] leading-5 text-fg-subtle">
                          Demo review
                        </span>
                      )}
                    </div>
                    <p className="max-w-prose text-fg-muted">{r.body}</p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-caption text-fg-subtle">
                        <span className="font-medium text-fg">{r.author}</span>
                        {r.location && <> · {r.location}</>} · <time dateTime={r.createdAt}>{formatDate(r.createdAt)}</time>
                        {r.variantName && <> · {r.variantName}</>}
                      </p>
                      <button
                        type="button"
                        aria-pressed={marked}
                        onClick={() => toggleHelpful(r.id)}
                        className={cn(
                          "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-caption font-medium transition-[border-color,background-color,color,transform,translate,scale] duration-(--duration-base) active:scale-95",
                          marked ? "border-accent bg-accent-soft text-accent-text" : "border-border-strong text-fg-muted hover:border-fg/45 hover:text-fg",
                        )}
                      >
                        <ThumbsUp aria-hidden className={cn("size-3.5", marked && "animate-pop fill-current")} />
                        Helpful <span className="tabular-nums">({r.helpfulCount + (marked ? 1 : 0)})</span>
                      </button>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </div>
  );
}
