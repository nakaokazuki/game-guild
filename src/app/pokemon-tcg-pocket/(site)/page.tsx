import { GameGuildChromeHtml } from "@/components/sites/game-guild/GameGuildChromeHtml";
import { GameGuildHeader } from "@/components/sites/game-guild/GameGuildHeader";
import { GameGuildLeftSidebar } from "@/components/sites/game-guild/GameGuildLeftSidebar";
import { GameGuildMainColumn } from "@/components/sites/game-guild/GameGuildMainColumn";

export default function PokemonTcgPocketHomePage() {
  return (
    <div className="gg-site-root">
      <GameGuildHeader />
      <div className="gg-page">
        <GameGuildChromeHtml fragment="gameHeader.html" />
        <GameGuildChromeHtml fragment="pankuzu.html" />
        <div className="gg-layout-3col">
          <GameGuildLeftSidebar />
          <GameGuildMainColumn />
          <GameGuildChromeHtml fragment="rightSidebar.html" />
        </div>
      </div>
      <GameGuildChromeHtml fragment="footer.html" />
    </div>
  );
}
