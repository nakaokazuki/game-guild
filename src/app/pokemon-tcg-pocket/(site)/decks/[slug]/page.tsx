import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildDeckArticle } from "@/components/sites/game-guild/GameGuildDeckArticle";
import { GameGuildArticleJsonLd } from "@/components/sites/game-guild/GameGuildArticleJsonLd";
import {
  deckSlugList,
  getDeckBySlug,
  getDeckMetaDescription,
} from "@/data/gameGuildDecks";
import { buildArticleMetadata } from "@/lib/buildArticleMetadata";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return deckSlugList.map((slug) => ({ slug }));
}

function deckArticleMeta(slug: string, deck: NonNullable<ReturnType<typeof getDeckBySlug>>) {
  return buildArticleMetadata({
    seoTitle: deck.seoTitle,
    description: getDeckMetaDescription(deck),
    imagePath: deck.image,
    canonicalPath: `/pokemon-tcg-pocket/decks/${slug}`,
    updatedAt: deck.updatedAt,
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  if (!deck) return { title: withPokepokeTitlePrefix("デッキ攻略") };
  return deckArticleMeta(slug, deck).metadata;
}

export default async function DeckPage({ params }: PageProps) {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  if (!deck) notFound();

  const { jsonLd } = deckArticleMeta(slug, deck);

  return (
    <>
      <GameGuildArticleJsonLd data={jsonLd} />
      <GameGuildShell pankuzuTitle={deck.name}>
        <GameGuildDeckArticle deck={deck} />
      </GameGuildShell>
    </>
  );
}
