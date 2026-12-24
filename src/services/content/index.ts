import { cacheTag } from "next/cache";
import { homeHero } from "@/data/mock";
import type { HeroContent } from "@/types";

/** Marketing content. Phase 2: read from the CMS behind the admin dashboard. */
export async function getHomeHero(): Promise<HeroContent> {
  "use cache";
  cacheTag("content:home");
  return homeHero;
}
