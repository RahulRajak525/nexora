import { Check } from "lucide-react";
import { Section } from "@/components/layout";
import { Stagger, StaggerItem } from "@/components/motion";
import { Ambient } from "@/components/motion/ambient";
import { Button, Heading, Icon, Text } from "@/components/ui";
import { getHomeContent } from "@/services/content";

/** A sticky statement beside four promises separated by hairlines, not cards. */
export async function WhyChooseUs() {
  const { values } = await getHomeContent();
  return (
    <Section aria-labelledby="values-title" spacing="lg">
      <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="flex flex-col items-start gap-5 lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <Heading id="values-title" size="display-lg">
            {values.title}
          </Heading>
          <Text size="lead" tone="muted" measure>
            {values.description}
          </Text>
          <Button variant="secondary" shape="pill" href="/support" arrow>
            Visit the help centre
          </Button>
        </div>
        <Ambient>
          <Stagger role="list" className="grid border-t border-border sm:grid-cols-2">
            {values.items.map((v) => (
              <StaggerItem
                key={v.title}
                role="listitem"
                className="group/value flex flex-col gap-4 border-b border-border py-9 sm:odd:pr-10 sm:even:border-l sm:even:pl-10"
              >
                <span className="relative grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent-text transition-[translate,rotate] duration-500 ease-(--ease-out-expo) group-hover/value:-translate-y-1 group-hover/value:-rotate-6">
                  <span aria-hidden className="absolute inset-0 rounded-2xl ring-1 ring-accent/30 motion-safe:animate-pulse-signal" />
                  <Icon name={v.icon} className="size-6" />
                </span>
                <Heading as="h3" size="title-md">
                  {v.title}
                </Heading>
                <Text size="small" tone="muted">
                  {v.description}
                </Text>
                <p className="mt-auto flex items-center gap-2 text-caption font-medium text-accent-text">
                  <Check aria-hidden className="size-3.5" strokeWidth={2.4} />
                  {v.proof}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Ambient>
      </div>
    </Section>
  );
}
