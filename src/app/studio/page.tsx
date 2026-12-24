import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioLoader } from "./studio-loader";

export const metadata: Metadata = { title: "Render studio", robots: { index: false, follow: false } };

/**
 * Render studio for product images. Development only, unless a build opts in
 * with NEXORA_STUDIO=1 (used to render against `next start` when needed).
 */
export default function StudioPage() {
  if (process.env.NODE_ENV === "production" && process.env.NEXORA_STUDIO !== "1") notFound();
  return <StudioLoader />;
}
