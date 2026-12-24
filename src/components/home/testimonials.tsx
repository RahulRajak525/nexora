import { Quote, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { Badge, Carousel } from "@/components/ui";
import { cn } from "@/lib/utils";
import { getProductSummaries } from "@/services/catalog";
import { getHomeContent, getTestimonials } from "@/services/content";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Demo reviews in a swipeable rail. The first card is inverted for emphasis. */
export async function Testimonials() {
  const [{ testimonials: intro }, items] = await Promise.all([getHomeContent(), getTestimonials()]);
  const products = await getProductSummaries(items.map((t) => t.productSlug));
  const productFor = (slug: string) => products.find((p) => p.slug === slug);

  return (
    <Section aria-labelledby="testimonials-title" spacing="md">
      <Carousel
        label="Customer reviews"
        previousLabel="Previous reviews"
        nextLabel="Next reviews"
        itemClassName="w-[86%] sm:w-[58%] lg:w-[calc((100%-2rem)/3)]"
        header={
          <SectionHeader
            kicker={<Badge variant="outline">Demo content</Badge>}
            title={<span id="testimonials-title">{intro.title}</span>}
            description={intro.description}
          />
        }
      >
        {items.map((t, i) => {
          const product = productFor(t.productSlug);
          const inverted = i === 0;
          return (
            <figure
              key={t.id}
              data-tone={inverted ? "dark" : undefined}
              className={cn(
                "relative flex h-full flex-col gap-6 rounded-2xl p-7 ring-1 transition-shadow duration-500 hover:shadow-lg sm:p-8",
                inverted ? "ring-transparent" : "bg-surface-raised ring-border",
              )}
            >
              <Quote aria-hidden className="absolute top-7 right-7 size-8 text-fg/10" />
              <div className="flex items-center gap-3">
                <span className="flex gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      aria-hidden
                      className={cn("size-4", s < t.rating ? "fill-(--nx-amber-500) text-(--nx-amber-500)" : "text-fg/20")}
                    />
                  ))}
                </span>
                <span className="rounded-xs border border-border-strong px-1.5 text-[0.6875rem] text-fg-subtle">Demo review</span>
              </div>
              <blockquote className="text-lead leading-relaxed text-pretty">“{t.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
                <span className="flex items-center gap-3">
                  <span aria-hidden className="grid size-10 place-items-center rounded-full bg-fg/[0.07] text-small font-semibold">
                    {initials(t.author)}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-small font-semibold">{t.author}</span>
                    <span className="text-caption text-fg-subtle">{t.location}</span>
                  </span>
                </span>
                {product && (
                  <Link href={`/products/${product.slug}`} className="group/button flex items-center gap-2.5 text-caption font-medium">
                    <span className="relative size-10 overflow-hidden rounded-md bg-studio">
                      <Image src={product.images[0].src} alt="" fill sizes="40px" className="object-cover" />
                    </span>
                    <span className="underline-grow">{product.name}</span>
                  </Link>
                )}
              </figcaption>
            </figure>
          );
        })}
      </Carousel>
    </Section>
  );
}
