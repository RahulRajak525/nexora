import { Section, SectionHeader, type SectionTone } from "@/components/layout";
import { ProductGrid } from "@/components/product";
import { Button } from "@/components/ui";
import type { ProductSummary } from "@/types";

interface ProductShowcaseProps {
  id: string;
  title: string;
  description: string;
  products: ProductSummary[];
  categoryNames: Record<string, string>;
  link: { label: string; href: string };
  tone?: SectionTone;
}

/** A titled product grid with a link to the full list. */
export function ProductShowcase({ id, title, description, products, categoryNames, link, tone = "light" }: ProductShowcaseProps) {
  return (
    <Section tone={tone} aria-labelledby={`${id}-title`} spacing="md">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader
          title={<span id={`${id}-title`}>{title}</span>}
          description={description}
          actions={
            <Button variant="text" href={link.href} arrow>
              {link.label}
            </Button>
          }
        />
        <ProductGrid products={products} categoryNames={categoryNames} />
      </div>
    </Section>
  );
}
