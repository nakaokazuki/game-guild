import { getGuideInfoSiteArticles } from "@/data/gameGuildArticles";
import { gameGuildGuides } from "@/data/gameGuildGuides";
import { GameGuildArticleCard } from "@/components/sites/game-guild/GameGuildArticleCard";
import { GameGuildTierRanking } from "@/components/sites/game-guild/GameGuildTierRanking";

/** 攻略サイト共通のポケポケキービジュアル（980×300） */
const POKEPOKE_HUB_COVER = "/images/site/pokemon-tcg-pocket-cover.png";
const GINKAI_NO_DENSETSU_BANNER =
  "/images/site/ginkai-no-densetsu.webp";

const TIER_RANKING_GUIDE =
  gameGuildGuides.find((g) => g.slug === "tier-ranking")!;

/** 本流TOP：サイト概要と記事カード一覧（blaze-crown TOP と同型） */
export function GameGuildMainColumn() {
  const articles = getGuideInfoSiteArticles();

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

              <h2 id="hub-latest">
                <span>最新情報</span>
              </h2>

              <h3 id="hub-pack-ginno-umi">
                <a href="/pokemon-tcg-pocket/guides/ginkai-no-densetsu">
                  新パック「銀海の伝説」が12月16日(水)に登場
                </a>
              </h3>

              <figure className="gg-hub-pack-news">
                <a
                  href="/pokemon-tcg-pocket/guides/ginkai-no-densetsu"
                  className="gg-hub-pack-news__link"
                  aria-label="新パック「銀海の伝説」記事へ"
                >
                <div className="gg-hub-cover gg-hub-cover--pack-news">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={GINKAI_NO_DENSETSU_BANNER}
                    alt="ポケモンカードゲーム Pocket 新パック「銀海の伝説」"
                    width={980}
                    height={551}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                </a>
                <figcaption className="gg-hub-pack-news__caption">
                  <p>
                    「銀海の伝説」は海と伝説ポケモンをテーマにした新拡張パックで、ルギアをはじめ注目のex・サポートが追加されます。
                  </p>
                  <ul className="gg-guide-links">
                    <li>
                      <a href="/pokemon-tcg-pocket/guides/ginkai-no-densetsu">
                        銀海の伝説の登場日・収録カード一覧を見る
                      </a>
                    </li>
                  </ul>
                </figcaption>
              </figure>

              <h2 id="hub-tier">
                <span>Tierランキング</span>
              </h2>

              <GameGuildTierRanking
                tiers={["SS", "S", "A"]}
                idPrefix="hub"
              />

              <ul className="gg-guide-links gg-hub-tier-ranking__more">
                <li>
                  <a
                    href={`/pokemon-tcg-pocket/guides/${TIER_RANKING_GUIDE.slug}`}
                  >
                    {TIER_RANKING_GUIDE.title}
                  </a>
                </li>
              </ul>

              <h2 id="hub-recommended">
                <span>おすすめ記事</span>
              </h2>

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