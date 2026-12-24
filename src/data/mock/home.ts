import type { HeroContent, HomeContent } from "@/types";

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

export const homeContent: HomeContent = {
  featuredCategories: {
    title: "Find your next device",
    description: "Start with a category. Every one holds a short list we have tested ourselves.",
    tiles: [
      { categorySlug: "smartphones", layout: "hero", imageSlug: "pulse-7-smartphone", tagline: "Flagships with seven years of updates" },
      { categorySlug: "laptops", layout: "wide", imageSlug: "vector-16-pro", tagline: "Quiet power for work and play" },
      { categorySlug: "headphones", layout: "square", imageSlug: "aura-pro-headphones", tagline: "Hear more, carry less" },
      { categorySlug: "smartwatches", layout: "square", imageSlug: "orbit-watch", tagline: "Ten days on a charge" },
      { categorySlug: "televisions", layout: "wide", imageSlug: "vista-oled-65", tagline: "OLED and QLED, tuned for films" },
      { categorySlug: "speakers", layout: "wide", imageSlug: "aurelle-stage-soundbar", tagline: "Room-filling sound" },
    ],
  },
  trending: {
    title: "What people are buying",
    description: "The products moving fastest this month, our best sellers, and what just arrived.",
  },
  promo: {
    badge: "Sound season",
    headline: "Quiet the world. Keep the music.",
    description: "Aura Pro and Drift Buds are up to 17% off this month, with free two-day shipping and a 30-day trial at home.",
    productSlug: "aura-pro-headphones",
    companionSlug: "drift-earbuds",
    cta: { label: "Shop Now", href: "/products/aura-pro-headphones" },
    secondaryLink: { label: "See all headphones", href: "/products?category=headphones" },
  },
  collection: {
    kicker: "New technology",
    title: "The focused desk",
    intro:
      "Three new tools for long, quiet working sessions: a workstation that stays cool, open headphones that never press, and a mouse that disappears in your hand.",
    items: [
      { productSlug: "vector-16-pro", caption: "16-core power and a 165 Hz mini-LED display, in a chassis under 2 kg." },
      { productSlug: "aura-studio", caption: "Planar drivers and velour cushions for hours of natural sound." },
      { productSlug: "vanta-glide-mouse", caption: "54 grams, optical switches, and a sensor that tracks on glass." },
    ],
    cta: { label: "Shop the collection", href: "/products?sort=newest" },
  },
  values: {
    title: "Why shop with NEXORA",
    description: "Buying technology should feel as considered as the products themselves. Here is what you can count on.",
    items: [
      {
        icon: "quality",
        title: "Quality products",
        description: "Every product spends weeks with our team before it reaches the catalogue. If it does not hold up, we do not sell it.",
        proof: "Each product tested for at least four weeks",
      },
      {
        icon: "secure",
        title: "Secure shopping",
        description: "Payments are encrypted end to end and we never store your card details. Your data stays yours.",
        proof: "256-bit TLS on every page",
      },
      {
        icon: "support",
        title: "Customer support",
        description: "Talk to people who know the products, by email or chat, seven days a week. No scripts, no queues.",
        proof: "Replies within one business day",
      },
      {
        icon: "warranty",
        title: "Warranty and assistance",
        description: "Two years of cover on everything we sell, with free repairs or replacements and help setting things up.",
        proof: "2-year warranty, 30-day returns",
      },
    ],
  },
  brandStory: [
    {
      kicker: "Our story",
      heading: "A modern destination for technology",
      body: [
        "NEXORA started with a simple idea: buying electronics should feel calm. Fewer products, chosen carefully, explained clearly.",
        "We test everything we sell and keep only what earns its place, from phones and laptops to the speakers in your living room.",
      ],
      scene: "brand-desk",
      stats: [
        { value: "8", label: "categories" },
        { value: "21", label: "tested products" },
        { value: "5", label: "trusted brands" },
      ],
    },
    {
      kicker: "How we choose",
      heading: "Built to last, not to be replaced",
      body: [
        "We favour devices with long software support, repairable designs and honest batteries. The best product is the one you keep.",
        "When something new arrives, it has to be better than what we already carry. Otherwise it waits.",
      ],
      scene: "brand-sound",
    },
  ],
  testimonials: {
    title: "What customers say",
    description: "Sample reviews written for this demo storefront. Real reviews will appear here after launch.",
  },
  newsletter: {
    title: "Hear about launches first",
    description: "One short email a month with new arrivals, early access to offers and honest buying advice.",
    consent: "We only use your email for this newsletter. Unsubscribe in one click at any time.",
  },
};
