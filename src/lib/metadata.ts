import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ImageAsset } from "@/types";

/** Default share card, used wherever a page has no image of its own. */
export const defaultShareImage = {
  url: "/og/nexora.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}: ${siteConfig.tagline}`,
};

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path for the canonical URL and og:url, e.g. "/products". */
  path: string;
  image?: ImageAsset;
  /** Keep out of search results (personal or internal pages). */
  noIndex?: boolean;
}

/**
 * Title, description, canonical URL and complete Open Graph / Twitter
 * cards for a page. Child `openGraph` objects replace the parent's, so
 * every page states the full card, image included.
 */
export function pageMetadata({ title, description, path, image, noIndex }: PageMetadataInput): Metadata {
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [defaultShareImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale.replace("-", "_"),
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description, images: images.map((i) => i.url) },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Absolute URL for structured data and the sitemap. */
export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();
