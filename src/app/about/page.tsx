import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/layout";
import { Button, Heading, Text } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description: `Who we are and how ${siteConfig.name} chooses the technology it sells.`,
  path: "/about",
});

const principles = [
  {
    title: "We test before we stock",
    body: "Every product spends weeks with our team before it reaches the catalog. If it does not hold up, we do not sell it.",
  },
  {
    title: "Fewer, better products",
    body: "We carry a short list in each category, so choosing is easy and every option is a good one.",
  },
  {
    title: "Support after the sale",
    body: "Questions about setup, repairs or warranty go to people who know the products, not a script.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section spacing="md">
        <div className="grid gap-stack-lg lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Heading as="h1" size="display-xl">
            Technology chosen for how well it is made.
          </Heading>
          <Text size="lead" tone="muted">
            {siteConfig.legalName} is an independent electronics retailer. We sell headphones, phones,
            laptops and smart devices that we would use ourselves, and we stay with you after you buy.
          </Text>
        </div>
      </Section>

      <Section tone="muted">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader title="How we work" />
          <ul className="grid gap-stack-md md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 border-t border-border-strong pt-6">
                <Heading as="h3" size="title-md">
                  {p.title}
                </Heading>
                <Text tone="muted">{p.body}</Text>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="contact" tone="dark">
        <div className="flex flex-col items-start gap-stack-md lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            title="Talk to our team"
            description="Ask about a product, an order or a repair. We reply within one business day."
          />
          <div className="flex flex-wrap gap-3">
            <Button variant="cta" size="lg" href={`mailto:${siteConfig.supportEmail}`}>
              Email us
            </Button>
            <Button variant="secondary" size="lg" href="/products">
              Browse products
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
