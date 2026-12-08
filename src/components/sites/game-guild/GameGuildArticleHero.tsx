type GameGuildArticleHeroProps = {
  title: string;
  thumbnail?: string;
  updatedAt?: string;
  author?: string;
  metaLeft?: string;
};

export function GameGuildArticleHero({
  title,
  thumbnail,
  updatedAt,
  author = "ポケポケ攻略班",
  metaLeft,
}: GameGuildArticleHeroProps) {
  return (
    <div className="gg-article-hero">
      <div className="gg-article-top">
        <span className="_title">{title}</span>
        <div className="_info">
          {metaLeft ? (
            <span className="_text">{metaLeft}</span>
          ) : updatedAt ? (
            <div className="gg-updated">
              <span className="_text">
                最終更新 :{" "}
                <time dateTime={`${updatedAt}T12:00:00+09:00`}>
                  {updatedAt.replaceAll("-", "/")}
                </time>
              </span>
            </div>
          ) : (
            <span className="_text" />
          )}
          <span className="_text">{author}</span>
        </div>
      </div>
      {thumbnail ? (
        <div className="gg-article-thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumbnail} alt="" loading="eager" />
        </div>
      ) : null}
    </div>
  );
}
