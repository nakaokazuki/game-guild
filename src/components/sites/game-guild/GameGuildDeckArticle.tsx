"use client";

import { useState } from "react";
import type { GameGuildDeck } from "@/data/gameGuildDecks";
import { deckCounterByTargetSlug } from "@/data/gameGuildDeckCounters";
import { getCardImage } from "@/data/cardImages";
import { getDeckPokemonSubstitutes } from "@/data/gameGuildDeckSubstitutes";
import { GameGuildArticleHero } from "./GameGuildArticleHero";
import { GameGuildCardImage } from "./GameGuildCardImage";
import { GameGuildCardSwapList } from "./GameGuildCardSwapList";

const SCORE_METRICS = [
  { key: "immediacy", label: "即効性" },
  { key: "stability", label: "安定性" },
  { key: "buildDifficulty", label: "構築難度" },
  { key: "toughness", label: "タフさ" },
  { key: "attack", label: "攻撃性能" },
] as const;

function ScoreBar({ label, value }: { label: string; value: number }) {
  const clamped = Math.max(0, Math.min(10, value));
  return (
    <tr>
      <th style={{ width: "30%" }}>{label}</th>
      <td>
        <div className="gg-score-bar" aria-label={`${label} ${clamped}/10`}>
          <div className="gg-score-bar__track">
            <div
              className="gg-score-bar__fill"
              style={{ width: `${clamped * 10}%` }}
            />
          </div>
          <strong className="gg-score-bar__num">{clamped}</strong>
          <span className="gg-score-bar__max">/10</span>
        </div>
      </td>
    </tr>
  );
}

export function GameGuildDeckArticle({ deck }: { deck: GameGuildDeck }) {
  const [tocOpen, setTocOpen] = useState(true);
  const label = deck.shortName;
  const hasCounter = Boolean(deckCounterByTargetSlug[deck.slug]);
  const substitutes = getDeckPokemonSubstitutes(
    deck.recipe.map((c) => c.name),
  );
  const tocItems = [
    { href: "#i-2", label: `${label}の性能チャート・評価` },
    { href: "#i-3", label: `${label}のデッキレシピ（カードリスト）` },
    ...(substitutes.length > 0
      ? [{ href: "#substitutes", label: `${label}の代用例` }]
      : []),
    { href: "#how-to-play", label: `${label}の回し方` },
    { href: "#key-roles", label: `${label}の主要カード解説` },
    { href: "#i", label: `${label}の強み・弱みと対策` },
    ...(hasCounter
      ? [{ href: `#counter-guide`, label: `${label}の対策デッキ` }]
      : []),
  ] as const;

  return (
    <div className="gg-col-main">
      <div className="gg-panel gg-theme">
        <GameGuildArticleHero
          title={deck.seoTitle.replace(/^【ポケポケ】/, "")}
          thumbnail={deck.image}
          updatedAt={deck.updatedAt}
        />

        <div
          className="gg-article gg-theme"
          id="pc-top-gg-article"
        >
          <div id="gg-article-body" className="is-pc">
            <p className="sub-info">{deck.summary}</p>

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

            <h2 id="i-2">
              <span>{label}の性能チャート・評価</span>
            </h2>
            <div className="gg-score-panel" aria-label="デッキ総合評価（10点満点）">
              <table className="gg-meta-table">
                <tbody>
                  <tr>
                    <th>Tier</th>
                    <td>
                      <span
                        className={`gg-tier-badge gg-tier-badge--${deck.tier.toLowerCase()}`}
                      >
                        {deck.tier}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table className="gg-score-panel__table">
                <tbody>
                  {SCORE_METRICS.map((m) => (
                    <ScoreBar
                      key={m.key}
                      label={m.label}
                      value={deck.scores[m.key]}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="i-3">
              <span>{label}のデッキレシピ（カードリスト）</span>
            </h2>
            <div className="gg-recipe-grid" aria-label={`${deck.name}のカード構成（横5×縦4）`}>
              {deck.recipe.flatMap((c) =>
                Array.from({ length: c.count }, (_, i) => {
                  const src = getCardImage(c.name);
                  return (
                    <div key={`${c.name}-${i}`} className="gg-recipe-card">
                      <GameGuildCardImage name={c.name} src={src} />
                    </div>
                  );
                }),
              )}
            </div>

            {substitutes.length > 0 ? (
              <>
                <h2 id="substitutes">
                  <span>{label}の代用例</span>
                </h2>
                <p>
                  手持ちが揃っていないときのポケモン代用候補です。役割が近い札で仮組みし、完成を待ちすぎないようにします。
                </p>
                <GameGuildCardSwapList
                  swaps={substitutes}
                  label={`${label}のポケモン代用例`}
                />
              </>
            ) : null}

            <h2 id="how-to-play">
              <span>{label}の回し方</span>
            </h2>
            <ol className="gg-howto-summary" aria-label={`${label}の回し方まとめ`}>
              {deck.howToPlay.steps.map((step, i) => (
                <li key={`summary-${step.title}`}>
                  <span className="gg-howto-summary__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="gg-howto-summary__text">{step.title}</span>
                </li>
              ))}
            </ol>
            <p>{deck.howToPlay.overview}</p>
            <ol className="gg-howto-steps">
              {deck.howToPlay.steps.map((step, i) => (
                <li key={step.title}>
                  <h3>
                    {i + 1}.{step.title}
                  </h3>
                  {step.cards.length > 0 ? (
                    <div
                      className="gg-howto-cards"
                      aria-label={`${step.title}で使うカード`}
                    >
                      {step.cards.map((name) => {
                        const src = getCardImage(name);
                        return (
                          <div key={`${step.title}-${name}`} className="gg-howto-card">
                            <GameGuildCardImage name={name} src={src} />
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>

            <h2 id="key-roles">
              <span>{label}の主要カード解説</span>
            </h2>
            <div className="gg-key-roles">
              {deck.keyRoles.map((card) => {
                const src = getCardImage(card.name);
                return (
                  <article key={card.name} className="gg-key-role">
                    <div className="gg-key-role__media">
                      <GameGuildCardImage name={card.name} src={src} />
                    </div>
                    <div className="gg-key-role__body">
                      <span className="gg-key-role__tag">{card.role}</span>
                      <p>{card.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <h2 id="i">
              <span>{label}の強み・弱みと対策</span>
            </h2>
            <h3>強い点（おすすめできる理由）</h3>
            <ul>
              {deck.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <h3>弱い点（対策されやすいポイント）</h3>
            <ul>
              {deck.weaknesses.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {hasCounter ? (
              <>
                <h3 id="counter-guide">{label}の対策デッキ</h3>
                <p>
                  {label}に勝つためのおすすめ構築・崩し方・立ち回りは対策専用記事にまとめました。
                </p>
                <ul className="gg-guide-links">
                  <li>
                    <a href={`/pokemon-tcg-pocket/decks/${deck.slug}/counter`}>
                      {label}の対策デッキを見る
                    </a>
                  </li>
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
