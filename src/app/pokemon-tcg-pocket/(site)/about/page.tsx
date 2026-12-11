import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildLegalArticle } from "@/components/sites/game-guild/GameGuildLegalArticle";
import {
  SITE_CONTACT_EMAIL,
  SITE_HUB_URL,
} from "@/lib/siteContact";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

export const metadata: Metadata = {
  title: withPokepokeTitlePrefix("運営者情報｜Game Guild"),
  description:
    "Game Guild（ポケポケ攻略）の運営者情報です。サイトの目的・権利表記・連絡先について記載しています。",
};

export default function AboutPage() {
  return (
    <GameGuildShell pankuzuTitle="運営者情報">
      <GameGuildLegalArticle
        title="運営者情報"
        updatedAt="2026-12-09"
        lead="本ページは、Game Guild（ポケポケ攻略）の運営に関する情報を公開するものです。"
        sections={[
          {
            heading: "サイト情報",
            bullets: [
              "サイト名：Game Guild（ポケポケ攻略）",
              `URL：${SITE_HUB_URL}`,
              "内容：ポケモンカードアプリ『Pokémon Trading Card Game Pocket』（ポケポケ）の攻略情報",
            ],
          },
          {
            heading: "運営者",
            bullets: [
              "運営形態：個人による運営",
              "サイト表記名：Game Guild",
              "公開責任者：サイト運営者（本人）",
              `連絡先メール：${SITE_CONTACT_EMAIL}`,
              "連絡先ページ：/pokemon-tcg-pocket/contact",
            ],
            paragraphs: [
              "広告掲載の審査、権利者からの正式な照会、プライバシーに関するお問い合わせには、上記メールまたはお問い合わせページより対応します。住所・電話番号は、法令上の請求や正式な照会があった場合に、メールにて個別にお伝えします。",
            ],
            links: [
              {
                href: "/pokemon-tcg-pocket/contact",
                label: "お問い合わせページへ",
              },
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