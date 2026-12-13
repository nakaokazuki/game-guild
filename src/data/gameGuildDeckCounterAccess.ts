import { deckCounterByTargetSlug } from "./gameGuildDeckCounters";
import { getDeckBySlug, type GameGuildDeck } from "./gameGuildDecks";
import type { DeckCounterGuide } from "./gameGuildDeckCounterTypes";

export type DeckCounterPageData = {
  target: GameGuildDeck;
  guide: DeckCounterGuide;
  recommendedDecks: {
    deck: GameGuildDeck;
    reason: string;
    tips: string[];
  }[];
};

export const counterTargetSlugList = Object.keys(deckCounterByTargetSlug);

export function getCounterPageData(
  targetSlug: string,
): DeckCounterPageData | undefined {
  const target = getDeckBySlug(targetSlug);
  const guide = deckCounterByTargetSlug[targetSlug];
  if (!target || !guide) return undefined;
  if (!["SS", "S", "A"].includes(target.tier)) return undefined;

  const recommendedDecks = guide.recommended.map((r) => {
    const deck = getDeckBySlug(r.deckSlug);
    if (!deck) {
      throw new Error(
        `counter recommended deck missing: ${r.deckSlug} (for ${targetSlug})`,
      );
    }
    return { deck, reason: r.reason, tips: r.tips };
  });

  return { target, guide, recommendedDecks };
}

export function buildCounterSeoTitle(target: GameGuildDeck): string {
  return `【ポケポケ】${target.shortName}デッキの対策デッキ｜勝ち筋とおすすめ構築`;
}

export function buildCounterSummary(target: GameGuildDeck): string {
  return `ポケポケで${target.shortName}デッキに勝つための対策デッキ攻略。崩し方・おすすめ構築・立ち回りを独自解説。`;
}

/** 本文リードとは別の、SERP・OG 用 */
export function buildCounterMetaDescription(target: GameGuildDeck): string {
  return `【${target.tier}】${target.shortName}デッキの対策デッキ・勝ち筋・おすすめ構築を解説。ランクマ向けの立ち回り要点。`;
}
