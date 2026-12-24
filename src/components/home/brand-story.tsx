import Image from "next/image";
import { Section } from "@/components/layout";
import { ScrollScene } from "@/components/motion/scroll-scene";
import { sceneImage } from "@/data/mock";
import { cn } from "@/lib/utils";
import { getHomeContent } from "@/services/content";

const SCENE_ALT = {
  "brand-desk": "A NEXORA desk setup: Vector 14 laptop, Aura Pro headphones, Pulse 7 and Orbit Watch",
  "brand-sound": "Halo Speaker, Halo Mini and Aura Studio headphones together",
} as const;

/** Two alternating chapters: wide image left, then portrait image right. */
export async function BrandStory() {
  const { brandStory } = await getHomeContent();
  return (
    <Section tone="dark" data-header-tone="dark" aria-labelledby="story-title-0" spacing="lg" className="overflow-hidden">
      <ScrollScene className="flex flex-col gap-section-md">
        {brandStory.map((ch, i) => {
          const flip = i % 2 === 1;
          const image = sceneImage(ch.scene, SCENE_ALT[ch.scene]);
          return (
            <article key={ch.heading} className="grid items-center gap-stack-lg lg:grid-cols-12 lg:gap-x-10">
              {image && (
                <div
                  data-reveal="clip"
                  data-reveal-from={flip ? "right" : "left"}
                  className={cn(
                    "edge-light relative overflow-hidden rounded-2xl bg-studio",
                    flip ? "aspect-[4/5] lg:order-2 lg:col-span-5 lg:col-start-8" : "aspect-[4/3] lg:col-span-7",
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={flip ? "(min-width: 1024px) 40vw, 92vw" : "(min-width: 1024px) 56vw, 92vw"}
                    placeholder={image.blurDataURL ? "blur" : "empty"}
                    blurDataURL={image.blurDataURL}
                    className="object-cover"
                  />
                </div>
              )}
              <div className={cn("flex flex-col gap-5", flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-4 lg:col-start-9")}>
                {ch.kicker && (
                  <p data-reveal="rise" className="text-small font-medium text-accent-text">
                    {ch.kicker}
                  </p>
                )}
                <h2 id={`story-title-${i}`} data-reveal="rise" className="font-display text-display-md font-semibold text-balance">
                  {ch.heading}
                </h2>
                {ch.body.map((p) => (
                  <p key={p.slice(0, 24)} data-reveal="rise" className="text-lead text-fg-muted">
                    {p}
                  </p>
                ))}
                {ch.stats && (
                  <dl data-reveal="rise" className="mt-2 grid grid-cols-3 gap-4 border-t border-border pt-6">
                    {ch.stats.map((s) => (
                      <div key={s.label} className="flex flex-col-reverse gap-1">
                        <dt className="text-caption text-fg-muted">{s.label}</dt>
                        <dd className="font-display text-display-md font-semibold tabular-nums">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          );
        })}
      </ScrollScene>
    </Section>
  );
}
