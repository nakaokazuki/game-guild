/** デッキごとのレシピ採用元（1デッキ＝1サイトの掲載レシピに準拠） */
export type DeckRecipeSourceSite =
  | "game8"
  | "gamewith"
  | "appmedia"
  | "pokeraku"
  | "altema"
  | "official";

export type DeckRecipeSource = {
  site: DeckRecipeSourceSite;
  siteLabel: string;
  pageUrl: string;
  deckNameOnSource: string;
};

const GAME8 = "ゲームエイト";
const GAMEWITH = "ゲームウィズ";
const APPMEDIA = "AppMedia";
const POKERAKU = "ポケらく";
const ALTema = "アルテマ";
const OFFICIAL = "公式テーマ／レンタル";

/** slug → 参照した攻略サイト1件（全37デッキ・サイト分散） */
export const recipeSourceBySlug: Record<string, DeckRecipeSource> = {
  sazandora: {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/527018",
    deckNameOnSource: "サザンドラデッキ",
  },
  "mega-altaria": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/734808",
    deckNameOnSource: "メガチルタリスex＆ダークライ",
  },
  "darkrai-smega": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "エーフィ＆ダークライ",
  },
  "hoopa-ex": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "フーパex＆ダークライex",
  },
  "entei-ex": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/515392",
    deckNameOnSource: "エンテイexデッキ",
  },
  "vespiquen-ex": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "ビークインex＆ツボツボex",
  },
  "dedenne-ex": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/558800",
    deckNameOnSource: "デデンネexデッキ",
  },
  "baxcalibur-suicune": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "スイクンex＆セグレイブ",
  },
  "magnezone-guren": {
    site: "altema",
    siteLabel: ALTema,
    pageUrl: "https://altema.jp/poketomo/jibakoirudekki",
    deckNameOnSource: "ジバコイルデッキ（紅蓮）",
  },
  "mega-charizard-y": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガリザードンYex＆エンテイex",
  },
  "miraidon-ex": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "ミライドンex＆ジバコイル",
  },
  "mega-mewtwo-x": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガミュウツーXex＆ミュウex",
  },
  "mega-sceptile": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/781958",
    deckNameOnSource: "メガジュカインex＆ゲッコウガ",
  },
  "milotic-ex": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/558900",
    deckNameOnSource: "ミロカロスexデッキ",
  },
  greninja: {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/734808",
    deckNameOnSource: "メガチルタリスex＆ゲッコウガ",
  },
  "mega-rayquaza": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガレックウザex＆ウガツホムラ",
  },
  kanna: {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/558200",
    deckNameOnSource: "カンナデッキ",
  },
  umbreon: {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "ブラッキー＆メガアブソルex",
  },
  "mega-raichu": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/750439",
    deckNameOnSource: "エレザード＆メガライボルトex",
  },
  "mega-lucario": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガルカリオex＆サワムラー",
  },
  "giratina-df": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/679161",
    deckNameOnSource: "ギラティナex＆ハクリュー",
  },
  "mega-diancie": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "ミュウex＆メガディアンシーex",
  },
  "mega-charizard-x": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/559000",
    deckNameOnSource: "メガリザードンXexデッキ",
  },
  "charizard-genetic": {
    site: "official",
    siteLabel: OFFICIAL,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/468358",
    deckNameOnSource: "リザードンexデッキ(最強の遺伝子)",
  },
  "pikachu-df": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "ピカチュウex＆パーモット",
  },
  "mega-greninja": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/838153",
    deckNameOnSource: "メガゲッコウガex＆スイクンex",
  },
  "mega-tyranitar": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/837172",
    deckNameOnSource: "メガバンギラスex",
  },
  "ho-oh": {
    site: "pokeraku",
    siteLabel: POKERAKU,
    pageUrl: "https://pokemongo-raku.com/",
    deckNameOnSource: "ホウオウexデッキ",
  },
  "mega-skarmory": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/559300",
    deckNameOnSource: "メガエアームドexデッキ",
  },
  "giratina-sh": {
    site: "appmedia",
    siteLabel: APPMEDIA,
    pageUrl: "https://appmedia.jp/pokemon-tcg-pocket",
    deckNameOnSource: "ギラティナex＆ダークライex（シャイニング）",
  },
  "bao-jian": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "セグレイブ＆パオジアン",
  },
  "mega-sharpedo": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガサメハダーex",
  },
  "mega-blaziken": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガバシャーモex＆ポワルン",
  },
  "magnezone-ex": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/558100",
    deckNameOnSource: "ジバコイルexデッキ",
  },
  mimikyu: {
    site: "altema",
    siteLabel: ALTema,
    pageUrl: "https://altema.jp/poketomo/mimikkyudekki",
    deckNameOnSource: "ミミッキュexデッキ",
  },
  "rabbit-jump": {
    site: "gamewith",
    siteLabel: GAMEWITH,
    pageUrl: "https://gamewith.jp/pokemon-tcg-pocket/586315",
    deckNameOnSource: "ラビットジャンプデッキ",
  },
  "sazandora-otoshidori": {
    site: "game8",
    siteLabel: GAME8,
    pageUrl: "https://game8.jp/pokemon-tcg-pocket/639708",
    deckNameOnSource: "メガアブソルex＆サザンドラ",
  },
};

export function getDeckRecipeSource(slug: string): DeckRecipeSource | undefined {
  return recipeSourceBySlug[slug];
}