import type { TierRank } from "@/components/sites/game-guild/GameGuildTierCardGrid";

export type RerollTierPack = {
  id: string;
  /** 表示名（短め） */
  name: string;
  /** gameGuildRerollTierCards の pack と一致させる */
  cardPackLabel: string;
  tier: TierRank;
  image: string;
};

const packImage = (file: string): string => `/images/packs/${file}.webp`;

/** ゲームウィズ（2026年12月）のパックおすすめ度 SS〜A をベースに格付け */
const rerollTierPackDefs: RerollTierPack[] = [
  {
    id: "b3-hadou",
    name: "波動ビート",
    cardPackLabel: "波動ビート",
    tier: "SS",
    image: packImage("b3-hadou"),
  },
  {
    id: "b1-gyarados",
    name: "メガギャラドス",
    cardPackLabel: "メガギャラドス",
    tier: "SS",
    image: packImage("b1-gyarados"),
  },
  {
    id: "a4a-water",
    name: "未知なる水域",
    cardPackLabel: "未知なる水域",
    tier: "SS",
    image: packImage("a4a-water"),
  },
  {
    id: "b4-sky",
    name: "天空の支配者",
    cardPackLabel: "天空の支配者",
    tier: "S",
    image: packImage("b4-sky"),
  },
  {
    id: "c1-mewtwo",
    name: "DFメガミュウツーX",
    cardPackLabel: "デュアルフュージョンメガミュウツーX",
    tier: "S",
    image: packImage("c1-mewtwo"),
  },
  {
    id: "b2a-paldea",
    name: "パルデアワンダー",
    cardPackLabel: "パルデアワンダー",
    tier: "S",
    image: packImage("b2a-paldea"),
  },
  {
    id: "c1-pikachu",
    name: "DFピカチュウ",
    cardPackLabel: "デュアルフュージョンピカチュウ",
    tier: "A",
    image: packImage("c1-pikachu"),
  },
  {
    id: "b3b-miracle",
    name: "ミラクルデイズ",
    cardPackLabel: "ミラクルデイズ",
    tier: "A",
    image: packImage("b3b-miracle"),
  },
  {
    id: "b1-altaria",
    name: "メガチルタリス",
    cardPackLabel: "メガチルタリス",
    tier: "A",
    image: packImage("b1-altaria"),
  },
];

export const rerollTierPacks = rerollTierPackDefs;