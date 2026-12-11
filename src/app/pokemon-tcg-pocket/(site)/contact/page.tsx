import type { Metadata } from "next";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildArticleHero } from "@/components/sites/game-guild/GameGuildArticleHero";
import { SITE_CONTACT_EMAIL } from "@/lib/siteContact";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

export const metadata: Metadata = {
  title: withPokepokeTitlePrefix("お問い合わせ｜Game Guild"),
  description:
    "Game Guild（ポケポケ攻略）へのお問い合わせ窓口です。記事の修正依頼・権利に関するご連絡などを受け付けます。",
};

export default function ContactPage() {
  return (
    <GameGuildShell pankuzuTitle="お問い合わせ">
      <div className="gg-col-main">
        <div className="gg-panel gg-theme">
          <GameGuildArticleHero
            title="お問い合わせ"
            updatedAt="2026-12-09"
            author="Game Guild"
          />

          <div className="gg-article gg-theme" id="pc-top-gg-article">
            <div id="gg-article-body" className="is-pc">
              <p className="sub-info">
                記事の誤り、権利に関するご連絡、プライバシーに関するお問い合わせは、以下の方法でご連絡ください。
              </p>

              <h2>
                <span>連絡方法</span>
              </h2>
              <p>
                メール：
                <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>
              </p>
              <p>
                件名に「ポケポケ攻略」とご記載ください。内容を確認のうえ、数日以内に返信します（内容によりお時間をいただく場合があります）。
              </p>
              <ul>
                <li>記事の誤りの指摘・修正依頼</li>
                <li>権利侵害・掲載削除のご依頼</li>
                <li>プライバシーに関するお問い合わせ</li>
                <li>サイト運営に関する一般的なご質問</li>
              </ul>

              <h2>
                <span>送信時のお願い</span>
              </h2>
              <ul>
                <li>該当ページのURLを記載してください</li>
                <li>
                  権利に関するご連絡は、権利者であること（または代理であること）が分かる情報をご記載ください
                </li>
                <li>個人情報は必要最小限にとどめてください</li>
              </ul>

              <h2>
                <span>対応できない内容</span>
              </h2>
              <p>
                ゲーム内アカウントの復旧、課金トラブル、公式サポート相当の対応は行えません。公式サポート窓口をご利用ください。
              </p>

              <h2>
                <span>関連ページ</span>
              </h2>
              <p>
                <a href="/pokemon-tcg-pocket/privacy">プライバシーポリシー</a>
                {" / "}
                <a href="/pokemon-tcg-pocket/about">運営者情報</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </GameGuildShell>
  );
}
