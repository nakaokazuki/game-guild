"use client";

import { getCardImage } from "@/data/cardImages";
import { GameGuildCardImage } from "./GameGuildCardImage";

export type CardSwapItem = {
  from: string;
  to: string;
  note?: string;
};

function SwapCard({
  name,
  showName = true,
  deckSlug,
}: {
  name: string;
  showName?: boolean;
  deckSlug?: string;
}) {
  const src = getCardImage(name, deckSlug);
  return (
    <div className="gg-guide-swap__card">
      <GameGuildCardImage name={name} src={src} />
      {showName ? <span className="gg-guide-swap__name">{name}</span> : null}
    </div>
  );
}

function SwapRow({
  swap,
  showNames = true,
  deckSlug,
}: {
  swap: CardSwapItem;
  showNames?: boolean;
  deckSlug?: string;
}) {
  const isKeep = swap.from === swap.to;
  return (
    <div className="gg-guide-swap">
      {isKeep ? (
        <>
          <SwapCard name={swap.from} showName={showNames} deckSlug={deckSlug} />
          <span className="gg-guide-swap__keep">残す</span>
        </>
      ) : (
        <>
          <SwapCard name={swap.from} showName={showNames} deckSlug={deckSlug} />
          <span className="gg-guide-swap__arrow" aria-hidden="true">
            →
          </span>
          <SwapCard name={swap.to} showName={showNames} deckSlug={deckSlug} />
        </>
      )}
      {swap.note ? (
        <p className="gg-guide-swap__note">
          <span className="gg-guide-swap__note-label">代用の理由</span>
          {swap.note}
        </p>
      ) : null}
    </div>
  );
}

export function GameGuildCardSwapList({
  swaps,
  label,
  exampleCaption,
  deckSlug,
}: {
  swaps: CardSwapItem[];
  label: string;
  /** 指定時は「例」枠で表示し、カード名は出さない */
  exampleCaption?: string;
  deckSlug?: string;
}) {
  if (swaps.length === 0) return null;
  const showNames = !exampleCaption;
  const list = (
    <div className="gg-guide-swaps" aria-label={label}>
      {swaps.map((swap) => (
        <SwapRow
          key={`${swap.from}-${swap.to}-${swap.note ?? ""}`}
          swap={swap}
          showNames={showNames}
          deckSlug={deckSlug}
        />
      ))}
    </div>
  );

  if (!exampleCaption) return list;

  return (
    <div className="gg-guide-point-examples" aria-label={label}>
      <p className="gg-guide-point-examples__caption">
        <span className="gg-guide-point-examples__badge">例</span>
        {exampleCaption}
      </p>
      {list}
    </div>
  );
}
