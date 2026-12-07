"use client";

import { useState } from "react";
import type { DeckCounterPageData } from "@/data/gameGuildDeckCounterAccess";
import {
  buildCounterSeoTitle,
  buildCounterSummary,
} from "@/data/gameGuildDeckCounterAccess";
import { getCardImage } from "@/data/cardImages";
import { GameGuildArticleHero } from "./GameGuildArticleHero";
import { GameGuildCardImage } from "./GameGuildCardImage";

export function GameGuildCounterArticle({ data }: { data: DeckCounterPageData }) {
  const [tocOpen, setTocOpen] = useState(true);
  const { target, guide, recommendedDecks } = data;
  const label = target.shortName;
  const seoTitle = buildCounterSeoTitle(target);
  const summary = buildCounterSummary(target);

  const tocItems = [
    { href: "#why-hard", label: `${label}が厳しい理由` },
    { href: "#break-points", label: `${label}の崩し方` },
    { href: "#counter-decks", label: `${label}の対策デッキ` },
    { href: "#key-cards", label: `対策の主要カード` },
    { href: "#play-plan", label: `対戦の立ち回り` },
  ] as const;

  return (
    <div className="gg-col-main">
      <div className="gg-panel gg-theme">
        <GameGuildArticleHero
          title={seoTitle.replace(/^【ポケポケ】/, "")}
          thumbnail={target.image}
          updatedAt={target.updatedAt}
        />

        <div className="gg-article gg-theme" id="pc-top-gg-article">
          <div id="gg-article-body" className="is-pc">
            <p className="sub-info">{summary}</p>
            <p>
              対象デッキ：
              <a href={`/pokemon-tcg-pocket/decks/${target.slug}`}>{target.name}</a>
              （Tier {target.tier}）
            </p>

            <div
              id="toc_container"
              role="navigation"
              aria-label="目次"
              className="no_bullets toc_title_center gg-toc"
            >
              <p className="toc_title">
                コンテンツ{" "}
                <span className="toc_toggle toc_toggle_brackets">
                  <span className="toc_brackets">[</span>
                  <a
                    href="#toc_container"
                    onClick={(e) => {
                      e.preventDefault();
                      setTocOpen((v) => !v);
                    }}
                  >
                    {tocOpen ? "非表示" : "表示"}
                  </a>
                  <span className="toc_brackets">]</span>
                </span>
              </p>
              {tocOpen ? (
                <ol className="toc_list">
                  {tocItems.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>

            <h2 id="why-hard">
              <span>{label}が厳しい理由</span>
            </h2>
            <ul>
              {guide.whyHard.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            <h2 id="break-points">
              <span>{label}の崩し方</span>
            </h2>
            <ol className="gg-howto-summary" aria-label={`${label}の崩し方まとめ`}>
              {guide.breakPoints.map((s, i) => (
                <li key={s}>
                  <span className="gg-howto-summary__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="gg-howto-summary__text">{s}</span>
                </li>
              ))}
            </ol>

            <h2 id="counter-decks">
              <span>{label}の対策デッキ</span>
            </h2>
            <div className="gg-counter-decks">
              {recommendedDecks.map(({ deck, reason, tips }) => (
                <article key={deck.slug} className="gg-counter-deck">
                  <h3>
                    <a href={`/pokemon-tcg-pocket/decks/${deck.slug}`}>
                      {deck.name}
                    </a>
                    <span className={`gg-tier-badge gg-tier-badge--${deck.tier.toLowerCase()}`}>
                      {deck.tier}
                    </span>
                  </h3>
                  <p>{reason}</p>
                  <div
                    className="gg-recipe-grid"
                    aria-label={`${deck.name}のカード構成`}
                  >
                    {deck.recipe.flatMap((c) =>
                      Array.from({ length: c.count }, (_, i) => {
                        const src = getCardImage(c.name);
                        return (
                          <div key={`${deck.slug}-${c.name}-${i}`} className="gg-recipe-card">
                            <GameGuildCardImage name={c.name} src={src} />
                          </div>
                        );
                      }),
                    )}
                  </div>
                  <h4>この対策での立ち回り</h4>
                  <ul>
                    {tips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p>
                    <a href={`/pokemon-tcg-pocket/decks/${deck.slug}`}>
                      {deck.shortName}デッキの詳細記事へ
                    </a>
                  </p>
                </article>
              ))}
            </div>

            <h2 id="key-cards">
              <span>対策の主要カード</span>
            </h2>
            <div className="gg-key-roles">
              {guide.keyCards.map((card) => {
                const src = getCardImage(card.name);
                return (
                  <article key={card.name} className="gg-key-role">
                    <div className="gg-key-role__media">
                      <GameGuildCardImage name={card.name} src={src} />
                    </div>
                    <div className="gg-key-role__body">
                      <span className="gg-key-role__tag">{card.name}</span>
                      <p>{card.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <h2 id="play-plan">
              <span>対戦の立ち回り</span>
            </h2>
            <ol className="gg-howto-steps">
              {guide.playPlan.map((step, i) => (
                <li key={step.title}>
                  <h3>
                    {i + 1}.{step.title}
                  </h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>

            <p>
              レシピ・回し方の詳細は
              <a href={`/pokemon-tcg-pocket/decks/${target.slug}`}>
                {target.name}の記事
              </a>
              も参照してください。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
