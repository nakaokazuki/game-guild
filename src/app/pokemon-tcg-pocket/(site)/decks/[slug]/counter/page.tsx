import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildCounterArticle } from "@/components/sites/game-guild/GameGuildCounterArticle";
import {
  buildCounterSeoTitle,
  buildCounterSummary,
  counterTargetSlugList,
  getCounterPageData,
} from "@/data/gameGuildDeckCounterAccess";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return counterTargetSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCounterPageData(slug);
  if (!data) return { title: withPokepokeTitlePrefix("対策デッキ") };
  return {
    title: withPokepokeTitlePrefix(buildCounterSeoTitle(data.target)),
    description: buildCounterSummary(data.target),
  };
}

export default async function DeckCounterPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getCounterPageData(slug);
  if (!data) notFound();

  return (
    <GameGuildShell pankuzuTitle={`${data.target.shortName}の対策デッキ`}>
      <GameGuildCounterArticle data={data} />
    </GameGuildShell>
  );
}
