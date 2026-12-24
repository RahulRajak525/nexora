import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioLoader } from "./studio-loader";

export const metadata: Metadata = { title: "Render studio", robots: { index: false, follow: false } };

/** Development-only render studio for product images. Not available in production. */
export default function StudioPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StudioLoader />;
}
