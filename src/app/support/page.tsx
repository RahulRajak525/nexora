import type { Metadata } from "next";
import { InfoIndex } from "@/components/content/info-index";
import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { getInfoPages } from "@/services/content";

export const metadata: Metadata = pageMetadata({
  title: "Help centre",
  description: "Shipping, returns, warranty and how to reach us.",
  path: "/support",
});

export default async function SupportPage() {
  const topics = await getInfoPages("support");
  return (
    <InfoIndex
      title="Help centre"
      description="Answers about delivery, returns and warranty, and a direct line to our team."
      pages={topics}
      base="/support"
      actions={
        <Button variant="accent" href={`mailto:${siteConfig.supportEmail}`} arrow="up-right">
          Email support
        </Button>
      }
    />
  );
}
