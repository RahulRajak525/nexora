"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { duration, ease } from "@/lib/animation/tokens";
import { cn } from "@/lib/utils";

/** Practical email check: one @, a dot in the domain, no spaces. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface NewsletterFormProps {
  /** Compact layout for the footer. */
  compact?: boolean;
  className?: string;
}

/**
 * Newsletter signup with frontend validation only. Phase 1 does not send
 * anything; Phase 2 posts the address to the email provider.
 */
export function NewsletterForm({ compact, className }: NewsletterFormProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);

  const validate = (value: string) => {
    const v = value.trim();
    if (!v) return "Enter your email address.";
    if (!EMAIL.test(v)) return "Enter an email address like name@example.com.";
    return null;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const problem = validate(email);
    setError(problem);
    if (!problem) setSubmitted(email.trim());
  };

  return (
    <div className={cn("relative", className)} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.outExpo } }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-3"
          >
            <motion.span
              initial={{ scale: 0.4, rotate: -40 }}
              animate={{ scale: 1, rotate: 0, transition: { type: "spring", stiffness: 380, damping: 18 } }}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-success text-porcelain-0"
            >
              <Check className="size-4.5" strokeWidth={2.4} aria-hidden />
            </motion.span>
            <div className="flex flex-col gap-1">
              <p className="font-medium text-fg">You are on the list.</p>
              <p className="text-small text-fg-muted">
                We will write to {submitted}. This is a demo, so no email is sent yet.
              </p>
              <button type="button" onClick={() => { setSubmitted(null); setEmail(""); }} className="self-start pb-0.5 text-small text-accent-text underline-grow">
                Use a different email
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -6, transition: { duration: duration.fast } }}
            className="flex flex-col gap-2"
          >
            <label htmlFor={`${id}-email`} className={cn("text-small font-medium", compact && "sr-only")}>
              Email address
            </label>
            <div className={cn("flex gap-2", compact ? "flex-row" : "flex-col sm:flex-row")}>
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(validate(e.target.value));
                }}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
                className={cn(
                  "min-w-0 flex-1 rounded-md border bg-surface-raised px-4 text-fg transition-[border-color,box-shadow] duration-(--duration-base) placeholder:text-fg-subtle",
                  "focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)] focus:outline-none",
                  compact ? "h-11 text-small" : "h-13",
                  error ? "border-danger" : "border-border-strong",
                )}
              />
              <Button type="submit" variant={compact ? "primary" : "accent"} size={compact ? "md" : "lg"} arrow={!compact}>
                Subscribe
              </Button>
            </div>
            {error && (
              <p id={`${id}-error`} className="text-small text-danger">
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
