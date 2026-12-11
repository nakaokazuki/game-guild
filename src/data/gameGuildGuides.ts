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
  /** 見出し下に並べるカード名（画像は cardImages 参照） */
  cards?: string[];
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
  /** 目次用 id を付けるときは h3 見出しとして表示 */
  id?: string;
  title: string;
  /** ランキング行のリンク文言（省略時は「対策を見る」） */
  linkLabel?: string;
  items: GuideUsageRankItem[];
};

export type GuideSection = {
  heading: string;
  /** h2直前のラベル（例: 最初にやること） */
  badge?: string;
  /** subsections のカード画像グリッド表示（gallery＝パック一覧向けの大きめ表示） */
  cardGrid?: "compact" | "gallery";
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
  /** false のとき h3 に連番を付けない（環境考察など） */
  subsectionNumbered?: boolean;
  links?: { href: string; label: string }[];
  /** 見出し直下に表示するバナー画像 */
  figureImage?: { src: string; alt: string; href?: string };
  /** 見出し直下に埋め込む YouTube（videoId は watch?v= の値） */
  youtubeEmbed?: { videoId: string; title: string };
  /** ラベル＋日時などの強調表示 */
  dateHighlight?: { label: string; value: string };
  /** TOP Tier表と同じサムネイルグリッド（リセマラ当たり用） */
  rerollTierRanking?: boolean;
  /** リセマラおすすめパックTierグリッド */
  rerollPackTierRanking?: boolean;
  /** 銀海の伝説・引く優先度（S〜B）カードTierグリッド */
  ginkaiPullPriorityTierRanking?: boolean;
  /** 引く優先度Tierグリッド直前の h3 */
  pullPriorityTierHeading?: string;
  /** セットで揃えるカード（本文中段） */
  cardSetBundle?: { badge?: string; cards: string[]; caption?: string };
  /** cardSetBundle の後に続く段落 */
  paragraphsContinued?: string[];
  /** h2 直下に中央揃えで並べるカード画像 */
  headingCards?: string[];
  /** リセマラTierグリッド直後の h3 注記 */
  tierRankingFootnote?: {
    id?: string;
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  };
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
  sections: (GuideSection & { id: string })[];
};

/** ロングテール向けガイド記事（独自解説） */
export const gameGuildGuides: GuideArticle[] = [
  {
    slug: "ginkai-no-densetsu",
    seoTitle:
      "【ポケポケ】新パック「銀海の伝説」登場日・収録カード一覧【12月16日】",
    title: "新パック「銀海の伝説」登場日・収録カード一覧",
    description:
      "ポケポケ拡張パック「銀海の伝説」の登場日時・テーマ・ルギアexほか収録カードとレンタルデッキを公開情報ベースで整理。12月16日（水）10時実装。",
    updatedAt: "2026-12-09",
    thumbnail: "/images/site/ginkai-no-densetsu.webp",
    lead:
      "拡張パック「銀海の伝説」は、島や海底洞窟を巡る冒険をテーマにルギアexをはじめ新カードが多数加入する新弾です。以下は公式発表・先行公開をもとに分かっている内容をまとめた記事です（実装前のため追記・修正がある場合があります）。",
    sections: [
      {
        id: "release",
        heading: "銀海の伝説の登場日時は？",
        youtubeEmbed: {
          videoId: "1wDoVZlVVv0",
          title: "【公式】『ポケポケ』拡張パック「銀海の伝説」",
        },
        dateHighlight: {
          label: "登場日時",
          value: "12月16日(水)10:00～",
        },
      },
      {
        id: "card-list",
        heading: "収録カード一覧",
        hideStepSummary: true,
        subsectionNumbered: false,
        cardGrid: "gallery",
        paragraphs: [
          "公式の日本語予告映像で確認されている新カード22枚を、日本語版カード画像つきで種類別に掲載しています（2026年12月時点）。パックの全収録枚数や下位進化の有無は、12月16日(水)配信後に判明する見込みです。",
        ],
        subsections: [
          {
            id: "cards-mega-ex",
            heading: "メガex",
            cards: ["メガマフォクシーex", "メガスターミーex"],
          },
          {
            id: "cards-ex",
            heading: "ex",
            cards: ["ルギアex", "ポッチャマex"],
          },
          {
            id: "cards-pokemon",
            heading: "ポケモン",
            cards: [
              "ドラパルト",
              "キレイハナ",
              "アローラライチュウ",
              "キングドラ",
              "ロトム",
              "ジーランス",
              "シビビール",
              "ヒドイデ",
              "スナバァ",
              "コソクムシ",
              "コンパン",
              "ヤレユータン",
              "プルリル",
              "ヤバチャ",
            ],
          },
          {
            id: "cards-goods",
            heading: "グッズ",
            cards: ["ぎんいろのはね"],
          },
          {
            id: "cards-support",
            heading: "サポート",
            cards: ["若手調査員", "ギーマ"],
          },
          {
            id: "cards-stadium",
            heading: "スタジアム",
            cards: ["しずんだ神殿"],
          },
        ],
      },
      {
        id: "rental",
        heading: "レンタルデッキ",
        paragraphs: [
          "パック登場に合わせ、銀海の伝説関連のレンタルデッキ3種がすべてのバトルで利用できます。次の拡張パック実装時に自動で入れ替わります。",
        ],
        table: {
          headers: ["項目", "内容"],
          rows: [
            [
              "利用可能デッキ",
              "ルギアexデッキ／メガマフォクシーexデッキ／ギーマデッキ",
            ],
            ["利用期間", "2026/12/16 10:00 〜 2027/1/28 9:59"],
          ],
        },
      },
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket",
            label: "ポケポケ攻略TOP",
          },
          {
            href: "/pokemon-tcg-pocket/guides/tier-ranking",
            label: "最強デッキ Tierランキング",
          },
          {
            href: "/pokemon-tcg-pocket/guides/reroll-ranking",
            label: "リセマラ当たりランキング",
          },
          {
            href: "/pokemon-tcg-pocket/guides/ginkai-pull-priority",
            label: "銀海の伝説は引くべき？引く順番",
          },
        ],
      },
    ],
  },
  {
    slug: "ginkai-pull-priority",
    seoTitle:
      "【ポケポケ】銀海の伝説は引くべき？おすすめカードの優先度【12月16日】",
    title: "銀海の伝説は引くべき？おすすめカードの優先度",
    description:
      "ポケポケ拡張パック「銀海の伝説」を引くべきか、誰向けか、しずんだ神殿・ポッチャマex・ルギアexなど引く順番を攻略サイトの事前評価を参考に整理。",
    updatedAt: "2026-12-11",
    thumbnail: "/images/site/ginkai-no-densetsu.webp",
    sections: [
      {
        id: "verdict",
        heading: "銀海の伝説は引くべき？",
        paragraphs: [
          "各SNSの事前評価では「環境を動かす主役はルギアex水デッキ」「環境全体に効くのはしずんだ神殿」という見方が多いです。ルギアexは「わだつみのあらし」で200ダメージを出せますが、使用後は自身のエネルギーをすべてトラッシュするため、専用グッズ「ぎんいろのはね」が実質セット扱いになります。",
        ],
        cardSetBundle: {
          cards: ["ルギアex", "ぎんいろのはね"],
          caption:
            "わだつみのあらしのあとにトラッシュからエネルギーを戻す流れがルギア運用の前提。片方だけでは立ち回りが途切れやすい。",
        },
        paragraphsContinued: [
          "課金目安の感覚として、「ルギアexを軸に水デッキを組みたい人は引く価値が高い」「まずレンタルで試してから判断」としています。コレクション目的なら表紙のルギア枠は別格ですが、強さだけを見るなら下の優先度表のS帯から狙うのがよいです。",
        ],
        pullPriorityTierHeading: "引く優先度",
        ginkaiPullPriorityTierRanking: true,
      },
      {
        id: "priority-cards",
        heading: "環境に影響を与えるカード",
        hideStepSummary: true,
        subsectionNumbered: false,
        cardGrid: "compact",
        subsections: [
          {
            id: "pick-sunken-temple",
            heading: "最優先格",
            cards: ["しずんだ神殿"],
            paragraphs: [
              "お互いのベンチはワザ・特性のダメージを受けなくなるスタジアムです。ベンチ狙いがメタの上位にいる今の環境では、攻め側・守り側の双方が欲しがるカードです。自分のデッキがベンチダメージ型なら、相手が張ったときのスタジアム返し（フィールドブロアー等）もセットで考えてください。",
            ],
          },
          {
            id: "pick-piplup-lugia",
            heading: "ポッチャマex・ルギアex・ぎんいろのはね",
            cards: ["ポッチャマex", "ルギアex", "ぎんいろのはね"],
            paragraphs: [
              "ルギアexは下位ワザ「カッターウインド」50と「わだつみのあらし」200の二段構え。200は現環境でも最上位クラスの火力とされますが、エネトラッシュ後の再起動が課題です。ポッチャマexがベンチ加速、ぎんいろのはねがトラッシュ回収の役割を担うため、3枚をバランスよくデッキに含めることが必要です。",
            ],
          },
          {
            id: "pick-starmie-mega",
            heading: "メガスターミーex・メガマフォクシーex",
            cards: ["メガスターミーex", "メガマフォクシーex"],
            paragraphs: [
              "メガスターミーexは水メガの150連打枠。既にミロカロスexデッキなど水軸を回しているなら、新パックで火力を足す目的でも優先度が上がります。メガマフォクシーexはデュアルタイプのメガ進化exで、新規炎・超デッキの核としてレンタルデッキでも先行配信されています。",
            ],
            links: [
              {
                href: "/pokemon-tcg-pocket/decks/milotic-ex",
                label: "ミロカロスexデッキ（現環境の水軸）",
              },
            ],
          },
        ],
      },
      {
        id: "sunken-temple-weak-decks",
        heading: "しずんだ神殿で弱体化するデッキ",
        headingCards: ["しずんだ神殿"],
        paragraphs: [
          "しずんだ神殿が場にある間、お互いのベンチはワザ・特性によるダメージを受けません。ベンチ全体にダメージを飛ばす型や、削りからアカギでポイントを回収する型は、スタジアムが張られただけで勝ち筋が細くなります。",
          "バトル場だけを攻める速攻デッキは影響が小さく、ベンチ狙いを軸にしている構築ほど、しずんだ神殿の引く優先を上げる理由になります。相手が張ったときはフィールドブロアーなどで返せるかも合わせて見てください。",
        ],
        usageRanking: {
          id: "sunken-temple-weak-deck-list",
          title: "代表例（ベンチへのダメージが勝ち筋の一部になる構築）",
          linkLabel: "攻略記事",
          items: [
            {
              rank: 1,
              name: "フーパex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/hoopa-ex",
              image: "/images/decks/hoopa-ex.webp",
            },
            {
              rank: 2,
              name: "ゲッコウガ",
              tier: "A",
              href: "/pokemon-tcg-pocket/decks/greninja",
              image: "/images/decks/greninja.webp",
            },
            {
              rank: 3,
              name: "メガゲッコウガex",
              tier: "C",
              href: "/pokemon-tcg-pocket/decks/mega-greninja",
              image: "/images/decks/mega-greninja.webp",
            },
            {
              rank: 4,
              name: "メガルカリオex",
              tier: "B",
              href: "/pokemon-tcg-pocket/decks/mega-lucario",
              image: "/images/decks/mega-lucario.webp",
            },
          ],
        },
      },
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket/guides/ginkai-no-densetsu",
            label: "銀海の伝説・登場日と収録カード一覧",
          },
          {
            href: "/pokemon-tcg-pocket/guides/tier-ranking",
            label: "最強デッキ Tierランキング",
          },
          {
            href: "/pokemon-tcg-pocket/decks/milotic-ex",
            label: "ミロカロスexデッキ（水メタの現状）",
          },
          {
            href: "/pokemon-tcg-pocket/decks/hoopa-ex",
            label: "フーパexデッキ（ベンチ狙いの代表）",
          },
        ],
      },
    ],
  },
  {
    slug: "tier-ranking",
    seoTitle:
      "【ポケポケ】最強デッキ Tierランキング【最新環境】｜SS〜Cのおすすめ",
    title: "ポケポケ最強デッキ Tierランキング【最新環境】",
    description:
      "ポケポケ最新環境の最強デッキTierランキング。使用率・勝率・対面傾向を踏まえたSS〜C表と、各デッキ記事への導線をまとめました。",
    updatedAt: "2026-12-09",
    thumbnail: "/images/guides/tier-ranking.webp",
    lead:
      "使用率・勝率・対面傾向を踏まえたポケポケ最新環境の最強デッキTierです。サムネイルから各デッキのレシピ・評価記事へ移動できます。",
    sections: [
      {
        id: "tier-table",
        heading: "Tierランキング表",
        showDeckTierRanking: true,
        tierRankingFootnote: {
          id: "deck-tier-criteria",
          heading: "評価基準",
          paragraphs: [
            "Game Guild のデッキTierは、直近のランクマッチと大会帯の使用率・勝率、環境上位デッキとの対面の取りやすさを踏まえて SS〜C で整理しています。単発の火力だけでなく、事故りにくさと運用のしやすさも加味しています。",
          ],
          bullets: [
            "SS：使用率・勝率ともに高く、環境の基準点になるデッキ",
            "S：十分強いが、対面や事故率でSSより振れやすいデッキ",
            "A：メタ次第で光るが、完成度や相性を見て採用するデッキ",
            "B・C：ニッチ対策・好み枠。シェアは低くても勝ち筋はある構築",
          ],
        },
      },
      {
        id: "meta-outlook",
        heading: "最新の環境考察",
        paragraphs: [
          "デュアルフュージョン（C1）以降のランクマは、メガ進化exの火力と悪・超の速攻が軸です。Game8・攻略大百科などが参考にするコミュニティ大会の使用率（Limitless Pocket など）でも、炎メガ・ドラゴンメガ・超タイプ・水軸が上位を占める傾向が続いています。",
          "以下は大会帯のシェアと本サイトの Tier を突き合わせた「いま当たりやすい顔ぶれ」です。公式ランクマの勝率そのものではない点に留意してください。",
        ],
        usageRanking: {
          id: "meta-usage-top",
          title: "使用率上位デッキ（コミュニティ大会帯の参考値）",
          linkLabel: "攻略記事",
          items: [
            {
              rank: 1,
              name: "メガリザードンYex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/mega-charizard-y",
              image: "/images/decks/mega-charizard-y.webp",
            },
            {
              rank: 2,
              name: "メガチルタリスex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/mega-altaria",
              image: "/images/decks/mega-altaria.webp",
            },
            {
              rank: 3,
              name: "フーパex",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/hoopa-ex",
              image: "/images/decks/hoopa-ex.webp",
            },
            {
              rank: 4,
              name: "セグレイブ＆スイクンex",
              tier: "S",
              href: "/pokemon-tcg-pocket/decks/baxcalibur-suicune",
              image: "/images/decks/baxcalibur-suicune.webp",
            },
            {
              rank: 5,
              name: "サザンドラ",
              tier: "SS",
              href: "/pokemon-tcg-pocket/decks/sazandora",
              image: "/images/decks/sazandora.webp",
            },
          ],
        },
        table: {
          caption: "いまの環境キーワード",
          headers: ["キーワード", "内容"],
          rows: [
            [
              "メガ進化ex",
              "3ポイントリスクと高火力。メガリザードンY・メガチルタリスが代表格",
            ],
            ["悪・超速攻", "サザンドラ・ダークライ・フーパでテンポを取る構築が多い"],
            [
              "水・炎のS帯",
              "セグ＆スイクン・エンテイexなど、メタ次第で伸びる第二集団",
            ],
            ["非exの強さ", "サザンドラのように打点1でも130連打で結果を残す型がある"],
          ],
        },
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
    updatedAt: "2026-12-09",
    thumbnail: "/images/guides/lose-points.webp",
    lead:
      "構築や事故率を直しても勝率が戻らないときは、試合中のポイント管理を見直します。倒されてよい相手・残してはいけない相手を先に決めておくと、終盤の無理打ちが減ります。",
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
            href: "/pokemon-tcg-pocket/guides/reroll-ranking",
            label: "リセマラ当たりランキング｜終了ラインと狙うべきex",
          },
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
    updatedAt: "2026-12-09",
    thumbnail: "/images/guides/rank-cant-win.webp",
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
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket/guides/reroll-ranking",
            label: "リセマラ当たりランキング｜終了ラインと狙うべきex",
          },
          {
            href: "/pokemon-tcg-pocket/guides/lose-points",
            label: "負けやすいポイント5選",
          },
        ],
      },
    ],
  },
  {
    slug: "reroll-ranking",
    seoTitle:
      "【ポケポケ】リセマラ当たりランキング｜終了ラインと狙うべきex",
    title: "リセマラ当たりランキング｜終了ラインと狙うべきex",
    description:
      "ポケポケのリセマラ当たりTier表（SS〜C）。ゲームウィズ等のパック別当たりと本サイト環境Tierを突き合わせた評価。終了ライン・おすすめパックも解説。",
    updatedAt: "2026-12-09",
    thumbnail: "/images/guides/reroll-ranking.webp",
    lead:
      "リセマラは「どのパックで引くか」と「どのexが当たりか」のセットで意味があります。下のTier表は、ゲームウィズ（2026年12月9日更新）のパック別当たり一覧と、Game Guild のランクマTierを照合して格付けしています。",
    sections: [
      {
        id: "reroll-tier-table",
        heading: "リセマラ当たりTier表【最新環境】",
        rerollTierRanking: true,
        tierRankingFootnote: {
          id: "reroll-tier-criteria",
          heading: "評価基準",
          paragraphs: [
            "たねexの即戦力・2進化の手間・コイン依存の少なさを軸にランク付けしています。",
          ],
        },
      },
      {
        id: "pack-tier-table",
        heading: "リセマラおすすめパックTier表【最新環境】",
        rerollPackTierRanking: true,
        tierRankingFootnote: {
          id: "pack-tier-criteria",
          heading: "評価基準",
          paragraphs: [
            "当たりカードの即戦力とリセマラの終了しやすさを踏まえて Tier 表に整理しています。",
          ],
        },
      },
      {
        id: "stop-line",
        heading: "リセマラ終了ライン",
        paragraphs: [
          "exを1種類でも2枚揃えば理想形ですが、絞ると確率は大きく下がるため、現実的には下表の妥協線が目安です。",
        ],
        bulletItems: [
          {
            text: "同じポケモンexを2枚（理想）",
            detail:
              "13パック程度でexが2枚出る確率は概ね30%近いが、同一exに絞ると数%まで下がるため、相当な根気が必要（ゲームウィズ）。",
          },
          {
            text: "主軸ex1枚＋相性パーツ",
            detail:
              "デッキ中心のexに加え、たね・サポートまで引けたら大当たり。別パック収録のパーツはトレード前提になる場合あり。",
          },
          {
            text: "ゴッドパック（レア封入）は内容次第",
            detail:
              "星1以上のみの5枚封入枠は超低確率。★2以上が少ない場合は続行も選択肢（ゲームウィズ）。",
          },
        ],
        table: {
          caption: "リセマラ終了ライン",
          headers: ["引けたもの", "判断"],
          rows: [
            ["Tier表 SS の主軸ex 1枚", "終了推奨"],
            ["Tier表 S の主軸ex 1枚＋汎用サポート", "終了可能"],
            ["A以下のみ・主軸なし", "リセマラ推奨"],
          ],
        },
      },
      {
        id: "how-to",
        heading: "リセマラはやるべきか・時間の目安",
        paragraphs: [
          "ゲームウィズは「妥協しつつやっておくべき」とし、1回あたり約25分と記載しています。1日2パック無料のため、開始が1日遅れるごとに損が出る点から「1日以上かけない」ことも推奨されています。",
        ],
        bullets: [
          "やり方・キープ手順はゲーム内ヘルプと任天堂アカウント連携の公式案内に従う",
          "良い結果は連携アカウントに残し、別アカウントで再挑戦する",
          "終了後はミッション・ひとりバトルでパック砂時計を稼ぎ、本サイトのデッキ記事で補完する",
        ],
      },
      {
        id: "tutorial-pack",
        heading: "チュートリアル固定枠（最強の遺伝子）",
        paragraphs: [
          "ゲーム開始直後に「最強の遺伝子」から1パックを選ぶ枠は結果固定です。ゲームウィズは、ナッシーexが比較的強く、リザードンパック選択がおすすめとしています。",
        ],
        table: {
          headers: ["選択", "固定の♦4相当", "チャレンジたね"],
          rows: [
            ["リザードン", "ナッシーex", "ヒトカゲ"],
            ["ミュウツー", "ガラガラex", "フシギダネ"],
            ["ピカチュウ", "ウインディex", "ゼニガメ"],
          ],
        },
      },
      {
        id: "related",
        heading: "関連のおすすめ",
        links: [
          {
            href: "/pokemon-tcg-pocket#strong-cards",
            label: "最強デッキ Tierランキング",
          },
          {
            href: "/pokemon-tcg-pocket/guides/rank-cant-win",
            label: "勝率を上げる手順｜ランクマッチで勝てない時の見直し方",
          },
          {
            href: "/pokemon-tcg-pocket/guides/lose-points",
            label: "負けやすいポイント5選",
          },
        ],
      },
    ],
  },
];

export const guideSlugList = gameGuildGuides.map((g) => g.slug);

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return gameGuildGuides.find((g) => g.slug === slug);
}
