import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/layout";
import { WishlistView } from "./wishlist-view";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Wishlist",
  description: "Products you saved on this device.",
  path: "/wishlist",
  noIndex: true,
});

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
