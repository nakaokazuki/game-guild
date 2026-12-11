import type { SiteArticle } from "@/data/gameGuildArticles";

const updatedDateFormat = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "Asia/Tokyo",
});

function formatUpdatedAt(isoDate: string): string {
  return updatedDateFormat.format(new Date(`${isoDate}T12:00:00+09:00`));
}

export function GameGuildArticleCard({ article }: { article: SiteArticle }) {
  const updatedLabel = formatUpdatedAt(article.updatedAt);
  const hasThumb = Boolean(article.thumbnail);

  return (
    <a
      href={article.href}
      className={
        hasThumb
          ? "gg-article-card"
          : "gg-article-card gg-article-card--no-thumb"
      }
    >
      {hasThumb ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          className="gg-article-card__thumb"
          src={article.thumbnail}
          alt=""
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <span className="gg-article-card__title">{article.title}</span>
      <p className="gg-article-card__date">
        <span className="gg-article-card__date-label">更新:</span>{" "}
        <time dateTime={article.updatedAt}>{updatedLabel}</time>
      </p>
    </a>
  );
}