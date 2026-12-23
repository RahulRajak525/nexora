import { cacheTag } from "next/cache";
import { navigation } from "@/data/mock";
import type { SiteNavigation } from "@/types";

/** Navigation is CMS-managed in Phase 2. The UI only sees this function. */
export async function getNavigation(): Promise<SiteNavigation> {
  "use cache";
  cacheTag("navigation");
  return navigation;
}
