import { HeroSection } from "@/components/hero";
import { CategoryShowcase, FeaturedProducts, NewArrivals } from "@/components/home";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryShowcase />
      <FeaturedProducts />
      <NewArrivals />
    </>
  );
}
