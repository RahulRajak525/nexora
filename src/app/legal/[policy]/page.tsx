import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoArticle } from "@/components/content/info-article";
import { getInfoPage, getInfoPages } from "@/services/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return (await getInfoPages("legal")).map((p) => ({ policy: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal/[policy]">): Promise<Metadata> {
  const page = await getInfoPage("legal", (await params).policy);
  return page
    ? pageMetadata({ title: page.title, description: page.summary, path: `/legal/${page.slug}` })
    : { title: "Not found" };
}

export default async function PolicyPage({ params }: PageProps<"/legal/[policy]">) {
  const { policy } = await params;
  const [page, related] = await Promise.all([getInfoPage("legal", policy), getInfoPages("legal")]);
  if (!page) notFound();
  return <InfoArticle page={page} related={related} />;
}
