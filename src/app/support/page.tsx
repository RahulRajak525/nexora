import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { AnimatedArrow, Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getInfoPages } from "@/services/content";

export const metadata: Metadata = { title: "Help centre", description: "Shipping, returns, warranty and how to reach us." };

export default async function SupportPage() {
  const topics = await getInfoPages("support");
  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          titleAs="h1"
          titleSize="display-lg"
          title="Help centre"
          description="Answers about delivery, returns and warranty, and a direct line to our team."
          actions={
            <Button variant="accent" href={`mailto:${siteConfig.supportEmail}`} arrow="up-right">
              Email support
            </Button>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {topics.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/support/${t.slug}`}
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
