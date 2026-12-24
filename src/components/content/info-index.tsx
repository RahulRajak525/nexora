import Link from "next/link";
import type { ReactNode } from "react";
import { Section, SectionHeader } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { AnimatedArrow } from "@/components/ui";
import type { InfoPage } from "@/types";

interface InfoIndexProps {
  title: string;
  description: string;
  pages: InfoPage[];
  /** Route prefix for the pages, e.g. "/support". */
  base: string;
  actions?: ReactNode;
}

/** Landing page for a group of info pages: the help centre or the policies. */
export function InfoIndex({ title, description, pages, base, actions }: InfoIndexProps) {
  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <Breadcrumbs items={[{ label: title }]} className="-mb-2" />
        <SectionHeader titleAs="h1" titleSize="display-lg" title={title} description={description} actions={actions} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {pages.map((t) => (
            <li key={t.slug}>
              <Link
                href={`${base}/${t.slug}`}
                className="group/button flex h-full items-start justify-between gap-6 rounded-xl bg-surface-raised p-7 ring-1 ring-border transition-[translate,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex flex-col gap-2">
                  <span className="font-display text-title-lg font-semibold">{t.title}</span>
                  <span className="text-small text-fg-muted">{t.summary}</span>
                </span>
                <AnimatedArrow className="mt-2 text-fg-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
