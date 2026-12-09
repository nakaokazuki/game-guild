import { gameGuildDecks, type GameGuildDeck } from "@/data/gameGuildDecks";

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
                {row.map((deck) => (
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
                    </div>
                  </td>
                ))}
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

/** SS〜C のデッキTier表（記事・TOP共通） */
export function GameGuildTierRanking() {
  return (
    <div className="gg-tier-ranking">
      {TIERS.map((tier) => (
        <TierBlock
          key={tier}
          tier={tier}
          decks={gameGuildDecks.filter((d) => d.tier === tier)}
        />
      ))}
    </div>
  );
}
