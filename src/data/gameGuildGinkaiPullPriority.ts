import { getCardImage } from "@/data/cardImages";
import type { TierRank } from "@/components/sites/game-guild/GameGuildTierCardGrid";

function cardImg(name: string): string {
  return getCardImage(name) ?? "";
}

export type GinkaiPullPriorityEntry = {
  id: string;
  name: string;
  tier: TierRank;
  image: string;
};

/** 銀海の伝説・引く優先度の帯ラベル（S/A/B） */
export const ginkaiPullPriorityTierLabels: Partial<
  Record<TierRank, string>
> = {
  S: "複数のデッキで使える",
  A: "特定のデッキで必須",
  B: "特定のデッキで使える",
};

/** 銀海の伝説・引く優先度（S〜B）カード画像グリッド用 */
export const ginkaiPullPriorityCards: GinkaiPullPriorityEntry[] = [
  { id: "sunken-temple", name: "しずんだ神殿", tier: "S", image: cardImg("しずんだ神殿") },
  { id: "piplup-ex", name: "ポッチャマex", tier: "S", image: cardImg("ポッチャマex") },
  {
    id: "mega-starmie-ex",
    name: "メガスターミーex",
    tier: "S",
    image: cardImg("メガスターミーex"),
  },
  {
    id: "silver-feather",
    name: "ぎんいろのはね",
    tier: "A",
    image: cardImg("ぎんいろのはね"),
  },
  { id: "lugia-ex", name: "ルギアex", tier: "A", image: cardImg("ルギアex") },
  {
    id: "young-expeditioner",
    name: "若手調査員",
    tier: "A",
    image: cardImg("若手調査員"),
  },
  {
    id: "mega-delphox-ex",
    name: "メガマフォクシーex",
    tier: "B",
    image: cardImg("メガマフォクシーex"),
  },
  { id: "dragapult", name: "ドラパルト", tier: "B", image: cardImg("ドラパルト") },
  { id: "kingdra", name: "キングドラ", tier: "B", image: cardImg("キングドラ") },
  {
    id: "alolan-raichu",
    name: "アローラライチュウ",
    tier: "B",
    image: cardImg("アローラライチュウ"),
  },
];