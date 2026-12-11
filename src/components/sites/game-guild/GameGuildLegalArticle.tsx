import { GameGuildArticleHero } from "./GameGuildArticleHero";

type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};

type GameGuildLegalArticleProps = {
  title: string;
  updatedAt: string;
  lead: string;
  sections: LegalSection[];
};

export function GameGuildLegalArticle({
  title,
  updatedAt,
  lead,
  sections,
}: GameGuildLegalArticleProps) {
  return (
    <div className="gg-col-main">
      <div className="gg-panel gg-theme">
        <GameGuildArticleHero
          title={title}
          updatedAt={updatedAt}
          author="Game Guild"
        />

        <div className="gg-article gg-theme" id="pc-top-gg-article">
          <div id="gg-article-body" className="is-pc">
            <p className="sub-info">{lead}</p>
            {sections.map((section) => (
              <section key={section.heading}>
                <h2>
                  <span>{section.heading}</span>
                </h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
                {section.links && section.links.length > 0 ? (
                  <ul className="gg-guide-links">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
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
