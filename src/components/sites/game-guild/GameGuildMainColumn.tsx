import { getHubSiteArticles } from "@/data/gameGuildArticles";
import { GameGuildArticleCard } from "@/components/sites/game-guild/GameGuildArticleCard";

/** 攻略サイト共通のポケポケキービジュアル（980×300） */
const POKEPOKE_HUB_COVER = "/images/site/pokemon-tcg-pocket-cover.png";

/** 本流TOP：サイト概要と記事カード一覧（blaze-crown TOP と同型） */
export function GameGuildMainColumn() {
  const articles = getHubSiteArticles();

  return (
    <div className="contents">
      <div className="gg-col-main">
        <div className="gg-panel gg-theme">
          <div className="gg-article gg-theme" id="pc-top-gg-article">
            <div id="gg-article-body" className="is-pc">
              <div className="gg-hub-cover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={POKEPOKE_HUB_COVER}
                  alt="ポケモンカードゲーム Pocket（ポケポケ）"
                  width={980}
                  height={300}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <p className="gg-hub-intro">
                Game Guild
                は、ポケポケ（ポケモンカードアプリ）の最強デッキ・デッキレシピ・対策デッキ・リセマラまでをまとめた攻略サイトです。
              </p>

              <ul className="gg-article-card-grid" aria-label="攻略記事一覧">
                {articles.map((article) => (
                  <li key={article.href}>
                    <GameGuildArticleCard article={article} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}