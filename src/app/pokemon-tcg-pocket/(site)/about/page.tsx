import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildLegalArticle } from "@/components/sites/game-guild/GameGuildLegalArticle";

export const metadata: Metadata = {
  title: "運営者情報｜ポケポケ攻略 Game Guild",
  description:
    "Game Guild（ポケポケ攻略）の運営者情報です。サイトの目的・権利表記・連絡先について記載しています。",
};

export default function AboutPage() {
  return (
    <GameGuildShell pankuzuTitle="運営者情報">
      <GameGuildLegalArticle
        title="運営者情報"
        updatedAt="2026-12-05"
        thumbnail="/images/decks/mega-altaria.webp"
        lead="本ページは、Game Guild（ポケポケ攻略）の運営に関する情報を公開するものです。"
        sections={[
          {
            heading: "サイト情報",
            bullets: [
              "サイト名：Game Guild（ポケポケ攻略）",
              "URL：/pokemon-tcg-pocket",
              "内容：ポケモンカードアプリ『Pokémon Trading Card Game Pocket』（ポケポケ）の攻略情報",
            ],
          },
          {
            heading: "運営者",
            bullets: [
              "運営者名：Game Guild 編集部",
              "公開責任者：サイト管理人",
              "連絡先：お問い合わせページより受付",
            ],
            paragraphs: [
              "個人情報の保護のため、住所・電話番号等の詳細は必要に応じて個別にご案内します。広告審査・権利者からの正式な照会には誠実に対応します。",
            ],
          },
          {
            heading: "サイトの目的",
            paragraphs: [
              "ポケポケのデッキレシピ・Tier・立ち回りの参考情報を、独自に整理して掲載しています。公式の発表や仕様変更により内容が古くなる場合があるため、最新情報は公式サイトもあわせてご確認ください。",
            ],
          },
          {
            heading: "権利表記",
            paragraphs: [
              "Pokémonおよび関連する名称・カード・画像等の権利は、それぞれの権利者に帰属します。当サイトは非公式のファン向け情報サイトであり、株式会社ポケモン・任天堂・Creatures・GAME FREAK・その他権利者とは一切関係ありません。",
              "当サイト独自の文章・構成・解説は、無断転載を禁止します。",
            ],
          },
          {
            heading: "免責事項",
            paragraphs: [
              "掲載情報の正確性には努めますが、完全性・有用性を保証するものではありません。当サイトの利用により生じた損害について、当サイトは責任を負いません。",
            ],
          },
        ]}
      />
    </GameGuildShell>
  );
}
