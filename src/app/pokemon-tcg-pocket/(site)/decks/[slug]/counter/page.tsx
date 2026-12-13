import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildCounterArticle } from "@/components/sites/game-guild/GameGuildCounterArticle";
import { GameGuildArticleJsonLd } from "@/components/sites/game-guild/GameGuildArticleJsonLd";
import {
  buildCounterMetaDescription,
  buildCounterSeoTitle,
  counterTargetSlugList,
  getCounterPageData,
} from "@/data/gameGuildDeckCounterAccess";
import { buildArticleMetadata } from "@/lib/buildArticleMetadata";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return counterTargetSlugList.map((slug) => ({ slug }));
}

function counterArticleMeta(
  slug: string,
  data: NonNullable<ReturnType<typeof getCounterPageData>>,
) {
  return buildArticleMetadata({
    seoTitle: buildCounterSeoTitle(data.target),
    description: buildCounterMetaDescription(data.target),
    imagePath: data.target.image,
    canonicalPath: `/pokemon-tcg-pocket/decks/${slug}/counter`,
    updatedAt: data.target.updatedAt,
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCounterPageData(slug);
  if (!data) return { title: withPokepokeTitlePrefix("対策デッキ") };
  return counterArticleMeta(slug, data).metadata;
}

export default async function DeckCounterPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCounterPageData(slug);
  if (!data) notFound();

  const { jsonLd } = counterArticleMeta(slug, data);

  return (
    <>
      <GameGuildArticleJsonLd data={jsonLd} />
      <GameGuildShell pankuzuTitle={`${data.target.shortName}の対策デッキ`}>
        <GameGuildCounterArticle data={data} />
      </GameGuildShell>
    </>
  );
}
