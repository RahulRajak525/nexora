import type { SiteNavigation } from "@/types";

export const navigation: SiteNavigation = {
  primary: [
    { label: "Home", href: "/" },
    {
      label: "Products",
      href: "/products",
      megaMenu: {
        kind: "products",
        collections: [
          {
            label: "All products",
            href: "/products",
            description: "The full NEXORA catalog",
            icon: "grid",
          },
          {
            label: "New arrivals",
            href: "/products?sort=newest",
            description: "Released in the last few months",
            icon: "new",
          },
          {
            label: "Bestsellers",
            href: "/products?badge=bestseller",
            description: "What other shoppers choose most",
            icon: "star",
          },
          {
            label: "On sale",
            href: "/products?badge=sale",
            description: "Current price drops",
            icon: "deals",
          },
        ],
        featuredProductSlugs: ["aura-pro-headphones", "vector-14-laptop"],
        spotlight: {
          title: "Pulse 7 is here",
          description: "A 6.3-inch flagship with seven years of updates from the first day.",
          href: "/products/pulse-7-smartphone",
          cta: "Discover Pulse 7",
        },
      },
    },
    {
      label: "Categories",
      href: "/categories",
      megaMenu: {
        kind: "categories",
        footerLink: { label: "Browse all categories", href: "/categories" },
      },
    },
    { label: "Brands", href: "/brands" },
    { label: "About us", href: "/about" },
  ],
  cta: { label: "Explore products", href: "/products" },
  searchSuggestions: ["Noise cancelling", "Laptop", "Smartwatch", "Earbuds", "5K display"],
  footer: [
    {
      label: "Shop",
      links: [
        { label: "All products", href: "/products" },
        { label: "New arrivals", href: "/products?sort=newest" },
        { label: "Categories", href: "/categories" },
        { label: "Brands", href: "/brands" },
      ],
    },
    {
      label: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Contact", href: "/about#contact" },
        { label: "Wishlist", href: "/wishlist" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
  ],
  social: [
    { platform: "instagram", href: "https://instagram.com", label: "NEXORA on Instagram" },
    { platform: "x", href: "https://x.com", label: "NEXORA on X" },
    { platform: "youtube", href: "https://youtube.com", label: "NEXORA on YouTube" },
    { platform: "linkedin", href: "https://linkedin.com", label: "NEXORA on LinkedIn" },
  ],
};
