import { getProductBySlug, toSummary } from "@/services/catalog";
import { getHomeHero } from "@/services/content";
import { HeroShell } from "./hero-shell";

/** Server entry: resolves hero content and the featured product, then renders the client hero. */
export async function HeroSection() {
  const content = await getHomeHero();
  const product = await getProductBySlug(content.productSlug);
  return <HeroShell content={content} product={product ? toSummary(product) : null} />;
}
