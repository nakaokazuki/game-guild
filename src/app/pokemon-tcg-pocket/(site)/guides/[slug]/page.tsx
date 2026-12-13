import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildGuideArticle } from "@/components/sites/game-guild/GameGuildGuideArticle";
import { GameGuildArticleJsonLd } from "@/components/sites/game-guild/GameGuildArticleJsonLd";
import { getGuideBySlug, guideSlugList } from "@/data/gameGuildGuides";
import { buildArticleMetadata } from "@/lib/buildArticleMetadata";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guideSlugList.map((slug) => ({ slug }));
}

function guideArticleMeta(
  slug: string,
  guide: NonNullable<ReturnType<typeof getGuideBySlug>>,
) {
  return buildArticleMetadata({
    seoTitle: guide.seoTitle,
    description: guide.description,
    imagePath: guide.thumbnail,
    canonicalPath: `/pokemon-tcg-pocket/guides/${slug}`,
    updatedAt: guide.updatedAt,
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: withPokepokeTitlePrefix("攻略ガイド") };
  return guideArticleMeta(slug, guide).metadata;
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const { jsonLd } = guideArticleMeta(slug, guide);

  return (
    <>
      <GameGuildArticleJsonLd data={jsonLd} />
      <GameGuildShell pankuzuTitle={guide.title}>
        <GameGuildGuideArticle guide={guide} />
      </GameGuildShell>
    </>
  );
}
