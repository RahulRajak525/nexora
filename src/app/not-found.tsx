import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { Button, Heading, Text } from "@/components/ui";

/** Next.js adds noindex to 404 responses itself. */
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section spacing="lg" container="narrow">
      <div className="flex flex-col items-start gap-6">
        <Text size="small" tone="accent" weight="medium">
          Page not found
        </Text>
        <Heading as="h1" size="display-lg">
          This page has moved or never existed.
        </Heading>
        <Text size="lead" tone="muted" measure>
          Check the address, search for a product, or start again from the catalog.
        </Text>
        <div className="flex flex-wrap gap-3">
          <Button variant="cta" href="/products">
            Explore products
          </Button>
          <Button variant="secondary" href="/">
            Go to the homepage
          </Button>
        </div>
      </div>
    </Section>
  );
}
