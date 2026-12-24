"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useMounted } from "@/hooks/use-mounted";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { duration, ease } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";

export type SheetSide = "right" | "left" | "top" | "full";

const panelMotion: Record<SheetSide, Variants> = {
  right: {
    hidden: { x: "100%" },
    visible: { x: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
    exit: { x: "100%", transition: { duration: duration.base, ease: ease.inOutQuart } },
  },
  left: {
    hidden: { x: "-100%" },
    visible: { x: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
    exit: { x: "-100%", transition: { duration: duration.base, ease: ease.inOutQuart } },
  },
  top: {
    hidden: { y: -24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: duration.slow, ease: ease.outExpo } },
    exit: { y: -16, opacity: 0, transition: { duration: duration.fast, ease: ease.outQuart } },
  },
  full: {
    hidden: { opacity: 0, scale: 0.985 },
    visible: { opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.outExpo } },
    exit: { opacity: 0, scale: 0.985, transition: { duration: duration.fast, ease: ease.outQuart } },
  },
};

const placement: Record<SheetSide, string> = {
  right: "inset-y-0 right-0 h-dvh w-full sm:w-[min(28rem,100vw)] sm:border-l",
  left: "inset-y-0 left-0 h-dvh w-full sm:w-[min(28rem,100vw)] sm:border-r",
  top: "inset-x-0 top-0 max-h-dvh w-full border-b",
  full: "inset-0 h-dvh w-full",
};

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name for the dialog. */
  label: string;
  side?: SheetSide;
  children: ReactNode;
  className?: string;
  /** Element to focus when the sheet opens. Defaults to the first focusable. */
  initialFocus?: RefObject<HTMLElement | null>;
  id?: string;
}

/**
 * Modal panel used by search, the bag, the mobile menu and the image viewer.
 * Portal to <body>, focus trap, scroll lock, Escape and backdrop to close.
 */
export function Sheet({
  open,
  onClose,
  label,
  side = "right",
  children,
  className,
  initialFocus,
  id,
}: SheetProps) {
  const mounted = useMounted();
  const panel = useRef<HTMLDivElement>(null);

  useScrollLock(open);
  useFocusTrap(panel, open, initialFocus);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-60 bg-transparent" data-tone="light">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-carbon-950/45 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: duration.base } }}
            exit={{ opacity: 0, transition: { duration: duration.base } }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            variants={panelMotion[side]}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "absolute flex flex-col border-border bg-surface text-fg shadow-xl outline-none",
              placement[side],
              className,
            )}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
