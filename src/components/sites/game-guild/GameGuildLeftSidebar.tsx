import { gameGuildDecks } from "@/data/gameGuildDecks";

function MenuLink({ href, children }: { href: string; children: string }) {
  return (
    <li>
      <a className="gg-side-menu__item" href={href}>
        {children}
      </a>
    </li>
  );
}

/** 本流に実在する記事だけを並べた攻略メニュー */
export function GameGuildLeftSidebar() {
  return (
    <div className="contents">
      <div className="gg-col-side">
        <div id="gg-guide-menu" className="gg-panel">
          <div className="gg-panel-title">
            <i className="i-tips-head-menu gg-panel-title__icon" />
            <span className="gg-panel-title__text">攻略メニュー</span>
          </div>
          <div className="gg-side-menu">
            <div className="gg-side-menu__title is-m">
              攻略情報
            </div>
            <ul>
              <MenuLink href="/pokemon-tcg-pocket/guides/tier-ranking">
                最強デッキ Tierランキング
              </MenuLink>
              <MenuLink href="/pokemon-tcg-pocket/guides/reroll-ranking">
                リセマラ当たりランキング
              </MenuLink>
              <MenuLink href="/pokemon-tcg-pocket/guides/rank-cant-win">
                勝率を上げる手順
              </MenuLink>
              <MenuLink href="/pokemon-tcg-pocket/guides/lose-points">
                負けやすいポイント
              </MenuLink>
            </ul>

            <div className="gg-side-menu__title is-m">
              おすすめデッキレシピ
            </div>
            <ul>
              {gameGuildDecks.map((deck) => (
                <MenuLink
                  key={deck.slug}
                  href={`/pokemon-tcg-pocket/decks/${deck.slug}`}
                >
                  {deck.name}
                </MenuLink>
              ))}
            </ul>

            <div className="gg-side-menu__title is-m">サイト情報</div>
            <ul>
              <MenuLink href="/pokemon-tcg-pocket/about">運営者情報</MenuLink>
              <MenuLink href="/pokemon-tcg-pocket/privacy">
                プライバシーポリシー
              </MenuLink>
              <MenuLink href="/pokemon-tcg-pocket/contact">お問い合わせ</MenuLink>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
