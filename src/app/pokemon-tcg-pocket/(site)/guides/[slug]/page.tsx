import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameGuildShell } from "@/components/sites/game-guild/GameGuildShell";
import { GameGuildGuideArticle } from "@/components/sites/game-guild/GameGuildGuideArticle";
import { getGuideBySlug, guideSlugList } from "@/data/gameGuildGuides";
import { SITE_URL } from "@/lib/siteUrl";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guideSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: withPokepokeTitlePrefix("攻略ガイド") };
  const thumbUrl = `${SITE_URL}${guide.thumbnail}`;
  const title = withPokepokeTitlePrefix(guide.seoTitle);
  return {
    title,
    description: guide.description,
    openGraph: {
      title,
      description: guide.description,
      images: [{ url: thumbUrl, width: 1280, height: 720 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: guide.description,
      images: [thumbUrl],
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  return (
    <GameGuildShell pankuzuTitle={guide.title}>
      <GameGuildGuideArticle guide={guide} />
    </GameGuildShell>
  );
}
