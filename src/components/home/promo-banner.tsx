import Image from "next/image";
import { Section } from "@/components/layout";
import { Ambient } from "@/components/motion/ambient";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { Badge, Button, Price } from "@/components/ui";
import { cutoutImage } from "@/data/mock";
import { discountPercent } from "@/lib/utils";
import { getProductBySlug } from "@/services/catalog";
import { getHomeContent } from "@/services/content";

/**
 * Cinematic promotion: a dark panel inset in a light section, with drifting
 * light, slow rings and product cut-outs that move at different depths.
 */
export async function PromoBanner() {
  const { promo } = await getHomeContent();
  const product = await getProductBySlug(promo.productSlug);
  if (!product) return null;
  const hero = cutoutImage(promo.productSlug, `${product.name} headphones`);
  const companion = promo.companionSlug ? cutoutImage(promo.companionSlug, "") : null;
  const savings = discountPercent(product.price, product.compareAtPrice);

  return (
    <Section aria-labelledby="promo-title" spacing="md">
      <ScrollScene>
        <Ambient data-tone="dark" className="edge-light relative isolate overflow-hidden rounded-2xl">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_78%_30%,#172259_0%,#0e1014_62%)]" />
            <div className="absolute top-[30%] -left-24 size-[28rem] rounded-full bg-ion-500/30 blur-3xl motion-safe:animate-drift" />
            <div className="absolute -right-20 -bottom-32 size-[30rem] rounded-full bg-flux-500/25 blur-3xl motion-safe:animate-drift-slow" />
            <div
              className="absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_70%_50%,black,transparent)]"
              style={{ backgroundImage: "radial-gradient(rgb(143 162 255 / 0.35) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
            />
            <svg viewBox="0 0 100 100" className="absolute top-1/2 right-[8%] aspect-square h-[130%] -translate-y-1/2 overflow-visible">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgb(243 244 246 / 0.08)" strokeWidth="0.2" />
              <g className="origin-center motion-safe:animate-spin-slow">
                <circle cx="50" cy="50" r="36" fill="none" stroke="rgb(143 162 255 / 0.25)" strokeWidth="0.2" strokeDasharray="0.8 2" />
                <circle cx="86" cy="50" r="0.9" fill="rgb(195 168 255 / 0.9)" />
              </g>
            </svg>
          </div>

          <div className="grid items-center gap-6 p-8 sm:p-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-16">
            <div className="flex flex-col items-start gap-6">
              <Badge variant="spectrum" size="md">
                {promo.badge}
              </Badge>
              <h2 id="promo-title" className="font-display text-display-lg font-semibold text-balance">
                {promo.headline}
              </h2>
              <p className="max-w-[30rem] text-lead text-fg-muted">{promo.description}</p>
              <div className="flex flex-wrap items-center gap-3 text-small">
                <span className="text-fg-muted">{product.name} from</span>
                <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
                {savings && <Badge variant="danger">Save {savings}%</Badge>}
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Button variant="cta" size="lg" href={promo.cta.href}>
                  {promo.cta.label}
                </Button>
                <Button variant="text" href={promo.secondaryLink.href} arrow>
                  {promo.secondaryLink.label}
                </Button>
              </div>
            </div>

            <div className="relative h-[20rem] sm:h-[26rem] lg:h-[32rem]">
              <div aria-hidden className="bloom absolute inset-[10%] rounded-full blur-2xl" />
              {hero && (
                <div data-parallax="0.45" className="absolute inset-0 flex items-center justify-center">
                  <div className="h-[92%] motion-safe:animate-float-y">
                    <Image
                      src={hero.src}
                      alt={hero.alt}
                      width={hero.width}
                      height={hero.height}
                      sizes="(min-width: 1024px) 34vw, 80vw"
                      className="h-full w-auto object-contain drop-shadow-[0_40px_50px_rgb(0_0_0/0.5)]"
                    />
                  </div>
                </div>
              )}
              {companion && (
                <div data-parallax="1.1" className="absolute bottom-[2%] left-[2%] w-[38%] sm:left-[6%]">
                  <Image
                    src={companion.src}
                    alt=""
                    width={companion.width}
                    height={companion.height}
                    sizes="(min-width: 1024px) 14vw, 36vw"
                    className="h-auto w-full drop-shadow-[0_24px_30px_rgb(0_0_0/0.5)]"
                  />
                </div>
              )}
            </div>
          </div>
        </Ambient>
      </ScrollScene>
    </Section>
  );
}
