import { gameGuildDecks, type GameGuildDeck } from "@/data/gameGuildDecks";
import { deckCounterByTargetSlug } from "@/data/gameGuildDeckCounters";
import { RakuTocToggle } from "@/components/sites/game-guild/RakuTocToggle";
import { GameGuildArticleHero } from "@/components/sites/game-guild/GameGuildArticleHero";

const TIERS = ["SS", "S", "A", "B", "C"] as const;

const TIER_NUMBER: Record<(typeof TIERS)[number], number> = {
  SS: 1,
  S: 2,
  A: 3,
  B: 4,
  C: 5,
};

function TierBlock({
  tier,
  decks,
}: {
  tier: (typeof TIERS)[number];
  decks: GameGuildDeck[];
}) {
  if (decks.length === 0) return null;
  const rows: GameGuildDeck[][] = [];
  for (let i = 0; i < decks.length; i += 3) {
    rows.push(decks.slice(i, i + 3));
  }
  return (
    <section
      className={`gg-tier-section gg-tier-section--${tier.toLowerCase()}`}
      aria-labelledby={`tier-heading-${tier}`}
    >
      <div
        id={`tier-heading-${tier}`}
        className={`gg-tier-heading gg-tier-heading--${tier.toLowerCase()}`}
      >
        <span className="gg-tier-heading__rank">{tier}</span>
        <span className="gg-tier-heading__label">
          Tier{TIER_NUMBER[tier]}
        </span>
      </div>
      <div className="gg-tier-table deck-4col">
        <table>
          <tbody>
            {rows.map((row) => (
              <tr key={`${tier}-${row.map((d) => d.slug).join("-")}`}>
                {row.map((deck) => {
                  const hasCounter = Boolean(
                    deckCounterByTargetSlug[deck.slug],
                  );
                  return (
                    <td key={deck.slug}>
                      <div className="gg-tier-deck">
                        <a
                          href={`/pokemon-tcg-pocket/decks/${deck.slug}`}
                          className="gg-tier-deck__media"
                          aria-label={`${deck.shortName}デッキの評価`}
                        >
                          <div style={{ width: "100%" }} className="gg-media">
                            <div
                              className="gg-img-wrap gg-thumb"
                              style={{ paddingBottom: "53%" }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={deck.image}
                                alt={deck.name}
                                loading="lazy"
                              />
                            </div>
                          </div>
                        </a>
                        <div className="gg-tier-deck__actions">
                          <a
                            className="gg-tier-deck__btn"
                            href={`/pokemon-tcg-pocket/decks/${deck.slug}`}
                          >
                            デッキ評価
                          </a>
                          {hasCounter ? (
                            <a
                              className="gg-tier-deck__btn gg-tier-deck__btn--counter"
                              href={`/pokemon-tcg-pocket/decks/${deck.slug}/counter`}
                            >
                              対策デッキ
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </td>
                  );
                })}
                {Array.from({ length: 3 - row.length }).map((_, i) => (
                  <td key={`empty-${i}`} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** 本流TOP：実在するデッキ記事だけを掲載 */
export function GameGuildMainColumn() {
  return (
    <>
      <div className="contents">
        <div className="gg-col-main">
          <div className="gg-panel gg-theme">
            <GameGuildArticleHero
              title="ポケポケ攻略｜最強デッキ・ランクマ・パックおすすめ【最新】"
              thumbnail="/images/decks/sazandora.svg"
              updatedAt="2026-12-05"
            />

            <div
              className="gg-article gg-theme"
              id="pc-top-gg-article"
            >
              <div id="gg-article-body" className="is-pc">
                <p className="sub-info">
                  ポケポケ（ポケモンカードアプリ）の最新攻略サイトです。最強デッキのTier（SS〜C）、ランクマのおすすめ構築、各デッキのレシピ・評価・対策までまとめて確認できます。
                </p>

                <nav
                  id="toc_container"
                  role="navigation"
                  aria-label="目次"
                  className="gg-toc no_bullets toc_title_center"
                >
                  <p className="toc_title">
                    コンテンツ{" "}
                    <span className="toc_toggle toc_toggle_brackets">
                      <span className="toc_brackets">[</span>
                      <a href="#toc_container">非表示</a>
                      <span className="toc_brackets">]</span>
                    </span>
                  </p>
                  <ol className="toc_list">
                    <li>
                      <a href="#strong-cards">
                        ポケポケ最強デッキ Tierランキング
                      </a>
                    </li>
                    <li>
                      <a href="#deck-list">
                        ポケポケおすすめデッキレシピ一覧
                      </a>
                    </li>
                    <li>
                      <a href="/pokemon-tcg-pocket/guides/rank-cant-win">
                        勝率を上げる手順
                      </a>
                    </li>
                    <li>
                      <a href="/pokemon-tcg-pocket/guides/lose-points">
                        負けやすいポイント
                      </a>
                    </li>
                  </ol>
                </nav>

                <h2 id="guide">
                  <span>ポケポケ最新攻略の見方</span>
                </h2>
                <h3 id="strong-cards">
                  ポケポケ最強デッキ Tierランキング【最新環境】
                </h3>
                <p>
                  使用率・勝率・対面傾向を踏まえたポケポケ最新環境の最強デッキTierです。「デッキ評価」「対策デッキ」ボタンから各記事へ移動できます。
                </p>
                {TIERS.map((tier) => (
                  <TierBlock
                    key={tier}
                    tier={tier}
                    decks={gameGuildDecks.filter((d) => d.tier === tier)}
                  />
                ))}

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
      <RakuTocToggle />
    </>
  );
}
