import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildGuideArticle } from "@/components/sites/game-guild/GameGuildGuideArticle";
import { getGuideBySlug, guideSlugList } from "@/data/gameGuildGuides";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guideSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "ポケポケ攻略ガイド" };
  return {
    title: guide.seoTitle,
    description: guide.description,
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <GameGuildShell pankuzuTitle={guide.title}>
      <GameGuildGuideArticle guide={guide} />
    </GameGuildShell>
  );
}
