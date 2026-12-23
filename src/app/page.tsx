import { Logo } from "@/components/brand/logo";
import { Section } from "@/components/layout";
import { Button, Heading, Text } from "@/components/ui";
import { siteConfig } from "@/config/site";

/** Temporary holding page. The homepage is built in the next stage. */
export default function HomePage() {
  return (
    <Section
      as="div"
      tone="dark"
      spacing="none"
      className="flex min-h-dvh items-center"
      containerClassName="flex flex-col items-start gap-stack-md py-section-md"
    >
      <Logo href={null} />
      <Heading as="h1" size="display-xl" className="max-w-[14ch]">
        {siteConfig.tagline}
      </Heading>
      <Text size="lead" tone="muted" measure>
        The storefront is being built. The design system and core components are ready to review.
      </Text>
      <Button href="/design-system" variant="accent" size="lg">
        View the design system
      </Button>
    </Section>
  );
}
