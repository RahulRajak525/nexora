import { Mail } from "lucide-react";
import { Section } from "@/components/layout";
import { Heading, Text } from "@/components/ui";
import { NewsletterForm } from "@/features/newsletter/newsletter-form";
import { getHomeContent } from "@/services/content";

export async function NewsletterSection() {
  const { newsletter } = await getHomeContent();
  return (
    <Section tone="muted" aria-labelledby="newsletter-title" spacing="md">
      <div className="relative isolate grid gap-stack-md overflow-hidden rounded-2xl bg-surface-raised p-8 ring-1 ring-border sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-16">
        <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute -top-1/3 -right-[12%] -z-10 aspect-square h-[150%] text-ion-500">
          {[46, 36, 26].map((r, i) => (
            <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity={0.08 + i * 0.03} strokeWidth="0.25" />
          ))}
        </svg>
        <div className="flex flex-col items-start gap-5">
          <span className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent-text">
            <Mail aria-hidden className="size-5.5" strokeWidth={1.6} />
          </span>
          <Heading id="newsletter-title" size="display-md">
            {newsletter.title}
          </Heading>
          <Text size="lead" tone="muted" measure>
            {newsletter.description}
          </Text>
        </div>
        <div className="flex flex-col gap-4">
          <NewsletterForm />
          <Text size="caption" tone="subtle">
            {newsletter.consent}
          </Text>
        </div>
      </div>
    </Section>
  );
}
