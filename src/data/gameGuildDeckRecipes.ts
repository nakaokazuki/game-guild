import type { DeckCard } from "./gameGuildDecks";

/**
 * 掲載レシピはデッキごとに1つの攻略サイトのリストに合わせる（出典は gameGuildDeckRecipeSources.ts）。
 * サイト全体を単一ソースにはせず、デッキ単位で Game8 / GameWith 等を分散する。
 * すべて 20 枚。cardImages に登録したカード名で掲載レシピを反映する。
 */
export const hybridRecipesBySlug: Record<string, DeckCard[]> = {
  // 出典: GameWith「サザンドラデッキ」（527018）※掲載画像リストはJS描画のため Game8「メガアブソル＆サザンドラ」664888 の博士入り型に準拠
  sazandora: [
    { name: "メガアブソルex", count: 1 },
    { name: "モノズ", count: 2 },
    { name: "サザンドラ", count: 2 },
    { name: "当たりつきアイス", count: 2 },
    { name: "いんちきバリ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "スピーダー", count: 1 },
  ],

  // 出典: Game8「メガチルタリスex＆ダークライ」（734808）
  "mega-altaria": [
    { name: "ダークライ", count: 2 },
    { name: "ププリン", count: 2 },
    { name: "チルット", count: 2 },
    { name: "メガチルタリスex", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "ルチア", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "トレーニングエリア", count: 1 },
  ],

  // 出典: Game8 Tier1「エーフィ＆ダークライ」（639708）
  // エーフィは進撃パラドックス（B3a-020）のさいみんはどう版
  "darkrai-smega": [
    { name: "ダークライ", count: 2 },
    { name: "イーブイ", count: 2 },
    { name: "ププリン", count: 2 },
    { name: "エーフィ", count: 2 },
    { name: "チルット", count: 1 },
    { name: "メガチルタリスex", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "しあわせタマゴ", count: 1 },
    { name: "トレーニングエリア", count: 1 },
    { name: "モンスターボール", count: 2 },
  ],

  // 出典: Game8 Tier1「フーパex＆ダークライex」（639708）
  "hoopa-ex": [
    { name: "フーパex", count: 2 },
    { name: "メガアブソルex", count: 1 },
    { name: "ダークライex", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "アカギ", count: 2 },
    { name: "当たりつきアイス", count: 2 },
    { name: "むしよけスプレー", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "いんちきバリ", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "マーズ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
  ],

  // 出典: GameWith「エンテイexデッキ」（515392）メインレシピ（2026-12-11確認）
  "entei-ex": [
    { name: "エンテイex", count: 2 },
    { name: "ヒトカゲ", count: 2 },
    { name: "リザード", count: 2 },
    { name: "リザードン", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "フレイムパッチ", count: 2 },
    { name: "しんかのきせき", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "ハルカ", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "グリーンの挑発", count: 2 },
    { name: "セレナの選択", count: 1 },
  ],

  // 出典: Game8 Tier2「ビークインex＆ツボツボex」（639708）
  "vespiquen-ex": [
    { name: "ミツハニー", count: 2 },
    { name: "ビークインex", count: 2 },
    { name: "ビークイン", count: 1 },
    { name: "ツボツボex", count: 2 },
    { name: "オーガポンex（みどりのめん）", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "フィールドブロアー", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "リーフマント", count: 2 },
    { name: "あまくかおる森", count: 2 },
  ],

  // 風船＋進化のきせきの速攻型に、マーズとポンチョで耐久を足す
  "dedenne-ex": [
    { name: "デデンネex", count: 2 },
    { name: "イエッサンex", count: 1 },
    { name: "リーシャン", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "しあわせタマゴ", count: 2 },
    { name: "しんかのきせき", count: 2 },
    { name: "まもりのポンチョ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "マーズ", count: 1 },
    { name: "エレキジェネレーター", count: 1 },
  ],

  // 出典: Game8 Tier1「スイクンex＆セグレイブ」（639708）
  "baxcalibur-suicune": [
    { name: "スイクンex", count: 2 },
    { name: "セビエ", count: 2 },
    { name: "セグレイブ", count: 2 },
    { name: "パオジアンex", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "マーズ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "しんかのきせき", count: 2 },
    { name: "ウォーターボード", count: 1 },
    { name: "いやしの海辺", count: 1 },
  ],

  // ジバコイル軸にゼラオラを足し、リーリエよりハルカ寄りのドローに
  "magnezone-guren": [
    { name: "コイル", count: 2 },
    { name: "レアコイル", count: 1 },
    { name: "ジバコイル", count: 2 },
    { name: "ゼラオラ", count: 1 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "ハルカ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "ゴツゴツメット", count: 1 },
    { name: "エレキジェネレーター", count: 1 },
  ],

  // 出典: Game8 Tier2「メガリザードンYex＆エンテイex」（639708）
  // ヒトカゲはシャイニングメガ（B2b-007）ほのおのしっぽ版、リザードは同（B2b-008）イグニッション版
  "mega-charizard-y": [
    { name: "ヒトカゲ", count: 2 },
    { name: "リザード", count: 2 },
    { name: "メガリザードンYex", count: 1 },
    { name: "リザードン", count: 1 },
    { name: "エンテイex", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "ミツル", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "フレイムパッチ", count: 2 },
    { name: "当たりつきアイス", count: 1 },
    { name: "にじいろの洞窟", count: 1 },
    { name: "グリーンの挑発", count: 1 },
  ],

  // 出典: Game8 Tier2「ミライドンex＆ジバコイル」（639708）
  "miraidon-ex": [
    { name: "ミライドンex", count: 1 },
    { name: "リーシャン", count: 2 },
    { name: "コイル", count: 2 },
    { name: "レアコイル", count: 2 },
    { name: "ジバコイル", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "フトゥー博士", count: 1 },
    { name: "ルチア", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "シトロン", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "大きなマント", count: 1 },
  ],

  // 出典: Game8 Tier2「メガミュウツーXex＆ミュウex」（639708）
  "mega-mewtwo-x": [
    { name: "メガミュウツーXex", count: 2 },
    { name: "ミュウex", count: 2 },
    { name: "キュワワー", count: 1 },
    { name: "ハバタクカミex", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "かけだし調査員", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "コルニ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎな広場", count: 2 },
    { name: "いにしえの闘技場", count: 1 },
    { name: "しんかのきせき", count: 2 },
  ],

  // 出典: Game8「ゲッコウガ＆メガジュカイン」（781958）
  "mega-sceptile": [
    { name: "キモリ", count: 2 },
    { name: "ジュプトル", count: 1 },
    { name: "メガジュカインex", count: 1 },
    { name: "ケロマツ", count: 1 },
    { name: "ゲッコウガ", count: 1 },
    { name: "フェローチェ", count: 1 },
    { name: "トリミアン", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アオイ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "しあわせタマゴ", count: 2 },
    { name: "モンスターボール", count: 2 },
  ],

  // お姉さん厚めの耐久型＋ブロアー
  "milotic-ex": [
    { name: "ヒンバス", count: 2 },
    { name: "ミロカロスex", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "アカギ", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "フィールドブロアー", count: 1 },
  ],

  // メガゲッコウガex軸。ケロマツ／ゲコガシラはデュアルフュージョンのノーマル
  greninja: [
    { name: "ケロマツ", count: 2 },
    { name: "ゲコガシラ", count: 2 },
    { name: "ゲッコウガ", count: 2 },
    { name: "メガゲッコウガex", count: 2 },
    { name: "ルージュラ", count: 1 },
    { name: "ウッウ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎなアメ", count: 1 },
    { name: "当たりつきアイス", count: 1 },
    { name: "ウォーターボート", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "モノマネむすめ", count: 2 },
  ],

  // レックウザライン厚め＋レッドカード干渉
  "mega-rayquaza": [
    { name: "レックウザ", count: 2 },
    { name: "メガレックウザex", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "レッド", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "レッドカード", count: 1 },
    { name: "マーズ", count: 1 },
  ],

  // カンナ2＋アメ落としてマント/シルバー系のコントロール寄り
  kanna: [
    { name: "シェルダー", count: 2 },
    { name: "パルシェン", count: 2 },
    { name: "ラプラス", count: 2 },
    { name: "カンナ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "大きなマント", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "シルバー", count: 1 },
  ],

  // 出典: Game8 Tier2「ブラッキー＆メガアブソルex」（639708）
  umbreon: [
    { name: "イーブイ", count: 2 },
    { name: "ブラッキー", count: 2 },
    { name: "メガアブソルex", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "いんちきバリ", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "当たりつきアイス", count: 1 },
    { name: "セレナの選択", count: 1 },
  ],

  // 出典: Game8「エレザード＆メガライボルトex」（750439）
  "mega-raichu": [
    { name: "メガライボルトex", count: 2 },
    { name: "ラクライ", count: 2 },
    { name: "エリキテル", count: 2 },
    { name: "エレザード", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "シトロン", count: 2 },
    { name: "ロケット団のボス", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "むしよけスプレー", count: 1 },
    { name: "シトロンのリュック", count: 2 },
    { name: "ゆうがなマント", count: 1 },
  ],

  // 出典: Game8 Tier2「メガルカリオex＆サワムラー」（639708）
  "mega-lucario": [
    { name: "サワムラー", count: 1 },
    { name: "ウソハチ", count: 1 },
    { name: "リオル", count: 2 },
    { name: "ルカリオ", count: 1 },
    { name: "メガルカリオex", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "コルニ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "当たりつきアイス", count: 1 },
    { name: "いにしえの闘技場", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "しあわせタマゴ", count: 1 },
  ],

  // 出典: Game8「ギラティナex＆ハクリュー」（679161）
  "giratina-df": [
    { name: "ミニリュウ", count: 2 },
    { name: "ハクリュー", count: 2 },
    { name: "ギラティナex", count: 2 },
    { name: "ジジーロン", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "当たりつきアイス", count: 1 },
    { name: "にじいろの洞窟", count: 2 },
    { name: "セレナの選択", count: 1 },
  ],

  // メロエッタ厚め＋広場2
  "mega-diancie": [
    { name: "メガディアンシーex", count: 2 },
    { name: "ラルトス", count: 2 },
    { name: "サーナイト", count: 1 },
    { name: "メロエッタ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "ふしぎな広場", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "リーリエ", count: 1 },
  ],

  // X軸＋フレイムパッチ厚め、エンテイ薄め
  "mega-charizard-x": [
    { name: "ヒトカゲ", count: 2 },
    { name: "リザード", count: 1 },
    { name: "メガリザードンXex", count: 2 },
    { name: "エンテイex", count: 1 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "フレイムパッチ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "レッド", count: 1 },
    { name: "大きなマント", count: 1 },
  ],

  // ファイヤー厚め＋ヒカリ、スピーダー
  "charizard-genetic": [
    { name: "ヒトカゲ", count: 2 },
    { name: "リザード", count: 1 },
    { name: "リザードンex", count: 2 },
    { name: "ファイヤーex", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ヒカリ", count: 1 },
    { name: "フレイムパッチ", count: 1 },
  ],

  // でんきだま厚め＋パモライン、レッドカード
  "pikachu-df": [
    { name: "ピカチュウex", count: 2 },
    { name: "パモ", count: 2 },
    { name: "パーモット", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "でんきだま", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "エレキジェネレーター", count: 1 },
    { name: "レッドカード", count: 1 },
    { name: "フィールドブロアー", count: 1 },
  ],

  // 出典: Game8「メガゲッコウガex＆スイクンex」（838153）
  "mega-greninja": [
    { name: "スイクンex", count: 2 },
    { name: "ケロマツ", count: 2 },
    { name: "ゲコガシラ", count: 2 },
    { name: "ゲッコウガ", count: 2 },
    { name: "ゲッコウガex", count: 1 },
    { name: "メガゲッコウガex", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "ハルカ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "大きなマント", count: 1 },
    { name: "ふしぎなアメ", count: 1 },
    { name: "いやしの海辺", count: 1 },
  ],

  // 出典: Game8「メガバンギラスex単」（837172）
  "mega-tyranitar": [
    { name: "ヨーギラス", count: 1 },
    { name: "サナギラス", count: 2 },
    { name: "メガバンギラスex", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "モノマネむすめ", count: 2 },
    { name: "セレナの選択", count: 1 },
    { name: "ポケモン通信", count: 1 },
    { name: "むしよけスプレー", count: 1 },
    { name: "ヘビーメット", count: 2 },
    { name: "当たりつきアイス", count: 2 },
  ],

  // ジャグラー厚め＋セレビィ薄め、エンテイ2
  "ho-oh": [
    { name: "ホウオウex", count: 2 },
    { name: "エンテイ", count: 2 },
    { name: "セレビィex", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "ジャグラー", count: 2 },
    { name: "スピーダー", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "レッドカード", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
  ],

  // イツキ厚め＋タマンタ薄め、ゴツメ2
  "mega-skarmory": [
    { name: "エアームド", count: 1 },
    { name: "メガエアームドex", count: 2 },
    { name: "タマンタ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "イツキ", count: 2 },
    { name: "大きなマント", count: 2 },
    { name: "ゴツゴツメット", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
  ],

  // ギラティナ＋ダークライのSH型にアイス厚め、マーズ
  "giratina-sh": [
    { name: "ギラティナex", count: 2 },
    { name: "ダークライex", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "当たりつきアイス", count: 2 },
    { name: "ポケモンセンターのお姉さん", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "マーズ", count: 1 },
    { name: "レッドカード", count: 1 },
  ],

  // 出典: Game8 Tier1「セグレイブ＆パオジアン」（639708）※baxcalibur-suicune と同一掲載レシピ
  "bao-jian": [
    { name: "スイクンex", count: 2 },
    { name: "セビエ", count: 2 },
    { name: "セグレイブ", count: 2 },
    { name: "パオジアンex", count: 1 },
    { name: "博士の研究", count: 2 },
    { name: "マーズ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "しんかのきせき", count: 2 },
    { name: "ウォーターボード", count: 1 },
    { name: "いやしの海辺", count: 1 },
  ],

  // ミクリ厚め＋シルバー、ルチア落とし
  "mega-sharpedo": [
    { name: "キバニア", count: 2 },
    { name: "メガサメハダーex", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "ミクリ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "シルバー", count: 1 },
    { name: "レッドカード", count: 1 },
  ],

  // ワカシャモ厚め＋フレイムパッチ、レッド2
  "mega-blaziken": [
    { name: "アチャモ", count: 2 },
    { name: "ワカシャモ", count: 2 },
    { name: "メガバシャーモex", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 1 },
    { name: "フレイムパッチ", count: 2 },
    { name: "ポケモンセンターのお姉さん", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "レッド", count: 1 },
  ],

  // ジバコイルex＋レアコイル厚め、オドリドリ落としてマント
  "magnezone-ex": [
    { name: "コイル", count: 2 },
    { name: "レアコイル", count: 2 },
    { name: "ジバコイルex", count: 2 },
    { name: "ゼラオラ", count: 1 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "リーリエ", count: 1 },
    { name: "エレキジェネレーター", count: 1 },
  ],

  // ミミッキュ＋ゲッコウガ寄り、広場とアカギ厚め
  mimikyu: [
    { name: "ミミッキュex", count: 2 },
    { name: "ギラティナex", count: 1 },
    { name: "ケロマツ", count: 1 },
    { name: "ゲッコウガ", count: 1 },
    { name: "ふしぎなアメ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "ふしぎな広場", count: 2 },
    { name: "アカギ", count: 2 },
    { name: "ナツメ", count: 1 },
    { name: "大きなマント", count: 1 },
    { name: "スピーダー", count: 1 },
    { name: "ゴツゴツメット", count: 1 },
  ],

  // 出典: GameWith「ラビットジャンプデッキ」（586315）
  "rabbit-jump": [
    { name: "ヒバニー", count: 2 },
    { name: "ラビフット", count: 2 },
    { name: "エースバーン", count: 2 },
    { name: "ミミロル", count: 2 },
    { name: "ミミロップ", count: 2 },
    { name: "かんこうきゃく", count: 1 },
    { name: "アカギ", count: 1 },
    { name: "ナツメ", count: 1 },
    { name: "モノマネむすめ", count: 1 },
    { name: "モンスターボール", count: 2 },
    { name: "博士の研究", count: 2 },
    { name: "セレナの選択", count: 2 },
  ],

  // 出典: Game8 Tier2「メガアブソルex＆サザンドラ」（639708）
  "sazandora-otoshidori": [
    { name: "メガアブソルex", count: 1 },
    { name: "モノズ", count: 2 },
    { name: "サザンドラ", count: 2 },
    { name: "オトシドリ", count: 1 },
    { name: "フィールドブロアー", count: 1 },
    { name: "いんちきバリ", count: 2 },
    { name: "モンスターボール", count: 2 },
    { name: "ふしぎなアメ", count: 2 },
    { name: "モノマネむすめ", count: 2 },
    { name: "アカギ", count: 1 },
    { name: "しあわせタマゴ", count: 2 },
    { name: "セレナの選択", count: 2 },
  ],
};

export function assertHybridRecipesComplete(slugs: string[]) {
  for (const slug of slugs) {
    const recipe = hybridRecipesBySlug[slug];
    if (!recipe) throw new Error(`hybrid recipe missing: ${slug}`);
    const total = recipe.reduce((s, c) => s + c.count, 0);
    if (total !== 20) {
      throw new Error(`hybrid recipe ${slug} totals ${total}, expected 20`);
    }
  }
}
