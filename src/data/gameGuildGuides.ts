export type GuideTable = {
  caption?: string;
  headers: string[];
  rows: string[][];
};

/** 足りないカード → 代用カードの例 */
export type GuideCardSwap = {
  from: string;
  to: string;
  note?: string;
};

/** カード画像＋任意ラベル（例: 3ポイント） */
export type GuideLabeledCard = {
  name: string;
  label?: string;
};

export type GuideBulletItem = {
  /** 箇条書きタイトル。例枠だけ出すときは省略可 */
  text?: string;
  /** 箇条書きタイトル直下の補足文 */
  detail?: string;
  /** 補足文の下に並べるカード名 */
  cards?: string[];
  /** 例枠のキャプション（labeledCards と併用） */
  exampleCaption?: string;
  /** 例枠で見せるカード（任意で下にラベル） */
  labeledCards?: GuideLabeledCard[];
  swaps?: GuideCardSwap[];
  links?: { href: string; label: string }[];
};

export type GuideSubSection = {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  bulletItems?: GuideBulletItem[];
  table?: GuideTable;
  links?: { href: string; label: string }[];
};

export type GuideUsageRankItem = {
  rank: number;
  name: string;
  tier: string;
  href: string;
  image: string;
};

export type GuideUsageRanking = {
  title: string;
  items: GuideUsageRankItem[];
};

export type GuideSection = {
  heading: string;
  /** h2直前のラベル（例: 最初にやること） */
  badge?: string;
  paragraphs?: string[];
  bullets?: string[];
  bulletItems?: GuideBulletItem[];
  usageRanking?: GuideUsageRanking;
  /** デッキTier表（SS〜C）をこの見出し下に表示 */
  showDeckTierRanking?: boolean;
  table?: GuideTable;
  subsections?: GuideSubSection[];
  /** subsections 冒頭の番号付き要約を出さない */
  hideStepSummary?: boolean;
  links?: { href: string; label: string }[];
};

export type GuideArticle = {
  slug: string;
  seoTitle: string;
  title: string;
  description: string;
  updatedAt: string;
  thumbnail: string;
  lead?: string;
  /** 冒頭の番号付き要約（回し方記事と同じ見た目） */
  summarySteps?: string[];
  toc: { href: string; label: string }[];
  sections: (GuideSection & { id: string })[];
};

/** ロングテール向けガイド記事（独自解説） */
export const gameGuildGuides: GuideArticle[] = [
  {
    slug: "tier-ranking",
    seoTitle:
      "【ポケポケ】最強デッキ Tierランキング【最新環境】｜SS〜Cのおすすめ",
    title: "ポケポケ最強デッキ Tierランキング【最新環境】",
    description:
      "ポケポケ最新環境の最強デッキTierランキング。使用率・勝率・対面傾向を踏まえたSS〜C表と、各デッキ記事への導線をまとめました。",
    updatedAt: "2026-12-09",
    thumbnail: "/images/decks/sazandora.webp",
    lead:
      "使用率・勝率・対面傾向を踏まえたポケポケ最新環境の最強デッキTierです。サムネイルから各デッキのレシピ・評価記事へ移動できます。",
    toc: [
      { href: "#tier-table", label: "Tierランキング表" },
      { href: "#how-to-use", label: "Tier表の見方" },
      { href: "#related", label: "関連のおすすめ" },
    ],
    sections: [
      {
        id: "tier-table",
        heading: "Tierランキング表",
        paragraphs: [
          "現行環境で優先して触りたいデッキから順に並べています。まずはSS・S帯から立ち回りを覚えると、ランクマッチの勝率を上げやすいです。",
        ],
        showDeckTierRanking: true,
      },
      {
        id: "how-to-use",
        heading: "Tier表の見方",
        bullets: [
          "SS：使用率・勝率ともに高く、環境の基準点になるデッキ",
          "S：十分強いが、対面や事故率でSSより振れやすいデッキ",
          "A以下：特定のメタや好み向き。完成度や相性を見て採用する",
        ],
      },
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket/guides/rank-cant-win",
            label: "勝率を上げる手順",
          },
          {
            href: "/pokemon-tcg-pocket/guides/lose-points",
            label: "負けやすいポイント5選",
          },
          {
            href: "/pokemon-tcg-pocket#deck-list",
            label: "おすすめデッキレシピ一覧",
          },
        ],
      },
    ],
  },
  {
    slug: "lose-points",
    seoTitle:
      "【ポケポケ】負けやすいポイント5選｜ポイント計算と入れ替え警戒",
    title: "負けやすいポイント5選｜ポイント計算と入れ替え警戒",
    description:
      "ポケポケで負けやすいポイント5選。メガex・ex・非exのポイント計算ズレ、早出し、不利交換、ベンチ入れ替え、ベンチ晒しを解説。",
    updatedAt: "2026-12-06",
    thumbnail: "/images/decks/mega-altaria.webp",
    lead:
      "構築や事故率を直しても勝率が戻らないときは、試合中のポイント管理を見直します。倒されてよい相手・残してはいけない相手を先に決めておくと、終盤の無理打ちが減ります。",
    toc: [
      { href: "#five-points", label: "負けやすいポイント5選" },
      { href: "#point-calc", label: "ポイントの計算ズレ" },
      { href: "#mega-early", label: "メガexの早出し" },
      { href: "#bad-ex-trade", label: "不利なex交換" },
      { href: "#switch-care", label: "ベンチ入れ替えへの無警戒" },
      { href: "#bench-risk", label: "ベンチ晒しによる失点" },
      { href: "#related", label: "関連のおすすめ" },
    ],
    sections: [
      {
        id: "five-points",
        heading: "負けやすいポイント5選",
        hideStepSummary: true,
        paragraphs: [
          "ポケポケは倒したポケモンの種類で取られるポイントが変わります。打点やテンポだけを見て場に出すと、終盤で想定より早く負けが決まります。次の5つを押さえて立ち回りを見直しましょう。",
        ],
        subsections: [
          {
            id: "point-calc",
            heading: "ポイントの計算ズレ",
            paragraphs: [
              "メガexを倒されると3ポイント、exは2ポイント、非exは1ポイント取られます。どのポケモンなら倒されてよいのか、何体までなら許せるのかを考えて立ち回ることが必要です。",
            ],
            bulletItems: [
              {
                labeledCards: [
                  { name: "メガチルタリスex", label: "3ポイント" },
                  { name: "フーパex", label: "2ポイント" },
                  { name: "サザンドラ", label: "1ポイント" },
                ],
              },
            ],
          },
          {
            id: "mega-early",
            heading: "メガexの早出し",
            paragraphs: [
              "メガexは火力や耐久が高くても、倒されると一気に3ポイント失います。盤面やサポートが整う前に出すと、相手の入れ替えや狙撃で試合が終わりやすくなります。",
            ],
            bulletItems: [
              {
                exampleCaption: "狙撃をしてくるポケモンの例",
                labeledCards: [
                  { name: "フーパex" },
                  { name: "ゲッコウガ" },
                  { name: "パオジアンex" },
                  { name: "ジラーチ" },
                ],
              },
            ],
          },
          {
            id: "bad-ex-trade",
            heading: "不利なex交換",
            paragraphs: [
              "先に非exで1ポイントを取り、相手のエースを引きずり出してから倒す流れがあると、ポイント計算が安定します。全部をex交換で取りにいくと、こちらも大きく失点しやすくなります。自分から入れ替えて仕留めるときも、次の対面で返り討ちに遭わないかを同時に見ます。",
            ],
          },
          {
            id: "switch-care",
            heading: "ベンチ入れ替えへの無警戒",
            paragraphs: [
              "ナツメやアカギなど、バトルポケモンとベンチポケモンを入れ替えるカードは多くあります。バトル場だけ見て安全でも、入れ替え1枚で弱点や低HPのベンチが表に出ます。入れ替えられても負けないよう、警戒しながら戦うことが必要です。",
            ],
            bulletItems: [
              {
                text: "入れ替えカードの例",
                exampleCaption: "入れ替えカードの例",
                labeledCards: [
                  { name: "ナツメ" },
                  { name: "アカギ" },
                  { name: "むしよけスプレー" },
                  { name: "グリーンの挑発" },
                ],
              },
            ],
          },
          {
            id: "bench-risk",
            heading: "ベンチ晒しによる失点",
            paragraphs: [
              "育成中のメガexや、エネルギーを載せたままの低HPポケモンは入れ替えの標的になりやすいです。ベンチに置く前に「今呼ばれたら何ポイント失うか」を一度計算します。残す駒と隠す駒を分けて考えると、終盤の急な失点が減ります。",
            ],
          },
        ],
      },
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket/guides/rank-cant-win",
            label: "勝率を上げる手順｜ランクマッチで勝てない時の見直し方",
          },
        ],
      },
    ],
  },
  {
    slug: "rank-cant-win",
    seoTitle:
      "【ポケポケ】勝率を上げる手順｜ランクマッチで勝てない時の見直し方",
    title: "勝率を上げる手順｜ランクマッチで勝てない時の見直し方",
    description:
      "ポケポケのランクマッチで勝てないときは、強いデッキ・負けやすいポイント・事故率の見直しに加え、カード不足でも勝つ方法と使用率の高いデッキへの対策を解説。",
    updatedAt: "2026-12-06",
    thumbnail: "/images/decks/sazandora.webp",
    toc: [
      { href: "#check", label: "最初にやること" },
      { href: "#strong-deck", label: "強いデッキを使う" },
      { href: "#lose-points", label: "負けやすいポイントを把握する" },
      { href: "#low-brick", label: "事故率を下げる" },
      { href: "#few-cards", label: "カード不足でも勝つには" },
      {
        href: "#high-usage-counter",
        label: "使用率の高いデッキの対策デッキを使う",
      },
    ],
    sections: [
      {
        id: "check",
        heading: "最初にやること",
        subsections: [
          {
            id: "strong-deck",
            heading: "強いデッキを使う",
            bulletItems: [
              {
                text: "環境上位のデッキに乗り換える",
                detail:
                  "カード不足より先に、環境で勝っている構築に乗れているかを見ます。こだわり軸のまま連敗しているなら、Tier上位の完成度が高いデッキへ切り替えるのが最短です。",
                links: [
                  {
                    href: "/pokemon-tcg-pocket/guides/tier-ranking",
                    label: "最強デッキ Tierランキング",
                  },
                ],
              },
              {
                text: "迷ったらメガチルタリスexかダークライデッキから入る",
                detail:
                  "まずは安定していて勝率の高いデッキから立ち回りを覚えます。2色以上のエネルギーが必要なデッキは事故りやすいので、1色エネルギーのデッキに慣れてからにしましょう。",
                links: [
                  {
                    href: "/pokemon-tcg-pocket/decks/mega-altaria",
                    label: "メガチルタリスexデッキ",
                  },
                  {
                    href: "/pokemon-tcg-pocket/decks/darkrai-smega",
                    label: "ダークライデッキ",
                  },
                ],
              },
            ],
          },
          {
            id: "lose-points",
            heading: "負けやすいポイントを把握する",
            bulletItems: [
              {
                text: "ポイントの計算ズレ",
                detail:
                  "メガexを倒されると3ポイント、exは2ポイント、非exは1ポイント取られます。どのポケモンなら倒されてよいのか、何体までなら許せるのかを考えて立ち回ることが必要です。",
                labeledCards: [
                  { name: "メガチルタリスex", label: "3ポイント" },
                  { name: "フーパex", label: "2ポイント" },
                  { name: "サザンドラ", label: "1ポイント" },
                ],
              },
              {
                text: "ベンチとの入れ替えに警戒する",
                detail:
                  "ナツメやアカギなど、バトルポケモンとベンチポケモンを入れ替えるカードは多くあります。入れ替えられても負けないよう、警戒しながら戦うことが必要です。",
                exampleCaption: "入れ替えカードの例",
                labeledCards: [
                  { name: "ナツメ" },
                  { name: "アカギ" },
                  { name: "むしよけスプレー" },
                  { name: "グリーンの挑発" },
                ],
              },
            ],
          },
          {
            id: "low-brick",
            heading: "事故率を下げる",
            bulletItems: [
              {
                text: "たね・サーチ・進化の欠けを埋める",
                detail:
                  "20枚構築では、初手のたね・モンスターボール・進化札のどれかが欠けるだけで手が止まりやすいです。「動けない負け」が続くなら、まずモンスターボールと博士の研究を2枚ずつ確保し、たねが1種類だけで場に出せない試合が多いならサブたねを足しましょう。ふしぎなアメ頼みの2進化軸なら、アメが来なくても殴れるサブアタッカーも用意することが必要です。",
              },
              {
                text: "博士とモンボの順番を使い分ける",
                detail:
                  "モンスターボールはたねを山札から持ってくるグッズ、博士の研究は山札を2枚引くサポートです。たね以外が欲しいときは、先にモンスターボールで山札を圧縮してから博士の研究を使うと引きやすくなります。",
              },
            ],
          },
        ],
      },
      {
        id: "few-cards",
        heading: "カード不足でも勝つには",
        paragraphs: [
          "手持ちが揃っていないときは、揃っていないカードの代用カードを使うことも有効です。役割が近い札で穴を埋めれば、完成していない強いデッキを有効活用することができます。",
        ],
        bulletItems: [
          {
            text: "アタッカーが欠けているときは、同タイプの仮軸で組む",
            detail:
              "主力アタッカーが揃うまでは、同じエネルギーで動けるポケモンを仮の軸にして試合を進めます。",
            exampleCaption: "同じ悪エネルギーで仮軸にする",
            swaps: [
              {
                from: "サザンドラ",
                to: "ゾロアークex",
              },
            ],
          },
          {
            text: "回復札が足りないときは、役割の近い札で代用する",
            detail:
              "リーリエが揃わないときは、同じく回復できる札で穴を埋めます。回復量や対象は変わるので、デッキの勝ち筋に合うかを見て選びましょう。",
            exampleCaption: "回復手段を近い札で埋める",
            swaps: [
              {
                from: "リーリエ",
                to: "当たりつきアイス",
              },
            ],
          },
        ],
      },
      {
        id: "high-usage-counter",
        heading: "使用率の高いデッキの対策デッキを使う",
        usageRanking: {
          title: "使用率 TOP3",
          items: [
            {
              rank: 1,
              name: "メガチルタリスex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/mega-altaria/counter",
              image: "/images/decks/mega-altaria.webp",
            },
            {
              rank: 2,
              name: "フーパex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/hoopa-ex/counter",
              image: "/images/decks/hoopa-ex.webp",
            },
            {
              rank: 3,
              name: "サザンドラ",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/sazandora/counter",
              image: "/images/decks/sazandora.webp",
            },
          ],
        },
        bulletItems: [
          {
            text: "よく当たる相手の対策デッキを1つ用意する",
            detail:
              "使用率の高いデッキにさえ勝てれば、カード不足でも勝率は戻りやすいです。直近でよく当たる相手を1つ決めて、その対策デッキだけ用意します。完成度の高い対策構築は、対策専用記事から選びましょう。",
          },
          {
            text: "対策札を入れすぎない",
            detail:
              "対策札を入れすぎると他のデッキに対する勝率は落ちます。程よく対策しましょう。",
          },
        ],
        table: {
          headers: ["よく当たる相手", "対策の方向性"],
          rows: [
            ["メガチルタリスex", "ベンチ狙撃・速攻"],
            ["フーパex", "初動潰し・ポイント計算"],
            ["サザンドラ", "グッズロックや展開阻害"],
          ],
        },
      },
    ],
  },
];

export const guideSlugList = gameGuildGuides.map((g) => g.slug);

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return gameGuildGuides.find((g) => g.slug === slug);
}
