import type { Metadata } from "next";
import "@/components/sites/game-guild/styles/index.css";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

export const metadata: Metadata = {
  title: withPokepokeTitlePrefix(
    "攻略｜最強デッキ・ランクマ・パックおすすめ【最新】",
  ),
  description:
    "ポケポケ（ポケモンカードアプリ）の最新攻略。最強デッキのTier、ランクマのおすすめ構築、各デッキのレシピ・評価・対策をまとめて掲載。",
};

export default function PokemonTcgPocketSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Exo+2:wght@700;800&family=Noto+Sans+JP:wght@600;700&display=swap"
      />
      {children}
    </>
  );
}
