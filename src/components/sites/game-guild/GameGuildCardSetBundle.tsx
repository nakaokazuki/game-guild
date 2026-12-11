import { getCardImage } from "@/data/cardImages";
import { GameGuildCardImage } from "./GameGuildCardImage";

type GameGuildCardSetBundleProps = {
  badge?: string;
  cards: string[];
  caption?: string;
};

/** セットで揃えるカードの見せ方（ルギアex＋ぎんいろのはねなど） */
export function GameGuildCardSetBundle({
  badge,
  cards,
  caption,
}: GameGuildCardSetBundleProps) {
  if (cards.length === 0) return null;

  const ariaLabel = badge ?? caption ?? cards.join("と");

  return (
    <div className="gg-card-set-bundle" role="group" aria-label={ariaLabel}>
      {badge ? <p className="gg-card-set-bundle__badge">{badge}</p> : null}
      <div className="gg-card-set-bundle__row">
        {cards.map((name, index) => (
          <div key={name} className="gg-card-set-bundle__item">
            {index > 0 ? (
              <span className="gg-card-set-bundle__plus" aria-hidden="true">
                ＋
              </span>
            ) : null}
            <div className="gg-card-set-bundle__card">
              <GameGuildCardImage name={name} src={getCardImage(name)} />
              <span className="gg-card-set-bundle__name">{name}</span>
            </div>
          </div>
        ))}
      </div>
      {caption ? <p className="gg-card-set-bundle__caption">{caption}</p> : null}
    </div>
  );
}