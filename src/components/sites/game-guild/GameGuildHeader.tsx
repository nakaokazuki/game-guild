/** Game Guild ブランドのオレンジ系サイトヘッダー（ナビは別途 gameHeader） */
export function GameGuildHeader() {
  return (
    <header className="gg-header" role="banner">
      <div className="gg-header__glow" aria-hidden="true" />
      <div className="gg-header__inner">
        <a className="gg-brand" href="/pokemon-tcg-pocket">
          <span className="gg-brand__mark" aria-hidden="true">
            GG
          </span>
          <span className="gg-brand__text">
            <span className="gg-brand__name">Game Guild</span>
            <span className="gg-brand__sub">ポケポケ攻略</span>
          </span>
        </a>
      </div>
    </header>
  );
}
