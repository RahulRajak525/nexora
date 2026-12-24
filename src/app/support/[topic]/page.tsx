import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoArticle } from "@/components/content/info-article";
import { getInfoPage, getInfoPages } from "@/services/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return (await getInfoPages("support")).map((p) => ({ topic: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/support/[topic]">): Promise<Metadata> {
  const page = await getInfoPage("support", (await params).topic);
  return page
    ? pageMetadata({ title: page.title, description: page.summary, path: `/support/${page.slug}` })
    : { title: "Not found" };
}

export default async function SupportTopicPage({ params }: PageProps<"/support/[topic]">) {
  const { topic } = await params;
  const [page, related] = await Promise.all([getInfoPage("support", topic), getInfoPages("support")]);
  if (!page) notFound();
  return <InfoArticle page={page} related={related} />;
}
