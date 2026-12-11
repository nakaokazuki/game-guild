import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildArticlesIndex } from "@/components/sites/game-guild/GameGuildArticlesIndex";
import { getAllSiteArticles } from "@/data/gameGuildArticles";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

const total = getAllSiteArticles().length;

export const metadata: Metadata = {
  title: withPokepokeTitlePrefix(
    "記事一覧｜デッキレシピ・対策デッキまとめ｜Game Guild",
  ),
  description: `ポケポケ攻略の全記事一覧（${total}件）。デッキレシピ・対策デッキ・サイト情報へのリンクをまとめています。`,
};

export default function ArticlesPage() {
  return (
    <GameGuildShell pankuzuTitle="記事一覧">
      <GameGuildArticlesIndex />
    </GameGuildShell>
  );
}
