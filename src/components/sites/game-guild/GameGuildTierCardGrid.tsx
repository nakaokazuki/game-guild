const TIERS = ["SS", "S", "A", "B", "C"] as const;

export type TierRank = (typeof TIERS)[number];

const TIER_NUMBER: Record<TierRank, number> = {
  SS: 1,
  S: 2,
  A: 3,
  B: 4,
  C: 5,
};

export type TierGridItem = {
  key: string;
  name: string;
  image: string;
  href?: string;
  linkAriaLabel?: string;
};

export type TierGridLayout = "deck" | "card" | "pack";

export function GameGuildTierCardGrid({
  tier,
  items,
  idPrefix = "tier",
  layout = "deck",
  columnsPerRow = 3,
  tierLabel,
}: {
  tier: TierRank;
  items: TierGridItem[];
  idPrefix?: string;
  /** deck＝デッキサムネ横長3列 / card＝カード画像縦長6列 / pack＝パック画像6列 */
  layout?: TierGridLayout;
  columnsPerRow?: 3 | 6;
  /** 指定時は Tier1 等の代わりに表示（銀海引く優先度など） */
  tierLabel?: string;
}) {
  if (items.length === 0) return null;
  const cols =
    layout === "card"
      ? 6
      : layout === "pack"
        ? 3
        : columnsPerRow === 6
          ? 6
          : 3;
  const rows: TierGridItem[][] = [];
  for (let i = 0; i < items.length; i += cols) {
    rows.push(items.slice(i, i + cols));
  }
  const headingId = `${idPrefix}-heading-${tier}`;
  const tableClass =
    layout === "card"
      ? "gg-tier-table reroll-card-6col"
      : layout === "pack"
        ? "gg-tier-table reroll-pack-3col"
        : "gg-tier-table deck-4col";
  return (
    <section
      className={`gg-tier-section gg-tier-section--${tier.toLowerCase()}`}
      aria-labelledby={headingId}
    >
      <div
        id={headingId}
        className={`gg-tier-heading gg-tier-heading--${tier.toLowerCase()}`}
      >
        <span className="gg-tier-heading__rank">{tier}</span>
        <span
          className={
            tierLabel
              ? "gg-tier-heading__label gg-tier-heading__label--desc"
              : "gg-tier-heading__label"
          }
        >
          {tierLabel ?? `Tier${TIER_NUMBER[tier]}`}
        </span>
      </div>
      <div className={tableClass}>
        <table>
          <tbody>
            {rows.map((row) => (
              <tr key={`${tier}-${row.map((d) => d.key).join("-")}`}>
                {row.map((item) => (
                  <td key={item.key}>
                    {layout === "card" ? (
                      <CardTierCell item={item} />
                    ) : layout === "pack" ? (
                      <PackTierCell item={item} />
                    ) : (
                      <DeckTierCell item={item} />
                    )}
                  </td>
                ))}
                {Array.from({ length: cols - row.length }).map((_, i) => (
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

function DeckTierCell({ item }: { item: TierGridItem }) {
  const thumb = <DeckThumb image={item.image} alt={item.name} />;
  return (
    <div className="gg-tier-deck">
      {item.href ? (
        <a
          href={item.href}
          className="gg-tier-deck__media"
          aria-label={item.linkAriaLabel ?? `${item.name}の詳細`}
        >
          {thumb}
        </a>
      ) : (
        <div className="gg-tier-deck__media">{thumb}</div>
      )}
    </div>
  );
}

function PackTierCell({ item }: { item: TierGridItem }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.image}
      alt={item.name}
      loading="lazy"
      className="gg-reroll-tier-pack__img"
    />
  );
  return <div className="gg-reroll-tier-pack">{img}</div>;
}

function CardTierCell({ item }: { item: TierGridItem }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={item.image}
      alt={item.name}
      loading="lazy"
      className="gg-reroll-tier-card__img"
    />
  );
  return (
    <div className="gg-reroll-tier-card">
      {item.href ? (
        <a
          href={item.href}
          className="gg-reroll-tier-card__link"
          aria-label={item.linkAriaLabel ?? `${item.name}の詳細`}
        >
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  );
}

function DeckThumb({ image, alt }: { image: string; alt: string }) {
  return (
    <div style={{ width: "100%" }} className="gg-media">
      <div className="gg-img-wrap gg-thumb" style={{ paddingBottom: "53%" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}

export const TIER_RANKS = TIERS;

export function groupTierItems<T extends { tier: TierRank }>(
  entries: T[],
): Record<TierRank, T[]> {
  const out = Object.fromEntries(
    TIERS.map((t) => [t, [] as T[]]),
  ) as Record<TierRank, T[]>;
  for (const e of entries) {
    out[e.tier].push(e);
  }
  return out;
}