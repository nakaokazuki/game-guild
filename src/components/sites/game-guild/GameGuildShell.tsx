import { GameGuildChromeHtml } from "@/components/sites/game-guild/GameGuildChromeHtml";
import { GameGuildHeader } from "@/components/sites/game-guild/GameGuildHeader";
import { GameGuildLeftSidebar } from "@/components/sites/game-guild/GameGuildLeftSidebar";

type GameGuildShellProps = {
  pankuzuTitle: string;
  children: React.ReactNode;
};

export function GameGuildShell({ pankuzuTitle, children }: GameGuildShellProps) {
  return (
    <div className="gg-site-root">
      <GameGuildHeader />
      <div className="gg-page">
        <GameGuildChromeHtml fragment="gameHeader.html" />
        <div className="gg-breadcrumb is-2-column">
          <div className="gg-breadcrumb__inner js-gg-breadcrumb__inner">
            <div className="gg-breadcrumb__item js-gg-breadcrumb__item">
              <a href="/pokemon-tcg-pocket">
                <span className="gg-breadcrumb__title">Game Guild</span>
              </a>
              <span className="gg-breadcrumb__arrow" />
            </div>
            <div className="gg-breadcrumb__item js-gg-breadcrumb__item">
              <a href="/pokemon-tcg-pocket">
                <span className="gg-breadcrumb__title">ポケポケ攻略</span>
              </a>
              <span className="gg-breadcrumb__arrow" />
            </div>
            <div className="gg-breadcrumb__item js-gg-breadcrumb__item">
              <span className="gg-breadcrumb__title">{pankuzuTitle}</span>
            </div>
          </div>
        </div>
        <div className="gg-layout-3col">
          <GameGuildLeftSidebar />
          {children}
          <GameGuildChromeHtml fragment="rightSidebar.html" />
        </div>
      </div>
      <GameGuildChromeHtml fragment="footer.html" />
    </div>
  );
}
