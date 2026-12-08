import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildLegalArticle } from "@/components/sites/game-guild/GameGuildLegalArticle";

export const metadata: Metadata = {
  title: "プライバシーポリシー｜ポケポケ攻略 Game Guild",
  description:
    "Game Guild（ポケポケ攻略）のプライバシーポリシーです。取得する情報、利用目的、外部サービスについて記載しています。",
};

export default function PrivacyPage() {
  return (
    <GameGuildShell pankuzuTitle="プライバシーポリシー">
      <GameGuildLegalArticle
        title="プライバシーポリシー"
        updatedAt="2026-12-05"
        thumbnail="/images/decks/hoopa-ex.webp"
        lead="Game Guild（以下「当サイト」）は、ユーザーのプライバシーを尊重し、取得する情報の取り扱いについて以下のとおり定めます。"
        sections={[
          {
            heading: "取得する情報",
            paragraphs: [
              "当サイトは、サービスの提供・改善・お問い合わせ対応のために、次の情報を取得する場合があります。",
            ],
            bullets: [
              "お問い合わせ時に送信される氏名（任意）・メールアドレス・内容",
              "アクセス解析により取得する、閲覧ページ・参照元・端末・ブラウザ等の利用状況",
              "広告配信・計測に必要なCookie等の識別子（導入時）",
            ],
          },
          {
            heading: "利用目的",
            bullets: [
              "お問い合わせへの回答・連絡",
              "サイトの改善、不正利用の防止、セキュリティ確保",
              "広告配信・効果測定（導入している場合）",
              "法令に基づく対応",
            ],
          },
          {
            heading: "Cookie・外部サービス",
            paragraphs: [
              "当サイトでは、利用状況の把握や広告配信のために、第三者のサービスを利用することがあります。これらのサービスは、各事業者が定めるプライバシーポリシーに従って情報を取り扱います。",
              "ブラウザ設定によりCookieを無効にできますが、一部機能が利用できなくなる場合があります。",
            ],
          },
          {
            heading: "第三者提供",
            paragraphs: [
              "法令に基づく場合、または本人の同意がある場合を除き、取得した個人情報を第三者に提供しません。解析・広告等の外部サービス利用に伴う提供については、各サービスの規約に従います。",
            ],
          },
          {
            heading: "お問い合わせ",
            paragraphs: [
              "本ポリシーに関するお問い合わせは、お問い合わせページよりご連絡ください。",
            ],
          },
          {
            heading: "改定",
            paragraphs: [
              "本ポリシーは必要に応じて改定します。重要な変更がある場合は、当サイト上で告知します。",
            ],
          },
        ]}
      />
    </GameGuildShell>
  );
}
