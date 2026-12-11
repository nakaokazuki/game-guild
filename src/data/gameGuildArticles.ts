import {
  buildCounterSeoTitle,
  counterTargetSlugList,
} from "./gameGuildDeckCounterAccess";
import { gameGuildDecks } from "./gameGuildDecks";
import { gameGuildGuideInfoNav } from "./gameGuildGuideNav";
import { gameGuildGuides } from "./gameGuildGuides";

export type SiteArticleKind = "deck" | "counter" | "guide";

export type SiteArticle = {
  kind: SiteArticleKind;
  href: string;
  title: string;
  description: string;
  thumbnail?: string;
  publishedAt: string;
  updatedAt: string;
  tier?: "SS" | "S" | "A" | "B" | "C";
};

/** サイドバー「サイト情報」（運営・プライバシー・お問い合わせ） */
export const SITE_INFO_PAGE_PATHS = new Set([
  "/pokemon-tcg-pocket/about",
  "/pokemon-tcg-pocket/privacy",
  "/pokemon-tcg-pocket/contact",
]);

export function isSiteInfoPageArticle(article: SiteArticle): boolean {
  return SITE_INFO_PAGE_PATHS.has(article.href);
}

const DEFAULT_THUMB = "/images/decks/sazandora.webp";
const SITE_LAUNCH = "2026-12-05";

const SITE_INFO_ARTICLES: SiteArticle[] = [
  {
    kind: "guide",
    href: "/pokemon-tcg-pocket",
    title: "ポケポケ攻略TOP｜おすすめデッキまとめ",
    description: "攻略の見方とおすすめデッキレシピ一覧への導線。",
    thumbnail: DEFAULT_THUMB,
    publishedAt: SITE_LAUNCH,
    updatedAt: "2026-12-09",
  },
  {
    kind: "guide",
    href: "/pokemon-tcg-pocket/about",
    title: "運営者情報",
    description: "Game Guild（ポケポケ攻略）の運営情報。",
    publishedAt: SITE_LAUNCH,
    updatedAt: SITE_LAUNCH,
  },
  {
    kind: "guide",
    href: "/pokemon-tcg-pocket/privacy",
    title: "プライバシーポリシー",
    description: "個人情報の取り扱いに関する方針。",
    publishedAt: SITE_LAUNCH,
    updatedAt: SITE_LAUNCH,
  },
  {
    kind: "guide",
    href: "/pokemon-tcg-pocket/contact",
    title: "お問い合わせ",
    description: "サイトへの連絡先・問い合わせ方法。",
    publishedAt: SITE_LAUNCH,
    updatedAt: SITE_LAUNCH,
  },
];

const TIER_ORDER: Record<string, number> = { SS: 0, S: 1, A: 2, B: 3, C: 4 };

export function getAllSiteArticles(): SiteArticle[] {
  const longTailGuides: SiteArticle[] = gameGuildGuides.map((guide) => ({
    kind: "guide",
    href: `/pokemon-tcg-pocket/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    thumbnail: guide.thumbnail,
    publishedAt: guide.updatedAt,
    updatedAt: guide.updatedAt,
  }));

  const decks: SiteArticle[] = gameGuildDecks.map((deck) => ({
    kind: "deck",
    href: `/pokemon-tcg-pocket/decks/${deck.slug}`,
    title: deck.seoTitle.replace(/^【ポケポケ】/, ""),
    description: deck.summary,
    thumbnail: deck.image,
    publishedAt: deck.updatedAt,
    updatedAt: deck.updatedAt,
    tier: deck.tier,
  }));

  const counters: SiteArticle[] = [];
  for (const slug of counterTargetSlugList) {
    const deck = gameGuildDecks.find((d) => d.slug === slug);
    if (!deck) continue;
    counters.push({
      kind: "counter",
      href: `/pokemon-tcg-pocket/decks/${slug}/counter`,
      title: buildCounterSeoTitle(deck).replace(/^【ポケポケ】/, ""),
      description: `${deck.shortName}に勝つための対策デッキ・崩し方・立ち回り。`,
      thumbnail: deck.image,
      publishedAt: deck.updatedAt,
      updatedAt: deck.updatedAt,
      tier: deck.tier,
    });
  }

  const byTier = (a: SiteArticle, b: SiteArticle) =>
    (TIER_ORDER[a.tier ?? "C"] ?? 9) - (TIER_ORDER[b.tier ?? "C"] ?? 9);

  return [
    ...longTailGuides,
    ...decks.sort(byTier),
    ...counters.sort(byTier),
    ...SITE_INFO_ARTICLES,
  ];
}

export const ARTICLES_PAGE_SIZE = 15;

const HUB_EXCLUDE_HREFS = new Set([
  "/pokemon-tcg-pocket",
  "/pokemon-tcg-pocket/about",
  "/pokemon-tcg-pocket/privacy",
  "/pokemon-tcg-pocket/contact",
]);

/** TOP・ハブ用（運営ページとTOP自身を除き、更新日の新しい順） */
export function getHubSiteArticles(): SiteArticle[] {
  return getAllSiteArticles()
    .filter((article) => !HUB_EXCLUDE_HREFS.has(article.href))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** TOP「おすすめ記事」＝サイドバー「攻略情報」のガイドのみ（同じ並び順） */
export function getGuideInfoSiteArticles(): SiteArticle[] {
  const byHref = new Map(
    getAllSiteArticles()
      .filter((article) => article.href.startsWith("/pokemon-tcg-pocket/guides/"))
      .map((article) => [article.href, article]),
  );

  return gameGuildGuideInfoNav
    .map(({ slug }) => byHref.get(`/pokemon-tcg-pocket/guides/${slug}`))
    .filter((article): article is SiteArticle => article != null);
}
