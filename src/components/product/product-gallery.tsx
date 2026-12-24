"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { Sheet } from "@/components/overlay/sheet";
import { IconButton } from "@/components/ui/icon-button";
import { duration, ease } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

export interface ProductGalleryProps {
  images: ImageAsset[];
  /** Controlled position, so variant changes can reset it. */
  index: number;
  onIndexChange: (index: number) => void;
  productName: string;
  className?: string;
}

const slide: Variants = {
  enter: (d: number) => ({ opacity: 0, x: `${d * 6}%`, scale: d === 0 ? 1.015 : 1 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: duration.base, ease: ease.outExpo } },
  exit: (d: number) => ({ opacity: 0, x: `${d * -6}%`, transition: { duration: duration.fast, ease: ease.outQuart } }),
};

const fade: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: duration.fast } },
  exit: { opacity: 0, transition: { duration: duration.fast } },
};

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

/** Move the zoom origin to the pointer, without re-rendering. */
function followPointer(e: { clientX: number; clientY: number; currentTarget: Element }, target: HTMLElement | null) {
  if (!target) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  target.style.transformOrigin = `${Math.min(100, Math.max(0, x))}% ${Math.min(100, Math.max(0, y))}%`;
}

/**
 * Product images: a main view with hover magnifier, swipe and arrow keys,
 * thumbnails, and a full-screen viewer with tap-to-zoom.
 */
export function ProductGallery({ images, index, onIndexChange, productName, className }: ProductGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [direction, setDirection] = useState(0);
  const [magnify, setMagnify] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const lens = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const pressAt = useRef<{ x: number; y: number } | null>(null);
  const count = images.length;
  const image = images[index] ?? images[0];
  const multiple = count > 1;

  const go = (target: number) => {
    const next = (target + count) % count;
    if (next === index) return;
    setDirection(target > index ? 1 : -1);
    onIndexChange(next);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!multiple) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className={cn("flex flex-col gap-3 lg:flex-row-reverse lg:items-start lg:gap-4", className)}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${productName} images`}
        onKeyDown={onKeyDown}
        className="group/gallery relative aspect-square w-full min-w-0 touch-pan-y overflow-hidden rounded-2xl bg-studio lg:flex-1"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={image.src}
            custom={direction}
            variants={reduceMotion ? fade : slide}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0"
            drag={multiple && !magnify ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(index + 1);
              else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(index - 1);
            }}
          >
            <button
              type="button"
              aria-label={`Open full-screen view of image ${index + 1} of ${count}: ${image.alt}`}
              aria-haspopup="dialog"
              className="absolute inset-0 cursor-zoom-in"
              onPointerDown={(e) => {
                dragged.current = false;
                pressAt.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                followPointer(e, lens.current);
                setMagnify(true);
              }}
              onPointerMove={(e) => e.pointerType === "mouse" && followPointer(e, lens.current)}
              onPointerLeave={() => setMagnify(false)}
              onClick={(e) => {
                // A drag or swipe that ends on the image is not a click.
                const start = pressAt.current;
                const moved = start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8 : false;
                if (dragged.current || moved) return;
                setMagnify(false);
                setViewerOpen(true);
              }}
            >
              <div
                ref={lens}
                className={cn(
                  "absolute inset-0 transition-transform duration-(--duration-base) ease-(--ease-out-quart) motion-reduce:transition-none",
                  magnify && "scale-[2]",
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  draggable={false}
                  sizes="(min-width: 1024px) 1200px, 100vw"
                  placeholder={image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={image.blurDataURL}
                  className="pointer-events-none object-cover select-none"
                />
              </div>
            </button>
          </motion.div>
        </AnimatePresence>

        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-surface-raised/85 px-3 py-1.5 text-caption font-medium text-fg-muted shadow-xs backdrop-blur transition-opacity duration-(--duration-base)",
            magnify ? "opacity-0" : "opacity-100",
          )}
        >
          <Expand className="size-3.5" />
          <span className="hidden sm:inline">Hover to zoom, click to expand</span>
          <span className="sm:hidden">Tap to expand</span>
        </span>

        {multiple && (
          <>
            <div
              className={cn(
                "pointer-events-none absolute inset-x-3 top-1/2 hidden -translate-y-1/2 justify-between transition-opacity duration-(--duration-base) sm:flex",
                "opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/gallery:opacity-100 [@media(hover:hover)]:group-focus-within/gallery:opacity-100",
                magnify && "[@media(hover:hover)]:group-hover/gallery:opacity-0",
              )}
            >
              <IconButton
                aria-label="Previous image"
                icon={<ChevronLeft />}
                variant="soft"
                className="pointer-events-auto"
                onClick={() => go(index - 1)}
              />
              <IconButton
                aria-label="Next image"
                icon={<ChevronRight />}
                variant="soft"
                className="pointer-events-auto"
                onClick={() => go(index + 1)}
              />
            </div>
            <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-surface-raised/85 px-3 py-1 text-caption font-medium tabular-nums shadow-xs backdrop-blur">
              <span className="sr-only">Image </span>
              {index + 1} / {count}
            </p>
          </>
        )}
        <p className="sr-only" aria-live="polite">
          Showing image {index + 1} of {count}: {image.alt}
        </p>
      </div>

      {multiple && (
        <Thumbnails
          images={images}
          index={index}
          onSelect={go}
          className="-mx-gutter px-gutter sm:-mx-1 sm:px-1 lg:w-22 lg:flex-col lg:overflow-visible"
        />
      )}

      <ImageViewer
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        images={images}
        index={index}
        onNavigate={go}
        productName={productName}
      />
    </div>
  );
}

function Thumbnails({
  images,
  index,
  onSelect,
  className,
  tone = "light",
}: {
  images: ImageAsset[];
  index: number;
  onSelect: (i: number) => void;
  className?: string;
  tone?: "light" | "viewer";
}) {
  return (
    <ul aria-label="Choose an image" className={cn("flex gap-2.5 overflow-x-auto scrollbar-none py-1", className)}>
      {images.map((img, i) => {
        const current = i === index;
        return (
          <li key={img.src} className="shrink-0">
            <button
              type="button"
              aria-label={`Show image ${i + 1}: ${img.alt}`}
              aria-current={current ? "true" : undefined}
              onClick={() => onSelect(i)}
              className={cn(
                "relative block size-16 overflow-hidden rounded-lg bg-studio sm:size-20",
                "transition-[box-shadow,opacity,transform,translate,scale] duration-(--duration-base) ease-(--ease-out-quart) active:scale-95",
                current
                  ? "shadow-[0_0_0_2px_var(--surface),0_0_0_4px_var(--fg)]"
                  : cn("opacity-70 hover:opacity-100", tone === "light" && "shadow-[inset_0_0_0_1px_var(--border)]"),
                tone === "viewer" && "size-14 sm:size-16",
              )}
            >
              <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Full-screen viewer. Click or tap toggles 2x zoom; the zoomed image follows the pointer. */
function ImageViewer({
  open,
  onClose,
  images,
  index,
  onNavigate,
  productName,
}: {
  open: boolean;
  onClose: () => void;
  images: ImageAsset[];
  index: number;
  onNavigate: (i: number) => void;
  productName: string;
}) {
  const [zoomed, setZoomed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const image = images[index] ?? images[0];
  const count = images.length;

  const navigate = (i: number) => {
    setZoomed(false);
    onNavigate(i);
  };
  const close = () => {
    setZoomed(false);
    onClose();
  };

  return (
    <Sheet open={open} onClose={close} label={`${productName} image viewer`} side="full" className="bg-surface-sunken">
      <div
        className="flex h-full flex-col"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && count > 1) navigate(index + 1);
          if (e.key === "ArrowLeft" && count > 1) navigate(index - 1);
        }}
      >
        <header className="flex items-center justify-between gap-4 px-gutter py-3">
          <p className="min-w-0 truncate text-small">
            <span className="font-semibold">{productName}</span>
            <span className="ml-2 text-fg-muted tabular-nums">
              {index + 1} / {count}
            </span>
          </p>
          <div className="flex items-center gap-1">
            <IconButton
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              icon={zoomed ? <ZoomOut /> : <ZoomIn />}
              onClick={() => setZoomed((z) => !z)}
            />
            <IconButton aria-label="Close image viewer" icon={<X />} onClick={close} />
          </div>
        </header>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <button
            type="button"
            aria-label={zoomed ? "Zoom out" : `Zoom in on ${image.alt}`}
            onClick={(e) => {
              if (!zoomed) followPointer(e, stage.current);
              setZoomed((z) => !z);
            }}
            onPointerMove={(e) => zoomed && followPointer(e, stage.current)}
            className={cn("absolute inset-0", zoomed ? "cursor-zoom-out touch-none" : "cursor-zoom-in")}
          >
            <div
              ref={stage}
              className={cn(
                "absolute inset-4 transition-transform duration-(--duration-base) ease-(--ease-out-quart) motion-reduce:transition-none sm:inset-8",
                zoomed && "scale-[2]",
              )}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={image.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: duration.fast } }}
                  exit={{ opacity: 0, transition: { duration: duration.fast } }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="100vw"
                    draggable={false}
                    className="pointer-events-none object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </button>
          {count > 1 && !zoomed && (
            <div className="pointer-events-none absolute inset-x-gutter top-1/2 flex -translate-y-1/2 justify-between">
              <IconButton
                aria-label="Previous image"
                icon={<ChevronLeft />}
                variant="soft"
                size="lg"
                className="pointer-events-auto"
                onClick={() => navigate(index - 1)}
              />
              <IconButton
                aria-label="Next image"
                icon={<ChevronRight />}
                variant="soft"
                size="lg"
                className="pointer-events-auto"
                onClick={() => navigate(index + 1)}
              />
            </div>
          )}
        </div>

        {count > 1 && (
          <Thumbnails images={images} index={index} onSelect={navigate} tone="viewer" className="justify-center px-gutter pt-3 pb-5" />
        )}
      </div>
    </Sheet>
  );
}
