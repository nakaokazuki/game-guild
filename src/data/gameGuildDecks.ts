import { truncateMetaDescription } from "@/lib/metaDescription";
import { gameGuildDecksExtra } from "./gameGuildDecksExtra";
import { howToPlayBySlug } from "./gameGuildDeckHowTo";
import {
  assertHybridRecipesComplete,
  hybridRecipesBySlug,
} from "./gameGuildDeckRecipes";

export type DeckCard = { name: string; count: number; note?: string };

export type KeyCardRole = {
  name: string;
  role: string;
  body: string;
};

export type HowToPlayStep = {
  title: string;
  body: string;
  /** その手順で使うカード（画像表示用） */
  cards: string[];
};

export type HowToPlay = {
  overview: string;
  steps: HowToPlayStep[];
};

export type GameGuildDeck = {
  slug: string;
  name: string;
  shortName: string;
  tier: "SS" | "S" | "A" | "B" | "C";
  energy: string;
  image: string;
  updatedAt: string;
  summary: string;
  /** 検索結果・OG用（未設定時は getDeckMetaDescription で生成） */
  metaDescription?: string;
  /** 検索向けの表示・metaタイトル */
  seoTitle: string;
  scores: {
    immediacy: number; // 即効性 1-10
    stability: number; // 安定性 1-10
    buildDifficulty: number; // 構築難度 1-10（高いほど難しい）
    toughness: number; // タフさ 1-10
    attack: number; // 攻撃性能 1-10
  };
  recipe: DeckCard[];
  keyRoles: KeyCardRole[];
  strengths: string[];
  weaknesses: string[];
  /** 回し方（独自解説） */
  howToPlay: HowToPlay;
};

type DeckDefinition = Omit<GameGuildDeck, "howToPlay">;

const UPDATED = "2026-12-08";

const gameGuildDecksBase: DeckDefinition[] = [
  {
    slug: "sazandora",
    name: "サザンドラデッキ",
    seoTitle: "【ポケポケ】サザンドラデッキのレシピと評価・対策｜最強Tierおすすめ構築",
    shortName: "サザンドラ",
    tier: "SS",
    energy: "悪",
    image: "/images/decks/sazandora.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のサザンドラデッキ攻略。レシピ・評価・対策と立ち位置の要点。特性で悪エネルギーを自己加速し、非exながら130打点を連打する現行環境の基準点。メガアブソルexで終盤を締め、モノマネ＋アカギ厚めの安定寄せ構築。",
    scores: {
      immediacy: 9,
      stability: 8,
      buildDifficulty: 8,
      toughness: 6,
      attack: 9,
    },
    recipe: [
      { name: "モノズ", count: 2 },
      { name: "サザンドラ", count: 2 },
      { name: "メガアブソルex", count: 1 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "アカギ", count: 2 },
      { name: "ハルカ", count: 1 },
      { name: "ナツメ", count: 1 },
      { name: "マーズ", count: 1 },
      { name: "当たりつきアイス", count: 1 },
      { name: "大きなマント", count: 1 },
    ],
    keyRoles: [
      {
        name: "サザンドラ",
        role: "メインアタッカー",
        body: "特性で悪エネを自己加速し、実質1エネでハイパービーム130を連打する勝ち筋の核。自傷30は当たりつきアイス等で相殺する。",
      },
      {
        name: "モノズ",
        role: "進化元・初動",
        body: "最速育成の起点。ふしぎなアメと合わせ2ターン目サザンドラを狙い、2体目準備にも使う。",
      },
      {
        name: "メガアブソルex",
        role: "サブ／締め",
        body: "トレーナーズ干渉と終盤の高打点。サザンドラで削った後のフィニッシュや不利対面の打開に使う。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "モノズからの最速進化に必須。リーシャン等のグッズロックを受けると立ち回りが大きく崩れる。",
      },
      {
        name: "当たりつきアイス",
        role: "自傷ケア",
        body: "サザンドラの特性自傷を帳消しにし、継続攻撃と2体目育成の時間を稼ぐ。",
      },
    ],
    strengths: [
      "先攻最速でハイパービーム130が狙える",
      "非exのためポイント効率が良く、1-1-1進行が取りやすい",
      "雷アタッカー増加局面で相対的に有利",
    ],
    weaknesses: [
      "特性自傷で実質HPが削れる",
      "リーシャン等のグッズロックに進化が止まる",
      "手札干渉でアメ＋本体が揃わないと動けない",
    ],
  },
  {
    slug: "mega-altaria",
    name: "メガチルタリスexデッキ",
    seoTitle: "【ポケポケ】メガチルタリスexデッキのレシピと評価｜ドラゴン軸のおすすめ構築",
    shortName: "メガチルタリスex",
    tier: "SS",
    energy: "超",
    image: "/images/decks/mega-altaria.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のメガチルタリスデッキ攻略。レシピ・評価・対策と立ち位置の要点。ベンチ3体条件で2エネ130打点。ププリン＆ダークライの序盤ねむりとチルット展開を混ぜた複合構築。",
    scores: {
      immediacy: 8,
      stability: 7,
      buildDifficulty: 7,
      toughness: 6,
      attack: 9,
    },
    recipe: [
      { name: "チルット", count: 2 },
      { name: "メガチルタリスex", count: 2 },
      { name: "ダークライ", count: 1 },
      { name: "ププリン", count: 1 },
      { name: "リーシャン", count: 1 },
      { name: "ルチア", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "アカギ", count: 1 },
      { name: "ナツメ", count: 1 },
      { name: "モンスターボール", count: 2 },
      { name: "スピーダー", count: 1 },
      { name: "トレーニングエリア", count: 1 },
      { name: "フィールドブロアー", count: 1 },
    ],
    keyRoles: [
      {
        name: "メガチルタリスex",
        role: "メインアタッカー",
        body: "ベンチ3体で2エネ130。倒されると3ポイント失うため、序盤は非exで削ってから出す。",
      },
      {
        name: "ププリン",
        role: "ねむり初動",
        body: "0エネでねむりを付与し、ダークライの追撃やチルットのうたうと噛み合わせる。",
      },
      {
        name: "ダークライ",
        role: "ねむり追撃",
        body: "ねむり状態の相手に継続ダメージ。ベンチ運用が基本で、メガチルタリスの削りを助ける。",
      },
      {
        name: "スピーダー",
        role: "入れ替え",
        body: "疲弊したププリンやダークライを退避し、メガチルタリスへ繋ぐ。",
      },
      {
        name: "ルチア",
        role: "たねサーチ",
        body: "HP50以下のたねを2枚サーチ。チルットやププリンの展開を一気に揃える。",
      },
    ],
    strengths: [
      "ベンチ条件が満たせれば序盤から高打点が出せる",
      "ねむりと展開速度で相手のテンポを二重に削れる",
      "弱点が一貫しにくく、相方の入れ替え余地が広い",
    ],
    weaknesses: [
      "メガチルタリスを倒されると3ポイント負けになりやすい",
      "ベンチを荒らされると火力と逃げが同時に崩れる",
      "ねむり無効が増えると序盤プランが弱る",
    ],
  },
  {
    slug: "darkrai-smega",
    name: "ダークライデッキ",
    seoTitle: "【ポケポケ】ダークライデッキのレシピと評価・対策｜悪エネ加速のおすすめ",
    shortName: "ダークライ",
    tier: "SS",
    energy: "悪",
    image: "/images/decks/darkrai-smega.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のダークライデッキ攻略。レシピ・評価・対策と立ち位置の要点。ププリンのねむりとダークライの追加圧に、チルット＆メガチルタリスで締めを足した複合型。ねむり無効が増えると急落しやすい。",
    scores: {
      immediacy: 9,
      stability: 6,
      buildDifficulty: 6,
      toughness: 5,
      attack: 8,
    },
    recipe: [
      { name: "ダークライ", count: 2 },
      { name: "ププリン", count: 2 },
      { name: "チルット", count: 1 },
      { name: "メガチルタリスex", count: 1 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "アカギ", count: 1 },
      { name: "ナツメ", count: 1 },
      { name: "ルチア", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "ゴツゴツメット", count: 1 },
      { name: "小さなふうせん", count: 1 },
      { name: "トレーニングエリア", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
    ],
    keyRoles: [
      {
        name: "ダークライ",
        role: "ねむり追撃",
        body: "ベンチ運用でねむり相手に継続ダメージ。ププリンやチルットのねむりとセットで使う。",
      },
      {
        name: "ププリン",
        role: "ねむり起点",
        body: "序盤のねむりでテンポを奪い、ダークライとメガチルタリスの準備時間を作る。",
      },
      {
        name: "メガチルタリスex",
        role: "フィニッシャー",
        body: "ねむりで稼いだ盤面から2エネ130で締める。3ポイント負けに注意して出すタイミングを選ぶ。",
      },
      {
        name: "モノマネむすめ",
        role: "ドロー",
        body: "手札を温存したまま回転し、ねむり札と進化札の再現性を上げる。",
      },
      {
        name: "エーフィ",
        role: "サブアタッカー",
        body: "ねむりで稼いだ盤面から追加の点数を取り、メガチルタリスの負担を減らす。",
      },
    ],
    strengths: [
      "先行からねむり＋追加ダメージで点数を取りやすい",
      "メガチルタリスで終盤の決め手を確保できる",
      "進化依存が比較的低く、初動事故が少ない",
    ],
    weaknesses: [
      "ねむり無効・解除が増えると急激に弱くなる",
      "メガチルタリスを倒されると3ポイント負けになりやすい",
      "HPが低く、高火力対面では一気に崩される",
    ],
  },
  {
    slug: "hoopa-ex",
    name: "フーパexデッキ",
    seoTitle: "【ポケポケ】フーパexデッキのレシピと評価・対策｜超タイプのおすすめ構築",
    shortName: "フーパex",
    tier: "SS",
    energy: "悪",
    image: "/images/decks/hoopa-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のフーパexデッキ攻略。レシピ・評価・対策と立ち位置の要点。フーパexのバトル場30＋ベンチ20とダークライexの追加圧で削り、アカギといんちきバリで点数化する対面デッキ。メガアブソルexで手札を崩す。",
    scores: {
      immediacy: 9,
      stability: 7,
      buildDifficulty: 7,
      toughness: 5,
      attack: 8,
    },
    recipe: [
      { name: "フーパex", count: 2 },
      { name: "メガアブソルex", count: 1 },
      { name: "ダークライex", count: 1 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "アカギ", count: 2 },
      { name: "当たりつきアイス", count: 2 },
      { name: "いんちきバリ", count: 2 },
      { name: "フィールドブロアー", count: 1 },
      { name: "むしよけスプレー", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "マーズ", count: 1 },
      { name: "モノマネむすめ", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
    ],
    keyRoles: [
      {
        name: "フーパex",
        role: "メインアタッカー",
        body: "1エネでバトル場30＋ベンチ20。ベンチ削りをアカギの対象に変える起点。",
      },
      {
        name: "ダークライex",
        role: "追加ダメージ",
        body: "特性の追加圧でいんちきバリと連携し、毎ターンの確定ラインを押し上げる。",
      },
      {
        name: "メガアブソルex",
        role: "手札干渉",
        body: "サポートをトラッシュして相手の回復・ドローを封じ、サイクル戦に持ち込む。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "ベンチに入れたダメカンをきぜつに変える必須枠。2枚採用が基本。",
      },
      {
        name: "いんちきバリ",
        role: "打点補助",
        body: "削りを60ライン等に合わせ、アカギ前の確定数を作る。",
      },
    ],
    strengths: [
      "進化待ちなしで初動から点数を作れる",
      "ベンチ狙撃と手札干渉で相手の育成を同時に崩せる",
      "対面読みが当たると一気に試合を決められる",
    ],
    weaknesses: [
      "採用ポケモンがすべてexで、倒されると失点が大きい",
      "回復でダメカンを消されるとアカギが空振りしやすい",
      "ビークイン等の長期耐久型に押し切られやすい",
    ],
  },
  {
    slug: "entei-ex",
    name: "エンテイexデッキ",
    seoTitle: "【ポケポケ】エンテイexデッキのレシピと評価｜炎アグロのおすすめ構築",
    shortName: "エンテイex",
    tier: "S",
    energy: "炎",
    image: "/images/decks/entei-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のエンテイexデッキ攻略。レシピ・評価・対策と立ち位置の要点。エンテイexの特性ドローでベンチのリザードンラインを育成しつつ、序盤から終盤まで炎で押し切るアグロ構築。",
    scores: {
      immediacy: 9,
      stability: 7,
      buildDifficulty: 7,
      toughness: 5,
      attack: 9,
    },
    recipe: [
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
    keyRoles: [
      {
        name: "エンテイex",
        role: "先行アタッカー",
        body: "序盤から殴りつつ特性ドローで手札を増やし、ベンチのリザードンラインを育てる。",
      },
      {
        name: "リザードン",
        role: "フィニッシャー",
        body: "デュアルフュージョンのリザードンで終盤の打点を確保し、エンテイのバトン先になる。",
      },
      {
        name: "フレイムパッチ",
        role: "エネ加速",
        body: "エンテイやリザードンラインへのエネ供給を早め、初動の攻撃ターンを早める。",
      },
      {
        name: "しんかのきせき",
        role: "進化加速",
        body: "ヒトカゲからの進化を安定させ、リザードン完成までの事故を減らす。",
      },
      {
        name: "グリーンの挑発",
        role: "手札干渉",
        body: "相手の手札を崩しつつ、自分の必要札を引き込むテンポ札。",
      },
    ],
    strengths: [
      "序盤からエンテイで点数を取れる",
      "リザードン接続で終盤の打点不足を補える",
      "炎弱点を突く対面では一気に押し切れる",
    ],
    weaknesses: [
      "水タイプや高耐久対面では押し切れないことがある",
      "エネルギーの供給が遅れると押し切れない",
      "ex主体でサイド交換に弱い局面がある",
    ],
  },
  {
    slug: "vespiquen-ex",
    name: "ビークインexデッキ",
    seoTitle: "【ポケポケ】ビークインexデッキのレシピと評価・対策｜草タイプおすすめ構築",
    shortName: "ビークインex",
    tier: "S",
    energy: "草",
    image: "/images/decks/vespiquen-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のビークインexデッキ攻略。レシピ・評価・対策と立ち位置の要点。ツボツボexを壁にビークインexを育成し、疲弊した草たねをトラッシュして140打点を連打する。勝率の高い狙撃メタ回答枠。",
    scores: {
      immediacy: 6,
      stability: 8,
      buildDifficulty: 7,
      toughness: 8,
      attack: 9,
    },
    recipe: [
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
    keyRoles: [
      {
        name: "ビークインex",
        role: "メインアタッカー",
        body: "草たねをトラッシュして140打点。壁役を弾に変えて押し切る。",
      },
      {
        name: "ツボツボex",
        role: "壁・弾",
        body: "序盤の壁として時間を稼ぎ、削れたらビークインのトラッシュ対象にする。",
      },
      {
        name: "あまくかおる森",
        role: "たね補充",
        body: "草たねを毎ターン補充し、トラッシュ資源と進化元を両立させる。",
      },
      {
        name: "リーフマント",
        role: "耐久補助",
        body: "草ポケモンのHPを伸ばし、ツボツボやビークインの交換比を改善する。",
      },
      {
        name: "オーガポンex（みどりのめん）",
        role: "状態異常対策",
        body: "ねむり等の妨害を防ぎ、ビークインの連打を安定させる。",
      },
    ],
    strengths: [
      "140打点連打で高HP相手も押し切れる",
      "壁を弾に変えるため、失点を抑えながら攻められる",
      "大会勝率が高く、狙撃メタへの回答として強い",
    ],
    weaknesses: [
      "炎弱点を突かれると壁が機能しにくい",
      "たね補充と進化先確保を両立できないと息切れする",
      "準備に時間がかかり、超高速アグロに負ける局面がある",
    ],
  },
  {
    slug: "dedenne-ex",
    name: "デデンネexデッキ",
    seoTitle: "【ポケポケ】デデンネexデッキのレシピと評価｜雷アグロのおすすめ構築",
    shortName: "デデンネex",
    tier: "S",
    energy: "雷",
    image: "/images/decks/dedenne-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のデデンネexデッキ攻略。レシピ・評価・対策と立ち位置の要点。場のどうぐ枚数で打点が伸びるデデンネexを軸に、イエッサンexで回復しながら押し切る。使用率は中位だが勝率は高い。",
    scores: {
      immediacy: 8,
      stability: 7,
      buildDifficulty: 7,
      toughness: 6,
      attack: 9,
    },
    recipe: [
      { name: "デデンネex", count: 2 },
      { name: "イエッサンex", count: 2 },
      { name: "オドリドリ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "小さなふうせん", count: 2 },
      { name: "しんかのきせき", count: 2 },
      { name: "大きなマント", count: 1 },
      { name: "まもりのポンチョ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "エレキジェネレーター", count: 1 },
    ],
    keyRoles: [
      {
        name: "デデンネex",
        role: "メインアタッカー",
        body: "場のどうぐ1枚につき40ダメージ。どうぐを4枚乗せて最大160を狙う。",
      },
      {
        name: "イエッサンex",
        role: "回復・耐久",
        body: "特性でバトル場を毎ターン20回復。打ち合いの交換比を稼ぐ。",
      },
      {
        name: "リーシャン",
        role: "展開阻害",
        body: "グッズロックで進化軸を止め、デデンネが出せない対面の壁にもなる。",
      },
      {
        name: "まもりのポンチョ",
        role: "どうぐ・耐久",
        body: "打点条件を満たしつつ、被ダメを抑えて入れ替えを楽にする。",
      },
      {
        name: "しんかのきせき",
        role: "どうぐ・耐久",
        body: "受けるダメージを減らし、どうぐ枚数にもカウントされる。",
      },
    ],
    strengths: [
      "どうぐが揃えば160打点で一気に決められる",
      "イエッサン回復で粘り強く戦える",
      "勝率が高く、過疎でも刺さる対面が多い",
    ],
    weaknesses: [
      "フィールドブロアー等でどうぐを剥がされると打点が落ちる",
      "デデンネ自体のHPが低くワンパンされやすい",
      "どうぐが揃わないと火力不足になりやすい",
    ],
  },
  {
    slug: "baxcalibur-suicune",
    name: "セグレイブ&スイクンexデッキ",
    seoTitle: "【ポケポケ】セグレイブ＆スイクンexデッキのレシピと評価｜水軸おすすめ構築",
    shortName: "セグ&スイクン",
    tier: "S",
    energy: "水",
    image: "/images/decks/baxcalibur-suicune.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のセグ&スイクンデッキ攻略。レシピ・評価・対策と立ち位置の要点。セグレイブをエンジンにスイクンexで締める水デッキ。大会シェアが直近上昇しており、役割分担が明確なのが強み。",
    scores: {
      immediacy: 7,
      stability: 8,
      buildDifficulty: 7,
      toughness: 7,
      attack: 8,
    },
    recipe: [
      { name: "タッツー", count: 2 },
      { name: "セグレイブ", count: 2 },
      { name: "スイクンex", count: 2 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "スピーダー", count: 1 },
    ],
    keyRoles: [
      {
        name: "スイクンex",
        role: "フィニッシャー",
        body: "リソースを集中して点数を取り切る終盤の核。",
      },
      {
        name: "セグレイブ",
        role: "エンジン",
        body: "エネルギー加速と盤面作りでスイクンの起動を支える。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "セビエからセグレイブへの最短進化。ロック対策が重要。",
      },
      {
        name: "ポケモンセンターのお姉さん",
        role: "回復",
        body: "エースを残し、エンジン完成後の手数を伸ばす。",
      },
      {
        name: "パオジアンex",
        role: "サブ・狙撃",
        body: "スイクン以外の勝ち筋として、ベンチ狙撃で点数を稼ぐ。",
      },
    ],
    strengths: [
      "エンジンとフィニッシャーの役割が明確で立ち回りやすい",
      "大会シェア上昇中で実戦データが豊富",
      "水弱点を突く対面で強く出られる",
    ],
    weaknesses: [
      "進化ロックでエンジンが止まる",
      "雷対面では弱点を突かれやすい",
      "準備が遅れると高速アグロに負ける",
    ],
  },
  {
    slug: "magnezone-guren",
    name: "ジバコイルデッキ",
    seoTitle: "【ポケポケ】ジバコイルデッキのレシピと評価・対策｜雷タイプのおすすめ構築",
    shortName: "ジバコイル",
    tier: "S",
    energy: "鋼",
    image: "/images/decks/magnezone-guren.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のジバコイルデッキ攻略。レシピ・評価・対策と立ち位置の要点。ジバコイルの高耐久と打点で詰ませる鋼デッキ。ミライドンex同梱で加速と追加圧を足す型が安定。大ダメージ特化ではない。",
    scores: {
      immediacy: 6,
      stability: 9,
      buildDifficulty: 6,
      toughness: 9,
      attack: 7,
    },
    recipe: [
      { name: "コイル", count: 2 },
      { name: "レアコイル", count: 1 },
      { name: "ジバコイル", count: 2 },
      { name: "ミライドンex", count: 1 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "ゴツゴツメット", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "リーリエ", count: 1 },
    ],
    keyRoles: [
      {
        name: "ジバコイル",
        role: "メインアタッカー",
        body: "高い耐久と安定した打点で長期戦を有利にする。無理な高打点レースを避ける。",
      },
      {
        name: "ゼラオラ",
        role: "加速・追加圧",
        body: "ジバコイルの準備を早め、追加の制圧力を出す。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "コイルからジバコイルへの最短ルート。",
      },
      {
        name: "大きなマント",
        role: "耐久",
        body: "交換比を稼ぎ、詰ませ展開を維持する。",
      },
      {
        name: "ゴツゴツメット",
        role: "反射",
        body: "打ち合いでダメカンを返し、相手の確定数を崩す。",
      },
    ],
    strengths: [
      "耐久が高く、長期戦で勝ちやすい",
      "進化後の安定感があり、ミスが少ない",
      "ゼラオラ同梱で加速と勝ち筋が増える",
    ],
    weaknesses: [
      "超高速デッキに展開負けしやすい",
      "炎弱点を突かれると一気に崩れる",
      "シェア低下局面ではメタされやすい",
    ],
  },
  {
    slug: "mega-charizard-y",
    name: "メガリザードンYexデッキ",
    seoTitle: "【ポケポケ】メガリザードンYexデッキのレシピと評価｜炎メガ進化のおすすめ",
    shortName: "メガリザードンY",
    tier: "SS",
    energy: "炎",
    image: "/images/decks/mega-charizard-y.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のメガリザードンYデッキ攻略。レシピ・評価・対策と立ち位置の要点。メガリザードンYexを軸にエンテイexで準備時間を稼ぐ炎デッキ。大会シェア首位級で、ハイブリッド運用が現環境の正解に近い。",
    scores: {
      immediacy: 8,
      stability: 7,
      buildDifficulty: 7,
      toughness: 5,
      attack: 10,
    },
    recipe: [
      { name: "ヒトカゲ", count: 2 },
      { name: "メガリザードンYex", count: 2 },
      { name: "エンテイex", count: 1 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "レッド", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "フィールドブロアー", count: 1 },
    ],
    keyRoles: [
      {
        name: "メガリザードンYex",
        role: "メインアタッカー",
        body: "高打点で試合を決める核。リザード経由の進化再現性が勝敗を分ける。",
      },
      {
        name: "エンテイex",
        role: "繋ぎアタッカー",
        body: "リザードン完成までの点数稼ぎとテンポ維持を担当する。",
      },
      {
        name: "フレイムパッチ",
        role: "エネ加速",
        body: "交代後もすぐ殴れる状態を作り、フィニッシュを早める。",
      },
      {
        name: "ミツル",
        role: "サポート",
        body: "進化・手札の再現性を上げ、事故を減らす。",
      },
      {
        name: "モノマネむすめ",
        role: "ドロー",
        body: "手札を崩さずパーツを揃え、進化事故を減らす。",
      },
    ],
    strengths: [
      "大会シェアが高く、実戦で最も触れる機会が多い",
      "エンテイ同梱で準備時間を稼ぎやすい",
      "火力が高く、決まったときの決定力が高い",
    ],
    weaknesses: [
      "水対面で弱点を突かれやすい",
      "進化事故やグッズロックに弱い",
      "ex主体でサイド交換に負ける局面がある",
    ],
  },
  {
    slug: "miraidon-ex",
    name: "ミライドンexデッキ",
    seoTitle: "【ポケポケ】ミライドンexデッキのレシピと評価・対策｜雷レジェンドおすすめ構築",
    shortName: "ミライドンex",
    tier: "A",
    energy: "雷",
    image: "/images/decks/miraidon-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のミライドンexデッキ攻略。レシピ・評価・対策と立ち位置の要点。ミライドンexの加速と打点で押し切る雷デッキ。勝率は良いが使用者減でTierが揺れやすい。ゼラオラ同梱が基本。",
    scores: {
      immediacy: 8,
      stability: 6,
      buildDifficulty: 6,
      toughness: 5,
      attack: 8,
    },
    recipe: [
      { name: "ミライドンex", count: 2 },
      { name: "ゼラオラ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "レッド", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "ゴツゴツメット", count: 1 },
      { name: "フィールドブロアー", count: 1 },
      { name: "レッドカード", count: 1 },
    ],
    keyRoles: [
      {
        name: "ミライドンex",
        role: "メインアタッカー",
        body: "エネルギー加速と打点で試合を進める雷の核。",
      },
      {
        name: "リーシャン",
        role: "展開阻害",
        body: "グッズロックで相手の進化を遅らせ、ミライドンの負担を減らす。",
      },
      {
        name: "ジバコイル",
        role: "耐久・追加圧",
        body: "高耐久で盤面を支え、確定ラインを伸ばす。",
      },
      {
        name: "大きなマント",
        role: "耐久",
        body: "疲弊したアタッカーを残し、後続へ繋ぐ。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "ベンチの削りをきぜつに変える。",
      },
    ],
    strengths: [
      "加速が速く、展開が決まりやすい",
      "雷弱点を突く対面で強い",
      "勝率自体は安定しやすい",
    ],
    weaknesses: [
      "使用者が減るとTier評価が下がりやすい",
      "悪・鋼の受けに弱い局面がある",
      "ex失点が大きく、ミスが許されにくい",
    ],
  },
  {
    slug: "mega-mewtwo-x",
    name: "メガミュウツーXexデッキ",
    seoTitle: "【ポケポケ】メガミュウツーXexデッキのレシピと評価｜超メガ進化のおすすめ",
    shortName: "メガミュウツーX",
    tier: "A",
    energy: "闘",
    image: "/images/decks/mega-mewtwo-x.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のメガミュウツーXデッキ攻略。レシピ・評価・対策と立ち位置の要点。メガミュウツーXexを軸にメレシーでサポートする闘デッキ。型が固まりきる前の段階で、悪・鋼受けを意識した立ち回りが重要。",
    scores: {
      immediacy: 7,
      stability: 6,
      buildDifficulty: 8,
      toughness: 6,
      attack: 9,
    },
    recipe: [
      { name: "ミュウツー", count: 2 },
      { name: "メガミュウツーXex", count: 2 },
      { name: "メレシー", count: 2 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "レッド", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
    ],
    keyRoles: [
      {
        name: "メガミュウツーXex",
        role: "メインアタッカー",
        body: "高打点で押し切る核。準備が整ってからの表出が勝敗を分ける。",
      },
      {
        name: "キュワワー",
        role: "サポート",
        body: "盤面補助と繋ぎ。悪・鋼受けを意識した運用の軸になる。",
      },
      {
        name: "ミュウex",
        role: "サブ・育成",
        body: "ベンチでエネルギーと盤面を整え、フィニッシュを助ける。",
      },
      {
        name: "コルニ",
        role: "打点補強",
        body: "ワンパンラインを作り、高耐久を仕留める。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "削ったベンチを呼び出して試合を畳む。",
      },
    ],
    strengths: [
      "決まったときの打点が高い",
      "キュワワー同梱で補助プランが取れる",
      "特定対面では一方的に勝てる",
    ],
    weaknesses: [
      "型が未成熟で再現性にばらつきがある",
      "悪・鋼の受けに弱い",
      "進化ロックに弱い",
    ],
  },
  {
    slug: "mega-sceptile",
    name: "メガジュカインexデッキ",
    seoTitle: "【ポケポケ】メガジュカインexデッキのレシピと評価｜草メガ進化のおすすめ",
    shortName: "メガジュカイン",
    tier: "A",
    energy: "草",
    image: "/images/decks/mega-sceptile.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のメガジュカインデッキ攻略。レシピ・評価・対策と立ち位置の要点。メガジュカインexの高打点で押し切る草デッキ。対水特効枠として機能し、エンテイ増加局面では採用を控えるローテ運用向き。",
    scores: {
      immediacy: 7,
      stability: 6,
      buildDifficulty: 7,
      toughness: 5,
      attack: 9,
    },
    recipe: [
      { name: "キモリ", count: 2 },
      { name: "メガジュカインex", count: 2 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "レッド", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "リーフマント", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
    ],
    keyRoles: [
      {
        name: "メガジュカインex",
        role: "メインアタッカー",
        body: "草の高打点で水対面を特効的に潰す。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "キモリからの最速進化に必須。",
      },
      {
        name: "しあわせタマゴ",
        role: "耐久",
        body: "草ポケモンの生存ターンを延ばす。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "確定ラインを伸ばしてきぜつを取り切る。",
      },
      {
        name: "ゲッコウガ",
        role: "補助・狙撃",
        body: "削りと呼び出しでメガジュカインの負担を減らす。",
      },
    ],
    strengths: [
      "水デッキに対して強く出られる",
      "打点が高く、決まったときの決定力がある",
      "ローテ枠として刺さる週がある",
    ],
    weaknesses: [
      "炎増加局面では採用を控えたい",
      "常時Tierというよりメタ依存",
      "進化事故で機能不全になりやすい",
    ],
  },
  {
    slug: "milotic-ex",
    name: "ミロカロスexデッキ",
    seoTitle: "【ポケポケ】ミロカロスexデッキのレシピと評価・対策｜水サポート軸のおすすめ",
    shortName: "ミロカロスex",
    tier: "A",
    energy: "水",
    image: "/images/decks/milotic-ex.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のミロカロスexデッキ攻略。レシピ・評価・対策と立ち位置の要点。ミロカロスexを軸にした水デッキ。エンテイメタの裏として需要が増えやすく、単体性能だけでなくメタゲーム上のカウンター枠として機能する。",
    scores: {
      immediacy: 6,
      stability: 7,
      buildDifficulty: 6,
      toughness: 7,
      attack: 7,
    },
    recipe: [
      { name: "ヒンバス", count: 2 },
      { name: "ミロカロスex", count: 2 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "レッドカード", count: 1 },
      { name: "フィールドブロアー", count: 1 },
    ],
    keyRoles: [
      {
        name: "ミロカロスex",
        role: "メインアタッカー",
        body: "水の中核として打ち合いとメタ対面を捌く。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "ヒンバスからの最速進化に必須。",
      },
      {
        name: "ポケモンセンターのお姉さん",
        role: "回復",
        body: "耐久戦で交換比を取り戻す。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "削ったベンチを呼び出して決着を早める。",
      },
      {
        name: "スピーダー",
        role: "入れ替え",
        body: "疲弊したアタッカーを退避する。",
      },
    ],
    strengths: [
      "エンテイ増加局面でカウンターとして機能する",
      "水としての安定した打ち合いができる",
      "メタ読みが当たると勝率が伸びやすい",
    ],
    weaknesses: [
      "雷対面では弱点を突かれやすい",
      "常時強いというよりメタ依存",
      "進化事故で機能しにくい",
    ],
  },
  {
    slug: "greninja",
    name: "ゲッコウガデッキ",
    seoTitle: "【ポケポケ】ゲッコウガデッキのレシピと評価｜メガゲッコウガex入り水構築",
    metaDescription:
      "ゲッコウガとメガゲッコウガexのデッキレシピ。ゲコガシラから進化し、みずしゅりけんの削りと退却封じで点数を取る水構築。回し方と対策も解説。",
    shortName: "ゲッコウガ",
    tier: "A",
    energy: "水",
    image: "/images/decks/greninja.webp",
    updatedAt: "2026-12-14",
    summary:
      "ポケポケのゲッコウガデッキ攻略。レシピ・評価・対策と立ち位置の要点。ゲコガシラからゲッコウガとメガゲッコウガexへつなぎ、特性の削りと退却封じで点数を取る水構築。ルージュラとウッウが序盤を支え、削った相手はアカギでバトル場へ呼び出す。",
    scores: {
      immediacy: 7,
      stability: 7,
      buildDifficulty: 7,
      toughness: 7,
      attack: 8,
    },
    recipe: [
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
    keyRoles: [
      {
        name: "メガゲッコウガex",
        role: "フィニッシャー",
        body: "ゲコガシラから進化する。スプラッシュダーク100を受けたポケモンは、次の相手の番ににげられない。",
      },
      {
        name: "ゲッコウガ",
        role: "削り役",
        body: "特性みずしゅりけんで、自分の番に相手のポケモン1匹へ20ダメージ。アカギで呼び出す対象を作る。",
      },
      {
        name: "ゲコガシラ",
        role: "展開",
        body: "特性でたとこぶんしんで、手札から進化させたとき山札のゲコガシラをベンチに出す。メガゲッコウガexとゲッコウガの共通の進化元。",
      },
      {
        name: "ウッウ",
        role: "ベンチ狙撃",
        body: "はきだしショットで相手のベンチポケモン1匹に30ダメージ。特性の削りと重ねて、呼び出しやすいHPまで落とす。",
      },
      {
        name: "ルージュラ",
        role: "序盤アタッカー",
        body: "水エネルギー1個のビンタ30で、進化が揃うまでのバトル場を任せる。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "みずしゅりけんやはきだしショットで削ったベンチを呼び出し、メガゲッコウガexかゲッコウガで取り切る。",
      },
    ],
    strengths: [
      "ゲコガシラの特性で、進化元をベンチまで広げやすい",
      "みずしゅりけんとウッウのベンチ30で、アカギの的を作りやすい",
      "メガゲッコウガexが退却を止め、逃げながらの立て直しを封じる",
      "メガゲッコウガexはHP200あり、当たりつきアイスの回復も乗る",
    ],
    weaknesses: [
      "2進化が主軸で、ゲコガシラが引けないと動き出しが遅い",
      "ふしぎなアメが1枚なので、最速進化の再現は限られる",
      "雷の弱点を突かれる対面では、ケロマツラインが落ちやすい",
      "メガゲッコウガexが倒されると2ポイントを渡す",
    ],
  },
  {
    slug: "mega-rayquaza",
    name: "メガレックウザexデッキ",
    seoTitle: "【ポケポケ】メガレックウザexデッキのレシピと評価｜ドラゴンメガ進化のおすすめ",
    shortName: "メガレックウザ",
    tier: "A",
    energy: "無色",
    image: "/images/decks/mega-rayquaza.webp",
    updatedAt: UPDATED,
    summary:
      "ポケポケ最新環境のメガレックウザデッキ攻略。レシピ・評価・対策と立ち位置の要点。メガレックウザexを軸にしたデッキ。Tier下降は弱体化というより過大評価の是正で、メタが開いたときの単発枠として扱うのが合理的。",
    scores: {
      immediacy: 7,
      stability: 5,
      buildDifficulty: 7,
      toughness: 5,
      attack: 9,
    },
    recipe: [
      { name: "レックウザ", count: 2 },
      { name: "メガレックウザex", count: 2 },
      { name: "ふしぎなアメ", count: 2 },
      { name: "モンスターボール", count: 2 },
      { name: "博士の研究", count: 2 },
      { name: "モノマネむすめ", count: 2 },
      { name: "ナツメ", count: 1 },
      { name: "アカギ", count: 1 },
      { name: "レッド", count: 1 },
      { name: "リーリエ", count: 1 },
      { name: "大きなマント", count: 1 },
      { name: "スピーダー", count: 1 },
      { name: "ポケモンセンターのお姉さん", count: 1 },
      { name: "レッドカード", count: 1 },
    ],
    keyRoles: [
      {
        name: "メガレックウザex",
        role: "メインアタッカー",
        body: "高打点で試合を決める。メタが開いたときに持ち出す。",
      },
      {
        name: "ふしぎなアメ",
        role: "進化加速",
        body: "レックウザからの最速進化に必須。",
      },
      {
        name: "レッド",
        role: "打点補強",
        body: "ワンパンラインを作る。",
      },
      {
        name: "アカギ",
        role: "点数化",
        body: "削りをきぜつに変える。",
      },
      {
        name: "スピーダー",
        role: "入れ替え",
        body: "疲弊したアタッカーを退避する。",
      },
    ],
    strengths: [
      "決まったときの打点が高い",
      "メタが開いた単発枠として機能する",
      "無色運用でエネルギー事故が比較的少ない",
    ],
    weaknesses: [
      "常時Tierとしては過大評価されやすい",
      "安定性が低く、事故ると弱い",
      "対策が進むと勝ち筋が細る",
    ],
  },
];

function assertDeckContentMatchesRecipe(
  slug: string,
  recipe: DeckCard[],
  howToPlay: HowToPlay,
  keyRoles: KeyCardRole[],
) {
  const recipeNames = new Set(recipe.map((card) => card.name));
  for (const step of howToPlay.steps) {
    for (const card of step.cards) {
      if (!recipeNames.has(card)) {
        throw new Error(
          `howToPlay card "${card}" is not in recipe for deck slug: ${slug}`,
        );
      }
    }
  }
  for (const role of keyRoles) {
    if (!recipeNames.has(role.name)) {
      throw new Error(
        `keyRole "${role.name}" is not in recipe for deck slug: ${slug}`,
      );
    }
  }
}

function withHowToPlay(deck: DeckDefinition): GameGuildDeck {
  const howToPlay = howToPlayBySlug[deck.slug];
  if (!howToPlay) {
    throw new Error(`howToPlay missing for deck slug: ${deck.slug}`);
  }
  const recipe = hybridRecipesBySlug[deck.slug];
  if (!recipe) {
    throw new Error(`hybrid recipe missing for deck slug: ${deck.slug}`);
  }
  assertDeckContentMatchesRecipe(deck.slug, recipe, howToPlay, deck.keyRoles);
  return { ...deck, recipe, howToPlay };
}

/** Tier表掲載デッキ（SS〜C）＋変種を現行記事構成で統一 */
const decksBeforeAssert = [
  ...gameGuildDecksBase,
  ...gameGuildDecksExtra,
].map(withHowToPlay);

assertHybridRecipesComplete(decksBeforeAssert.map((d) => d.slug));

export const gameGuildDecks: GameGuildDeck[] = decksBeforeAssert;

export const deckSlugList = gameGuildDecks.map((d) => d.slug);

export function getDeckBySlug(slug: string): GameGuildDeck | undefined {
  return gameGuildDecks.find((d) => d.slug === slug);
}

/** 本文 `summary` とは別の、SERP・OG 用の短い説明 */
export function getDeckMetaDescription(deck: GameGuildDeck): string {
  if (deck.metaDescription?.trim()) return deck.metaDescription.trim();
  const hook = `【${deck.tier}】${deck.shortName}デッキのレシピ・評価・対策。${deck.energy}軸。`;
  return truncateMetaDescription(`${hook}${deck.summary}`);
}

const TIER_RANK: Record<GameGuildDeck["tier"], number> = {
  SS: 0,
  S: 1,
  A: 2,
  B: 3,
  C: 4,
};

/** カード名から、対応するデッキ評価記事のパスを返す */
export function getDeckEvalHrefForCard(cardName: string): string | undefined {
  const name = cardName.trim();
  if (!name) return undefined;

  type Cand = { deck: GameGuildDeck; score: number };
  const cands: Cand[] = [];

  for (const deck of gameGuildDecks) {
    const short = deck.shortName;
    const full = deck.name.replace(/デッキ$/, "");
    let score = 0;
    if (name === short || name === full) score = 100;
    else if (name.startsWith(short) || short.startsWith(name)) {
      score = 80 + Math.min(Math.min(name.length, short.length), 19);
    } else if (full.startsWith(name) || name.startsWith(full)) {
      score = 50;
    } else if (deck.keyRoles.some((k) => k.name === name)) {
      score = 40;
    }
    if (score > 0) cands.push({ deck, score });
  }

  if (cands.length === 0) return undefined;
  cands.sort(
    (a, b) =>
      b.score - a.score ||
      TIER_RANK[a.deck.tier] - TIER_RANK[b.deck.tier] ||
      a.deck.slug.localeCompare(b.deck.slug),
  );
  return `/pokemon-tcg-pocket/decks/${cands[0].deck.slug}#i-2`;
}
