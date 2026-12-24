import Link from "next/link";
import { Section } from "@/components/layout";
import { Button, Heading, Text } from "@/components/ui";
import { siteConfig } from "@/config/site";
import type { InfoPage } from "@/types";

/** Shared layout for support and policy pages. */
export function InfoArticle({ page, related }: { page: InfoPage; related: InfoPage[] }) {
  const base = page.section === "support" ? "/support" : "/legal";
  return (
    <Section spacing="sm">
      <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
        <article className="flex max-w-prose flex-col gap-8">
          <nav aria-label="Breadcrumb" className="text-small text-fg-muted">
            <Link href={base} className="underline-grow hover:text-fg">
              {page.section === "support" ? "Help centre" : "Policies"}
            </Link>
            <span aria-hidden> / </span>
            <span className="text-fg">{page.title}</span>
          </nav>
          <div className="flex flex-col gap-4">
            <Heading as="h1" size="display-md">
              {page.title}
            </Heading>
            <Text size="lead" tone="muted">
              {page.summary}
            </Text>
          </div>
          {page.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-3 border-t border-border pt-6">
              <Heading as="h2" size="title-md">
                {s.heading}
              </Heading>
              {s.body.map((b) => (
                <Text key={b.slice(0, 20)} tone="muted">
                  {b}
                </Text>
              ))}
            </section>
          ))}
          {page.section === "legal" && (
            <Text size="caption" tone="subtle">
              Placeholder policy for the demo storefront. Final wording will be reviewed before launch.
            </Text>
          )}
        </article>
        <aside className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <nav aria-label="Related pages" className="flex flex-col gap-3">
            <p className="text-small font-semibold">{page.section === "support" ? "More help" : "Other policies"}</p>
            <ul className="flex flex-col gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`${base}/${r.slug}`}
                    aria-current={r.slug === page.slug ? "page" : undefined}
                    className="pb-0.5 text-small text-fg-muted underline-grow hover:text-fg aria-[current=page]:font-medium aria-[current=page]:text-fg"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button variant="secondary" href={`mailto:${siteConfig.supportEmail}`} arrow="up-right">
            Email support
          </Button>
        </aside>
      </div>
    </Section>
  );
}
