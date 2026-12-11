import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildLegalArticle } from "@/components/sites/game-guild/GameGuildLegalArticle";
import { SITE_CONTACT_EMAIL } from "@/lib/siteContact";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

export const metadata: Metadata = {
  title: withPokepokeTitlePrefix("プライバシーポリシー｜Game Guild"),
  description:
    "Game Guild（ポケポケ攻略）のプライバシーポリシーです。取得する情報、利用目的、Google AdSense・Cookieについて記載しています。",
};

export default function PrivacyPage() {
  return (
    <GameGuildShell pankuzuTitle="プライバシーポリシー">
      <GameGuildLegalArticle
        title="プライバシーポリシー"
        updatedAt="2026-12-09"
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
              "広告配信のため、Google 等の第三者が Cookie 等を用いて取得する利用状況（匿名または仮名化された情報を含む）",
            ],
          },
          {
            heading: "利用目的",
            bullets: [
              "お問い合わせへの回答・連絡",
              "サイトの改善、不正利用の防止、セキュリティ確保",
              "広告の配信・表示回数の計測・不正防止",
              "法令に基づく対応",
            ],
          },
          {
            heading: "Google AdSense（広告）について",
            paragraphs: [
              "当サイトでは、第三者配信の広告サービス「Google AdSense」を利用する場合があります。Google および広告配信事業者は、ユーザーの興味に応じた広告を表示するため、当サイトや他サイトへの過去のアクセス情報に基づき Cookie（広告識別子等）を使用することがあります。",
              "ユーザーは、下記の Google 提供ページから、パーソナライズド広告の無効化（オプトアウト）や Cookie の設定を変更できます。ブラウザの設定で Cookie を拒否した場合、一部の機能や広告表示に制限が生じることがあります。",
            ],
            links: [
              {
                href: "https://policies.google.com/technologies/ads?hl=ja",
                label: "Google の広告に関するポリシーと規約",
              },
              {
                href: "https://www.google.com/settings/ads",
                label: "Google 広告のパーソナライズ設定（オプトアウト）",
              },
              {
                href: "https://policies.google.com/privacy?hl=ja",
                label: "Google プライバシーポリシー",
              },
            ],
          },
          {
            heading: "Cookie・その他の外部サービス",
            paragraphs: [
              "当サイトでは、アクセス解析やフォント読み込み等のために第三者のサービスを利用することがあります。これらの事業者は、各社のプライバシーポリシーに従って情報を取り扱います。",
            ],
          },
          {
            heading: "第三者提供",
            paragraphs: [
              "法令に基づく場合、または本人の同意がある場合を除き、お問い合わせで取得した個人情報を第三者に提供しません。広告配信・解析のために、Cookie 等を通じて第三者（Google 等）が情報を取得する場合は、各サービスの規約・ポリシーに従います。",
            ],
          },
          {
            heading: "お問い合わせ",
            paragraphs: [
              `本ポリシーに関するお問い合わせは、お問い合わせページ、またはメール（${SITE_CONTACT_EMAIL}）よりご連絡ください。`,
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