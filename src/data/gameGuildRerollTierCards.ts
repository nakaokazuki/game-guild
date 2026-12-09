import type { TierRank } from "@/components/sites/game-guild/GameGuildTierCardGrid";
import { getCardImage } from "@/data/cardImages";

export type RerollTierCard = {
  id: string;
  name: string;
  tier: TierRank;
  image: string;
  href?: string;
  pack: string;
  /** 他サイト・環境データに基づく掲載理由（短く） */
  rationale: string;
};

function cardImage(name: string): string {
  const src = getCardImage(name);
  if (!src) {
    throw new Error(`card image missing for reroll tier card: ${name}`);
  }
  return src;
}

type RerollTierCardDef = Omit<RerollTierCard, "image">;

const rerollTierCardDefs: RerollTierCardDef[] = [
  {
    id: "mega-lucario-ex",
    name: "メガルカリオex",
    tier: "SS",
    pack: "波動ビート",
    href: "/pokemon-tcg-pocket/decks/mega-lucario",
    rationale:
      "波動ビートの当たりの一つ。環境上位デッキの核で代替が効きにくいとされる（ゲームウィズ）。",
  },
  {
    id: "mega-sceptile-ex",
    name: "メガジュカインex",
    tier: "SS",
    pack: "波動ビート",
    href: "/pokemon-tcg-pocket/decks/mega-sceptile",
    rationale:
      "波動ビートの当たり。草メガ進化の主軸として現環境でも採用が続く（ゲームウィズ・本サイトTier A）。",
  },
  {
    id: "zoroark-ex",
    name: "ゾロアークex",
    tier: "SS",
    pack: "波動ビート",
    rationale:
      "波動ビートの当たり。悪の速攻軸・サザンドラ未完成時の仮主軸として評価が高い（ゲームウィズ）。",
  },
  {
    id: "mega-absol-ex",
    name: "メガアブソルex",
    tier: "SS",
    pack: "メガギャラドス",
    href: "/pokemon-tcg-pocket/decks/sazandora",
    rationale:
      "メガギャラドスパックの筆頭当たり。手札干渉と悪軸のテンポ作りに優れる（ゲームウィズ）。",
  },
  {
    id: "sazandora",
    name: "サザンドラ",
    tier: "SS",
    pack: "メガギャラドス",
    href: "/pokemon-tcg-pocket/decks/sazandora",
    rationale:
      "メガギャラドスパックの★3相当でも破格の強さとされ、本サイトTier SSと一致（ゲームウィズ）。",
  },
  {
    id: "suicune-ex",
    name: "スイクンex",
    tier: "SS",
    pack: "未知なる水域",
    href: "/pokemon-tcg-pocket/decks/baxcalibur-suicune",
    rationale:
      "未知なる水域の当たり。水軸の核として現在も前線構築で使われる（ゲームウィズ）。",
  },
  {
    id: "entei-ex",
    name: "エンテイex",
    tier: "SS",
    pack: "未知なる水域",
    href: "/pokemon-tcg-pocket/decks/entei-ex",
    rationale:
      "未知なる水域の当たり。炎アグロの中心でリセマラ即戦力枠（ゲームウィズ・本サイトTier S）。",
  },
  {
    id: "hoopa-ex",
    name: "フーパex",
    tier: "S",
    pack: "天空の支配者",
    href: "/pokemon-tcg-pocket/decks/hoopa-ex",
    rationale:
      "天空の支配者の当たり。序盤から終盤まで戦えるとされ、本サイトTier SS（ゲームウィズ）。",
  },
  {
    id: "vespiquen-ex",
    name: "ビークインex",
    tier: "S",
    pack: "天空の支配者",
    href: "/pokemon-tcg-pocket/decks/vespiquen-ex",
    rationale:
      "天空の支配者の当たり。草タイプの主軸としてパック内で完結しやすい（ゲームウィズ）。",
  },
  {
    id: "giratina-ex",
    name: "ギラティナex",
    tier: "S",
    pack: "デュアルフュージョンメガミュウツーX",
    href: "/pokemon-tcg-pocket/decks/giratina-df",
    rationale:
      "DFメガミュウツーX枠の当たり。他パックカードと組み合わせて強力デッキが組める（ゲームウィズ）。",
  },
  {
    id: "mew-ex",
    name: "ミュウex",
    tier: "S",
    pack: "デュアルフュージョンメガミュウツーX",
    href: "/pokemon-tcg-pocket/decks/mega-mewtwo-x",
    rationale:
      "DFメガミュウツーX枠の当たり。無色技で多デッキに刺さる汎用exとして定評（ゲームウィズ・アルテマ）。",
  },
  {
    id: "pao-ex",
    name: "パオジアンex",
    tier: "S",
    pack: "パルデアワンダー",
    href: "/pokemon-tcg-pocket/decks/bao-jian",
    rationale:
      "パルデアワンダーの当たり。水タイプ複数デッキのベンチ狙撃要員（ゲームウィズ）。",
  },
  {
    id: "segyrev",
    name: "セグレイブ",
    tier: "S",
    pack: "パルデアワンダー",
    href: "/pokemon-tcg-pocket/decks/baxcalibur-suicune",
    rationale:
      "パルデアワンダーの当たり。水軸の加速・火力のたねとしてS評価（ゲームウィズ）。",
  },
  {
    id: "pikachu-ex",
    name: "ピカチュウex",
    tier: "A",
    pack: "デュアルフュージョンピカチュウ",
    href: "/pokemon-tcg-pocket/decks/pikachu-df",
    rationale:
      "DFピカチュウ枠の当たり。ミッションで1枚入手後、もう1枚引けば即終了しやすい（ゲームウィズ）。",
  },
  {
    id: "mega-diancie-ex",
    name: "メガディアンシーex",
    tier: "A",
    pack: "ミラクルデイズ",
    href: "/pokemon-tcg-pocket/decks/mega-diancie",
    rationale:
      "ミラクルデイズの当たり。パック内でデッキが組みやすい主力ex（ゲームウィズ）。",
  },
  {
    id: "milotic-ex",
    name: "ミロカロスex",
    tier: "A",
    pack: "ミラクルデイズ",
    href: "/pokemon-tcg-pocket/decks/milotic-ex",
    rationale:
      "ミラクルデイズの当たり。水サポート軸の壁役として評価（ゲームウィズ・本サイトTier A）。",
  },
  {
    id: "mega-altaria-ex",
    name: "メガチルタリスex",
    tier: "A",
    pack: "メガチルタリス",
    href: "/pokemon-tcg-pocket/decks/mega-altaria",
    rationale:
      "メガチルタリスパックの当たり。相性カードが多く中堅デッキがすぐ組めるが完成には他枠も必要（ゲームウィズ）。",
  },
  {
    id: "darkrai-ex-a2",
    name: "ダークライex",
    tier: "B",
    pack: "時空の激闘",
    href: "/pokemon-tcg-pocket/decks/darkrai-smega",
    rationale:
      "時空の激闘のSS当たり扱い。エネ加速ダメージは強いが、現環境はB2bダークライ軸が主流（攻略大百科・ゲームウィズ）。",
  },
  {
    id: "nassie-ex",
    name: "ナッシーex",
    tier: "B",
    pack: "最強の遺伝子（チュートリアル）",
    rationale:
      "チュートリアル・リザードンパック固定入手。初回勝率の足しになりやすいが最上位主軸ではない（ゲームウィズ）。",
  },
  {
    id: "winde-ex",
    name: "ウインディex",
    tier: "C",
    pack: "最強の遺伝子（チュートリアル）",
    rationale:
      "チュートリアル・ピカチュウパック固定。1進化アグロとして序盤向き（ゲームウィズ・アルテマ）。",
  },
];

/** 表示用画像はすべてカード画像（public/images/cards） */
export const rerollTierCards: RerollTierCard[] = rerollTierCardDefs.map(
  (def) => ({
    ...def,
    image: cardImage(def.name),
  }),
);
