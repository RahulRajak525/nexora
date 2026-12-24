import { cacheTag } from "next/cache";
import { deliveryInfo, homeContent, homeHero, infoPages, testimonials } from "@/data/mock";
import type { DeliveryInfo, HeroContent, HomeContent, InfoPage, Testimonial } from "@/types";

/** Marketing content. Phase 2: read from the CMS behind the admin dashboard. */
export async function getHomeHero(): Promise<HeroContent> {
  "use cache";
  cacheTag("content:home");
  return homeHero;
}

export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheTag("content:home");
  return homeContent;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag("content:testimonials");
  return testimonials;
}

export async function getInfoPages(section: InfoPage["section"]): Promise<InfoPage[]> {
  "use cache";
  cacheTag("content:pages");
  return infoPages.filter((p) => p.section === section);
}

export async function getInfoPage(section: InfoPage["section"], slug: string): Promise<InfoPage | null> {
  "use cache";
  cacheTag("content:pages");
  return infoPages.find((p) => p.section === section && p.slug === slug) ?? null;
}

/** Delivery, returns and warranty terms shown on product pages. */
export async function getDeliveryInfo(): Promise<DeliveryInfo> {
  "use cache";
  cacheTag("content:delivery");
  return deliveryInfo;
}
