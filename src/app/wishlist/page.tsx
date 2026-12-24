import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/layout";
import { WishlistView } from "./wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <Section spacing="sm">
      <div className="flex flex-col gap-stack-md">
        <SectionHeader titleAs="h1" titleSize="display-lg" title="Wishlist" description="Products you saved for later." />
        <WishlistView />
      </div>
    </Section>
  );
}
