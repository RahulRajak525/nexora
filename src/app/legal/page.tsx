import type { Metadata } from "next";
import { InfoIndex } from "@/components/content/info-index";
import { pageMetadata } from "@/lib/metadata";
import { getInfoPages } from "@/services/content";

export const metadata: Metadata = pageMetadata({
  title: "Policies",
  description: "Privacy, terms of sale and cookies for the NEXORA store.",
  path: "/legal",
});

export default async function PoliciesPage() {
  const policies = await getInfoPages("legal");
  return (
    <InfoIndex
      title="Policies"
      description="How we handle your data, the terms you buy under, and the cookies we use. Placeholder wording until legal review."
      pages={policies}
      base="/legal"
    />
  );
}
