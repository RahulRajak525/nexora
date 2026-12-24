import type { Metadata } from "next";
import { HeroSection } from "@/components/hero";
import {
  BrandStory,
  FeaturedCategories,
  FeaturedCollection,
  NewsletterSection,
  PromoBanner,
  Testimonials,
  TrendingProducts,
  WhyChooseUs,
} from "@/components/home";
import { siteConfig } from "@/config/site";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";

const homeTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  ...pageMetadata({ title: siteConfig.name, description: siteConfig.description, path: "/" }),
  title: { absolute: homeTitle },
};

/** Organization and site search for search engines. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/og/nexora.jpg"),
    email: siteConfig.supportEmail,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: absoluteUrl("/products?q={search_term_string}") },
      "query-input": "required name=search_term_string",
    },
  },
];

/**
 * Homepage rhythm: dark hero, light mosaic, muted tabs, dark inset banner,
 * muted editorial, light statement, dark story, light reviews, muted signup.
 */
export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <PromoBanner />
      <FeaturedCollection />
      <WhyChooseUs />
      <BrandStory />
      <Testimonials />
      <NewsletterSection />
    </>
  );
}
