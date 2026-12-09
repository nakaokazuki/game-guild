import { gameGuildDecks } from "@/data/gameGuildDecks";
import { GameGuildArticleHero } from "@/components/sites/game-guild/GameGuildArticleHero";

/** 本流TOP：概要と記事への導線 */
export function GameGuildMainColumn() {
  return (
    <div className="contents">
      <div className="gg-col-main">
        <div className="gg-panel gg-theme">
          <GameGuildArticleHero
            title="ポケポケ攻略｜最強デッキ・ランクマ・パックおすすめ【最新】"
            updatedAt="2026-12-09"
          />

          <div className="gg-article gg-theme" id="pc-top-gg-article">
            <div id="gg-article-body" className="is-pc">
              <p className="sub-info">
                ポケポケ（ポケモンカードアプリ）の最新攻略サイトです。最強デッキのTier（SS〜C）、ランクマのおすすめ構築、各デッキのレシピ・評価・対策までまとめて確認できます。
              </p>

              <h2 id="guide">
                <span>ポケポケ最新攻略の見方</span>
              </h2>
              <h3 id="strong-cards">
                ポケポケ最強デッキ Tierランキング【最新環境】
              </h3>
              <p>
                使用率・勝率・対面傾向を踏まえたポケポケ最新環境の最強デッキTierです。詳細なTier表と各デッキへの導線は専用記事にまとめています。
              </p>
              <p>
                <a href="/pokemon-tcg-pocket/guides/tier-ranking">
                  ポケポケ最強デッキ Tierランキング【最新環境】を見る
                </a>
              </p>

              <h2 id="deck-list">
                <span>ポケポケおすすめデッキレシピ一覧</span>
              </h2>
              <div className="gg-table">
                <table>
                  <tbody>
                    <tr>
                      <th>デッキ</th>
                      <th>Tier</th>
                      <th>エネルギー</th>
                    </tr>
                    {gameGuildDecks.map((deck) => (
                      <tr key={deck.slug}>
                        <td>
                          <a href={`/pokemon-tcg-pocket/decks/${deck.slug}`}>
                            {deck.shortName}デッキのレシピと評価
                          </a>
                        </td>
                        <td>Tier {deck.tier}</td>
                        <td>{deck.energy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
