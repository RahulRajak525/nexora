import type { HeroContent } from "@/types";

export const homeHero: HeroContent = {
  announcement: {
    badge: "New",
    label: "Pulse 7 is here",
    href: "/products/pulse-7-smartphone",
  },
  headline: "Technology That Moves You Forward.",
  description:
    "Discover thoughtfully selected electronics designed to elevate your everyday life.",
  primaryCta: { label: "Explore Collection", href: "/products" },
  secondaryCta: { label: "Discover More", href: "/products/pulse-7-smartphone" },
  productSlug: "pulse-7-smartphone",
  labels: [
    {
      id: "display",
      title: "6.3-inch LTPO display",
      detail: "1–120 Hz, 2,600 nits peak",
      placement: "top-left",
      side: "front",
    },
    {
      id: "updates",
      title: "7 years of updates",
      detail: "Security and features included",
      placement: "bottom-left",
      side: "front",
      desktopOnly: true,
    },
    {
      id: "camera",
      title: "50 MP triple camera",
      detail: "Optical stabilization, f/1.7",
      placement: "top-right",
      side: "back",
      desktopOnly: true,
    },
  ],
  scrollHint: "Scroll to explore",
};
