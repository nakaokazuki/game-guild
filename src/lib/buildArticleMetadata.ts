import type { Metadata } from "next";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";
import { SITE_URL } from "@/lib/siteUrl";

export type ArticleMetadataInput = {
  /** 検索向けタイトル（【ポケポケ】有無どちらでも可） */
  seoTitle: string;
  description: string;
  /** `/images/...` 形式 */
  imagePath: string;
  /** 先頭スラッシュ付きパス（例 `/pokemon-tcg-pocket/decks/foo`） */
  canonicalPath: string;
  /** `YYYY-MM-DD` */
  updatedAt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
};

export type ArticleMetadataResult = {
  metadata: Metadata;
  jsonLd: Record<string, unknown>;
};

function toAbsoluteImageUrl(imagePath: string): string {
  return imagePath.startsWith("http")
    ? imagePath
    : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
}

function toDateModifiedIso(updatedAt?: string): string | undefined {
  if (!updatedAt) return undefined;
  return `${updatedAt}T12:00:00+09:00`;
}

export function buildArticleMetadata(
  input: ArticleMetadataInput,
): ArticleMetadataResult {
  const title = withPokepokeTitlePrefix(input.seoTitle);
  const description = input.description.trim();
  const canonical = `${SITE_URL}${input.canonicalPath}`;
  const imageUrl = toAbsoluteImageUrl(input.imagePath);
  const width = input.ogImageWidth ?? 1280;
  const height = input.ogImageHeight ?? 720;

  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
      images: [{ url: imageUrl, width, height, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };

  const dateModified = toDateModifiedIso(input.updatedAt);
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: [imageUrl],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    author: {
      "@type": "Organization",
      name: "ポケポケ攻略班",
    },
    publisher: {
      "@type": "Organization",
      name: "Game Guild",
      url: SITE_URL,
    },
    ...(dateModified
      ? { dateModified, datePublished: dateModified }
      : {}),
  };

  return { metadata, jsonLd };
}