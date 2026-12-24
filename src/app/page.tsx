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

/**
 * Homepage rhythm: dark hero, light mosaic, muted tabs, dark inset banner,
 * muted editorial, light statement, dark story, light reviews, muted signup.
 */
export default function HomePage() {
  return (
    <>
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
