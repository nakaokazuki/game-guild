"use client";

import { useMemo, useState } from "react";
import {
  ARTICLES_PAGE_SIZE,
  getAllSiteArticles,
  type SiteArticle,
} from "@/data/gameGuildArticles";
import { GameGuildArticleHero } from "./GameGuildArticleHero";

function ArticleCard({ article }: { article: SiteArticle }) {
  return (
    <a href={article.href} className="gg-article-card">
      <div className="gg-article-card__thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={article.thumbnail} alt="" loading="lazy" />
      </div>
      <div className="gg-article-card__body">
        <span className="gg-article-card__title">{article.title}</span>
      </div>
    </a>
  );
}

export function GameGuildArticlesIndex() {
  const articles = useMemo(() => getAllSiteArticles(), []);
  const totalPages = Math.max(1, Math.ceil(articles.length / ARTICLES_PAGE_SIZE));
  const [page, setPage] = useState(1);
  const start = (page - 1) * ARTICLES_PAGE_SIZE;
  const visible = articles.slice(start, start + ARTICLES_PAGE_SIZE);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="gg-col-main">
      <div className="gg-panel gg-theme">
        <GameGuildArticleHero
          title="ポケポケ攻略 記事一覧"
          thumbnail="/images/decks/sazandora.webp"
          metaLeft={`全${articles.length}件`}
        />

        <div className="gg-article gg-theme" id="pc-top-gg-article">
          <div id="gg-article-body" className="is-pc">
            <p className="sub-info">
              デッキレシピ・対策デッキ・サイト情報の記事をカード形式で掲載しています。
            </p>

            <div className="gg-article-card-grid" aria-label="記事一覧">
              {visible.map((article) => (
                <ArticleCard key={article.href} article={article} />
              ))}
            </div>

            {totalPages > 1 ? (
              <nav className="gg-article-pager" aria-label="記事一覧のページ送り">
                <button
                  type="button"
                  className="gg-article-pager__arrow"
                  aria-label="最初のページへ"
                  disabled={page === 1}
                  onClick={() => setPage(1)}
                >
                  &lt;
                </button>
                {pageNumbers.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={
                      n === page
                        ? "gg-article-pager__page is-active"
                        : "gg-article-pager__page"
                    }
                    aria-label={`${n}ページ目`}
                    aria-current={n === page ? "page" : undefined}
                    onClick={() => setPage(n)}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  className="gg-article-pager__arrow"
                  aria-label="最後のページへ"
                  disabled={page === totalPages}
                  onClick={() => setPage(totalPages)}
                >
                  &gt;
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
