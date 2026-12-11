"use client";

import { useState } from "react";
import type {
  GuideArticle,
  GuideBulletItem,
  GuideLabeledCard,
  GuideSubSection,
  GuideTable,
  GuideUsageRanking,
} from "@/data/gameGuildGuides";
import { getCardImage } from "@/data/cardImages";
import { rerollTierCards } from "@/data/gameGuildRerollTierCards";
import { rerollTierPacks } from "@/data/gameGuildRerollTierPacks";
import { GameGuildArticleHero } from "./GameGuildArticleHero";
import { GameGuildCardImage } from "./GameGuildCardImage";
import { GameGuildCardSwapList } from "./GameGuildCardSwapList";
import {
  GameGuildTierCardGrid,
  TIER_RANKS,
  groupTierItems,
} from "./GameGuildTierCardGrid";
import { GameGuildTierRanking } from "./GameGuildTierRanking";
import { withPokepokeTitlePrefix } from "@/lib/pageTitle";
import { GameGuildCardSetBundle } from "./GameGuildCardSetBundle";
import {
  ginkaiPullPriorityCards,
  ginkaiPullPriorityTierLabels,
} from "@/data/gameGuildGinkaiPullPriority";

const rerollTierGroups = groupTierItems(rerollTierCards);
const rerollPackTierGroups = groupTierItems(rerollTierPacks);
const ginkaiPullPriorityGroups = groupTierItems(ginkaiPullPriorityCards);

function GuideCardRow({
  cards,
  label,
  variant = "compact",
  align = "start",
}: {
  cards: string[];
  label: string;
  variant?: "compact" | "gallery";
  align?: "start" | "center";
}) {
  if (cards.length === 0) return null;
  const isGallery = variant === "gallery";
  const alignClass =
    align === "center" ? " gg-guide-card-row--center" : "";
  return (
    <div
      className={
        isGallery
          ? `gg-howto-cards gg-guide-card-row gg-howto-cards--gallery${alignClass}`
          : `gg-howto-cards gg-guide-card-row${alignClass}`
      }
      aria-label={label}
    >
      {cards.map((name) => (
        <div
          key={name}
          className={isGallery ? "gg-howto-card gg-howto-card--gallery" : "gg-howto-card"}
        >
          <GameGuildCardImage name={name} src={getCardImage(name)} />
          {isGallery ? (
            <span className="gg-howto-card__name">{name}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function GuideLabeledCardRow({
  items,
  label,
  caption = "倒したときに取られるポイント",
}: {
  items: GuideLabeledCard[];
  label: string;
  caption?: string;
}) {
  if (items.length === 0) return null;
  return (
    <div className="gg-guide-point-examples" aria-label={label}>
      <p className="gg-guide-point-examples__caption">
        <span className="gg-guide-point-examples__badge">例</span>
        {caption}
      </p>
      <div className="gg-guide-point-cards">
        {items.map((item) => (
          <div
            key={`${item.name}-${item.label ?? ""}`}
            className="gg-guide-point-card"
          >
            <GameGuildCardImage
              name={item.name}
              src={getCardImage(item.name)}
            />
            {item.label ? (
              <span className="gg-guide-point-card__label">{item.label}</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function GuideBulletList({
  bullets,
  bulletItems,
}: {
  bullets?: string[];
  bulletItems?: GuideBulletItem[];
}) {
  if (bulletItems && bulletItems.length > 0) {
    return (
      <ul className="gg-guide-bullet-blocks">
        {bulletItems.map((item, index) => {
          const itemKey =
            item.text ??
            item.exampleCaption ??
            item.labeledCards?.map((c) => c.name).join("-") ??
            `bullet-${index}`;
          const itemLabel = item.text ?? item.exampleCaption ?? "例";
          return (
            <li key={itemKey}>
              {item.text ? (
                <p className="gg-guide-bullet-blocks__text">{item.text}</p>
              ) : null}
              {item.detail ? (
                <p className="gg-guide-bullet-blocks__detail">{item.detail}</p>
              ) : null}
              {item.cards && item.cards.length > 0 ? (
                <GuideCardRow cards={item.cards} label={`${itemLabel}のカード`} />
              ) : null}
              {item.labeledCards && item.labeledCards.length > 0 ? (
                <GuideLabeledCardRow
                  items={item.labeledCards}
                  label={`${itemLabel}の例`}
                  caption={item.exampleCaption}
                />
              ) : null}
              {item.swaps && item.swaps.length > 0 ? (
                <GameGuildCardSwapList
                  swaps={item.swaps}
                  label={`${itemLabel}の代用例`}
                  exampleCaption={
                    item.labeledCards && item.labeledCards.length > 0
                      ? undefined
                      : item.exampleCaption
                  }
                />
              ) : null}
              {item.links && item.links.length > 0 ? (
                <ul className="gg-guide-links">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}を見る</a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    );
  }

  if (!bullets || bullets.length === 0) return null;

  return (
    <ul>
      {bullets.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

function GuideUsageRankList({ ranking }: { ranking: GuideUsageRanking }) {
  const linkLabel = ranking.linkLabel ?? "対策を見る";
  return (
    <div className="gg-usage-rank" aria-label={ranking.title}>
      {ranking.id ? (
        <h3 id={ranking.id} className="gg-usage-rank__title">
          {ranking.title}
        </h3>
      ) : (
        <p className="gg-usage-rank__title">{ranking.title}</p>
      )}
      <ol className="gg-usage-rank__list">
        {ranking.items.map((item) => (
          <li key={item.rank} className="gg-usage-rank__item">
            <span
              className={`gg-usage-rank__num gg-usage-rank__num--${item.rank}`}
              aria-hidden="true"
            >
              {item.rank}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt=""
              className="gg-usage-rank__thumb"
              width={48}
              height={48}
            />
            <div className="gg-usage-rank__body">
              <span className="gg-usage-rank__name">{item.name}</span>
            </div>
            <a className="gg-usage-rank__link" href={item.href}>
              {linkLabel}
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function GuideDataTable({ table }: { table: GuideTable }) {
  return (
    <div className="gg-table gg-guide-table">
      {table.caption ? (
        <p className="gg-guide-table__caption">{table.caption}</p>
      ) : null}
      <table>
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td key={`${row[0]}-${i}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GuideHowToSteps({
  steps,
  label,
  hideSummary = false,
  numbered = true,
  cardGrid = "compact",
}: {
  steps: GuideSubSection[];
  label: string;
  hideSummary?: boolean;
  numbered?: boolean;
  cardGrid?: "compact" | "gallery";
}) {
  return (
    <>
      {!hideSummary ? (
        <ol className="gg-howto-summary" aria-label={`${label}のまとめ`}>
          {steps.map((step, i) => (
            <li key={`summary-${step.id ?? step.heading}`}>
              <span className="gg-howto-summary__num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="gg-howto-summary__text">{step.heading}</span>
            </li>
          ))}
        </ol>
      ) : null}
      <ol className="gg-howto-steps">
        {steps.map((step, i) => (
          <li key={step.id ?? step.heading}>
            <h3 id={step.id}>
              {numbered ? `${i + 1}.` : null}
              {step.heading}
            </h3>
            {step.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            {step.table ? <GuideDataTable table={step.table} /> : null}
            {step.cards && step.cards.length > 0 ? (
              <GuideCardRow
                cards={step.cards}
                label={step.heading}
                variant={cardGrid}
              />
            ) : null}
            <GuideBulletList
              bullets={step.bullets}
              bulletItems={step.bulletItems}
            />
            {step.links && step.links.length > 0 ? (
              <ul className="gg-guide-links">
                {step.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}を見る</a>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}

export function GameGuildGuideArticle({ guide }: { guide: GuideArticle }) {
  const [tocOpen, setTocOpen] = useState(true);
  const tocItems = guide.sections.map((section) => ({
    href: `#${section.id}`,
    label: section.heading,
  }));

  return (
    <div className="gg-col-main">
      <div className="gg-panel gg-theme">
        <GameGuildArticleHero
          title={withPokepokeTitlePrefix(guide.title)}
          thumbnail={guide.thumbnail}
          updatedAt={guide.updatedAt}
        />

        <div className="gg-article gg-theme" id="pc-top-gg-article">
          <div id="gg-article-body" className="is-pc">
            {guide.lead ? <p className="sub-info">{guide.lead}</p> : null}

            {guide.summarySteps && guide.summarySteps.length > 0 ? (
              <ol
                className="gg-howto-summary"
                aria-label={`${guide.title}の手順まとめ`}
              >
                {guide.summarySteps.map((step, i) => (
                  <li key={step}>
                    <span className="gg-howto-summary__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="gg-howto-summary__text">{step}</span>
                  </li>
                ))}
              </ol>
            ) : null}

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

            {guide.sections.map((section) => (
              <section
                key={section.id}
                className={section.id === "related" ? "gg-guide-related" : undefined}
              >
                {section.badge ? (
                  <p className="gg-guide-badge">{section.badge}</p>
                ) : null}
                <h2 id={section.id}>
                  <span>{section.heading}</span>
                </h2>
                {section.youtubeEmbed ? (
                  <div className="gg-guide-youtube-embed gg-guide-figure">
                    <div className="gg-guide-youtube-embed__frame">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${section.youtubeEmbed.videoId}`}
                        title={section.youtubeEmbed.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>
                ) : null}
                {section.figureImage ? (
                  <div
                    className={
                      section.figureImage.href
                        ? "gg-hub-cover gg-hub-cover--pack-news gg-guide-figure gg-guide-figure--youtube"
                        : "gg-hub-cover gg-hub-cover--pack-news gg-guide-figure"
                    }
                  >
                    {section.figureImage.href ? (
                      <a
                        href={section.figureImage.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gg-guide-youtube-thumb"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={section.figureImage.src}
                          alt={section.figureImage.alt}
                          width={640}
                          height={480}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="gg-guide-youtube-thumb__play" aria-hidden="true" />
                        <span className="gg-sr-only">
                          公式YouTubeで予告映像を再生（新しいタブ）
                        </span>
                      </a>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={section.figureImage.src}
                        alt={section.figureImage.alt}
                        width={980}
                        height={551}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                ) : null}
                {section.dateHighlight ? (
                  <div
                    className="gg-guide-date-highlight"
                    role="group"
                    aria-label={section.dateHighlight.label}
                  >
                    <span className="gg-guide-date-highlight__label">
                      {section.dateHighlight.label}
                    </span>
                    <span className="gg-guide-date-highlight__value">
                      {section.dateHighlight.value}
                    </span>
                  </div>
                ) : null}
                {section.headingCards && section.headingCards.length > 0 ? (
                  <GuideCardRow
                    cards={section.headingCards}
                    label={section.heading}
                    variant={section.cardGrid ?? "compact"}
                    align="center"
                  />
                ) : null}
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {section.cardSetBundle ? (
                  <GameGuildCardSetBundle
                    badge={section.cardSetBundle.badge}
                    cards={section.cardSetBundle.cards}
                    caption={section.cardSetBundle.caption}
                  />
                ) : null}
                {section.paragraphsContinued?.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {section.pullPriorityTierHeading ? (
                  <h3 id={`${section.id}-pull-priority`}>
                    {section.pullPriorityTierHeading}
                  </h3>
                ) : null}
                {section.ginkaiPullPriorityTierRanking
                  ? (["S", "A", "B"] as const).map((tier) => (
                      <GameGuildTierCardGrid
                        key={tier}
                        tier={tier}
                        idPrefix="ginkai-pull"
                        layout="card"
                        tierLabel={ginkaiPullPriorityTierLabels[tier]}
                        items={ginkaiPullPriorityGroups[tier].map((card) => ({
                          key: card.id,
                          name: card.name,
                          image: card.image,
                        }))}
                      />
                    ))
                  : null}
                {section.rerollTierRanking
                  ? TIER_RANKS.map((tier) => (
                      <GameGuildTierCardGrid
                        key={tier}
                        tier={tier}
                        idPrefix="reroll-tier"
                        layout="card"
                        items={rerollTierGroups[tier].map((card) => ({
                          key: card.id,
                          name: card.name,
                          image: card.image,
                          href: card.href,
                          linkAriaLabel: card.href
                            ? `${card.name}デッキのレシピと評価`
                            : undefined,
                        }))}
                      />
                    ))
                  : null}
                {section.rerollPackTierRanking
                  ? TIER_RANKS.map((tier) => (
                      <GameGuildTierCardGrid
                        key={tier}
                        tier={tier}
                        idPrefix="reroll-pack"
                        layout="pack"
                        items={rerollPackTierGroups[tier].map((pack) => ({
                          key: pack.id,
                          name: pack.name,
                          image: pack.image,
                        }))}
                      />
                    ))
                  : null}
                {section.usageRanking ? (
                  <GuideUsageRankList ranking={section.usageRanking} />
                ) : null}
                {section.table ? <GuideDataTable table={section.table} /> : null}
                {section.showDeckTierRanking ? <GameGuildTierRanking /> : null}
                {section.tierRankingFootnote ? (
                  <>
                    <h3 id={section.tierRankingFootnote.id}>
                      {section.tierRankingFootnote.heading}
                    </h3>
                    {section.tierRankingFootnote.paragraphs?.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                    <GuideBulletList
                      bullets={section.tierRankingFootnote.bullets}
                    />
                  </>
                ) : null}
                {section.subsections && section.subsections.length > 0 ? (
                  <GuideHowToSteps
                    steps={section.subsections}
                    label={section.heading}
                    hideSummary={section.hideStepSummary}
                    numbered={section.subsectionNumbered !== false}
                    cardGrid={section.cardGrid}
                  />
                ) : null}
                <GuideBulletList
                  bullets={section.bullets}
                  bulletItems={section.bulletItems}
                />
                {section.links && section.links.length > 0 ? (
                  <ul className="gg-guide-links">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href}>{link.label}を見る</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
