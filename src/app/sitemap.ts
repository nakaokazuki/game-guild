import type { MetadataRoute } from "next";
import { getAllSiteArticles } from "@/data/gameGuildArticles";
import { SITE_URL } from "@/lib/siteUrl";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllSiteArticles();
  const paths = new Set(articles.map((a) => a.href));
  paths.add("/pokemon-tcg-pocket/articles");

  return [...paths].map((path) => {
    const article = articles.find((a) => a.href === path);
    const isTop = path === "/pokemon-tcg-pocket";
    return {
      url: `${SITE_URL}${path}`,
      lastModified: article?.updatedAt ?? "2026-12-07",
      changeFrequency: path.includes("/decks/") ? ("weekly" as const) : ("monthly" as const),
      priority: isTop ? 1 : path.includes("/guides/") ? 0.8 : 0.6,
    };
  });
}