import type { SiteNavigation } from "@/types";

export const navigation: SiteNavigation = {
  primary: [
    {
      label: "Shop",
      href: "/shop",
      groups: [
        {
          label: "Devices",
          links: [
            { label: "Smartphones", href: "/shop/smartphones", icon: "smartphone" },
            { label: "Laptops", href: "/shop/laptops", icon: "laptop" },
            { label: "Wearables", href: "/shop/wearables", icon: "wearable" },
            { label: "Cameras", href: "/shop/cameras", icon: "camera" },
          ],
        },
        {
          label: "Sound and home",
          links: [
            { label: "Audio", href: "/shop/audio", icon: "audio" },
            { label: "Smart home", href: "/shop/smart-home", icon: "smart-home" },
            { label: "Gaming", href: "/shop/gaming", icon: "gaming" },
            { label: "Accessories", href: "/shop/accessories", icon: "accessories" },
          ],
        },
      ],
      feature: {
        title: "Pulse 7 is here",
        description: "Seven years of updates, from the first day.",
        href: "/products/pulse-7-smartphone",
      },
    },
    { label: "New arrivals", href: "/shop?sort=newest", icon: "new" },
    { label: "Deals", href: "/deals", icon: "deals" },
    { label: "Support", href: "/support", icon: "support" },
  ],
  utility: [
    { label: "Search", href: "/search", icon: "search" },
    { label: "Wishlist", href: "/wishlist", icon: "wishlist" },
    { label: "Account", href: "/account", icon: "account" },
    { label: "Cart", href: "/cart", icon: "cart" },
  ],
  footer: [
    {
      label: "Shop",
      links: [
        { label: "All products", href: "/shop" },
        { label: "New arrivals", href: "/shop?sort=newest" },
        { label: "Deals", href: "/deals" },
        { label: "Gift cards", href: "/gift-cards" },
      ],
    },
    {
      label: "Support",
      links: [
        { label: "Help center", href: "/support" },
        { label: "Shipping", href: "/support/shipping" },
        { label: "Returns", href: "/support/returns" },
        { label: "Warranty", href: "/support/warranty" },
      ],
    },
    {
      label: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Stores", href: "/stores" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  legal: [
    { label: "Privacy", href: "/legal/privacy" },
    { label: "Terms", href: "/legal/terms" },
    { label: "Cookies", href: "/legal/cookies" },
  ],
  social: [
    { platform: "instagram", href: "https://instagram.com", label: "NEXORA on Instagram" },
    { platform: "x", href: "https://x.com", label: "NEXORA on X" },
    { platform: "youtube", href: "https://youtube.com", label: "NEXORA on YouTube" },
    { platform: "linkedin", href: "https://linkedin.com", label: "NEXORA on LinkedIn" },
  ],
};
