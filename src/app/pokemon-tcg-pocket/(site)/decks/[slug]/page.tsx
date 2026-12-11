import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildDeckArticle } from "@/components/sites/game-guild/GameGuildDeckArticle";
import { deckSlugList, getDeckBySlug } from "@/data/gameGuildDecks";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return deckSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  if (!deck) return { title: withPokepokeTitlePrefix("デッキ攻略") };
  return {
    title: withPokepokeTitlePrefix(deck.seoTitle),
    description: deck.summary,
  };
}

export default async function DeckPage({ params }: PageProps) {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  if (!deck) notFound();

  return (
    <GameGuildShell pankuzuTitle={deck.name}>
      <GameGuildDeckArticle deck={deck} />
    </GameGuildShell>
  );
}
