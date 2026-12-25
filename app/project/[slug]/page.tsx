import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyLayout from "@/components/CaseStudyLayout";
import CaseStudyStory from "@/components/CaseStudyStory";
import { archiveItems, getArchiveItem } from "@/lib/archive";

export function generateStaticParams() {
  return archiveItems.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getArchiveItem(slug);
  if (!item) return {};
  return {
    title: `${item.name} — Anusri Karmokar`,
    description: item.metaLine1,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getArchiveItem(slug);
  if (!item) notFound();

  if (item.story) {
    const next = archiveItems[(archiveItems.indexOf(item) + 1) % archiveItems.length];
    return (
      <CaseStudyStory
        item={item}
        story={item.story}
        backHref="/#archive"
        backLabel="← Archive"
        next={{ name: next.name, tag: next.tag, href: `/project/${next.slug}` }}
      />
    );
  }

  return <CaseStudyLayout item={item} backHref="/#archive" backLabel="← Archive" />;
}
